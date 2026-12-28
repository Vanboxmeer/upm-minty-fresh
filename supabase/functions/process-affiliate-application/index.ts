import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.54.0";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

// process-affiliate-application (hardened 2026-12-28)
// - New sign-ups are saved as 'pending' and wait for Brad's approval in /admin/affiliates.
//   No referral code is returned until then, and repeat sign-ups never reveal an existing code.
// - Bot guards: hidden honeypot field, disposable-email block, and a cap on sign-ups per hour.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const affiliateSchema = z.object({
  affiliate_name: z.string().trim().min(2, 'Name is required').max(100, 'Name must be under 100 characters'),
  affiliate_email: z.string().trim().toLowerCase().email('Invalid email address').max(254, 'Email too long'),
  company: z.string().trim().max(200, 'Company name must be under 200 characters').optional(),
  website: z.string().optional(), // honeypot: real people never see or fill this
});

const DISPOSABLE_DOMAINS = new Set([
  'guerrillamail.com','guerrillamail.net','guerrillamail.org','guerrillamail.biz','guerrillamail.de','guerrillamail.info',
  'guerrillamailblock.com','grr.la','sharklasers.com','pokemail.net','spam4.me','mailinator.com','mailinator.net',
  'mailinator2.com','10minutemail.com','10minutemail.net','tempmail.com','temp-mail.org','temp-mail.io','tempmail.net',
  'tempmailo.com','tmpmail.org','tmpmail.net','throwawaymail.com','yopmail.com','yopmail.net','yopmail.fr',
  'getnada.com','nada.email','dispostable.com','maildrop.cc','mailnesia.com','trashmail.com','trashmail.de',
  'fakeinbox.com','mohmal.com','emailondeck.com','mintemail.com','mytemp.email','moakt.com','burnermail.io',
  'spambox.us','mailcatch.com','tempr.email','discard.email','33mail.com','inboxkitten.com','emailfake.com',
  'mail.tm','mail.gw','luxusmail.org','minuteinbox.com','tempinbox.com','owlymail.com','fexpost.com','dropmail.me',
]);

const HOURLY_CAP = 20; // sign-ups saved per hour across the whole site

function isDisposable(email: string): boolean {
  const domain = email.split('@')[1] ?? '';
  if (DISPOSABLE_DOMAINS.has(domain)) return true;
  // catch subdomains such as x.guerrillamail.com
  for (const d of DISPOSABLE_DOMAINS) if (domain.endsWith('.' + d)) return true;
  return false;
}

function sanitizeForHtml(str: string | undefined | null): string {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

// Same reply whether the email is new, already signed up, or caught by the honeypot,
// so the form cannot be used to learn who is in the program.
const RECEIVED = {
  success: true,
  status: 'pending',
  message: 'Thanks! Your application is in. We review every sign-up and will email your referral link once it is approved.',
};

const supabaseClient = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    let rawBody: unknown;
    try { rawBody = await req.json(); } catch { return json({ error: 'Invalid input' }, 400); }

    const parsed = affiliateSchema.safeParse(rawBody);
    if (!parsed.success) {
      return json({ error: 'Invalid input', details: parsed.error.issues.map(i => i.message).join(', ') }, 400);
    }
    const { affiliate_name, affiliate_email, company, website } = parsed.data;

    if (website && website.trim() !== '') {
      console.log('Honeypot filled, ignoring sign-up');
      return json(RECEIVED);
    }

    if (isDisposable(affiliate_email)) {
      return json({ error: 'Please use a permanent email address, not a temporary one.' }, 400);
    }

    const sinceHour = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count: recentCount, error: countError } = await supabaseClient
      .from('affiliates')
      .select('id', { count: 'exact', head: true })
      .gte('created_at', sinceHour);
    if (countError) {
      console.error('Rate check failed:', countError.message);
      return json({ error: 'Please try again in a few minutes.' }, 503);
    }
    if ((recentCount ?? 0) >= HOURLY_CAP) {
      return json({ error: 'Too many sign-ups right now. Please try again in an hour.' }, 429);
    }

    const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
    const { data: ipAllowed, error: ipError } = await supabaseClient.rpc('check_affiliate_signup_rate_limit', { p_ip: ip });
    if (ipError) {
      console.error('IP rate check failed:', ipError.message);
      return json({ error: 'Please try again in a few minutes.' }, 503);
    }
    if (ipAllowed !== true) {
      return json({ error: 'Too many sign-ups from your network. Please try again in an hour.' }, 429);
    }

    const { data: existing } = await supabaseClient
      .from('affiliates')
      .select('id')
      .eq('affiliate_email', affiliate_email)
      .maybeSingle();
    if (existing) return json(RECEIVED);

    const { data: referral_code, error: codeError } = await supabaseClient.rpc('generate_referral_code');
    if (codeError) throw codeError;

    const { data: affiliateData, error: affiliateError } = await supabaseClient
      .from('affiliates')
      .insert({
        affiliate_name: affiliate_name.slice(0, 100),
        affiliate_email,
        company: company?.slice(0, 200),
        referral_code,
        status: 'pending',
        approved_date: null,
      })
      .select('id, referral_code')
      .single();
    if (affiliateError) throw affiliateError;

    const { error: statsError } = await supabaseClient.from('referral_stats').insert({
      affiliate_id: affiliateData.id, total_referrals: 0, successful_referrals: 0, commission_earned: 0,
    });
    if (statsError) console.error('Error initializing affiliate stats:', statsError.message);

    try {
      const resendApiKey = Deno.env.get('RESEND_API_KEY');
      if (resendApiKey) {
        const r = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${resendApiKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: 'noreply@unitedpress.media',
            to: ['unitedpress.media@gmail.com'],
            subject: 'Referral sign-up waiting for your approval',
            html: `
              <h2>New Referral Program Sign-up (pending)</h2>
              <p><strong>Name:</strong> ${sanitizeForHtml(affiliate_name)}</p>
              <p><strong>Email:</strong> ${sanitizeForHtml(affiliate_email)}</p>
              <p><strong>Company:</strong> ${sanitizeForHtml(company) || 'Not specified'}</p>
              <p><strong>Status:</strong> Pending. Their referral link does not count until you approve it.</p>
              <p>Approve or decline at https://unitedpress.media/admin/affiliates</p>
            `,
          }),
        });
        if (!r.ok) console.error('Failed to send admin notification email');
      }
    } catch (e) {
      console.error('Error sending admin notification:', e);
    }

    return json(RECEIVED);
  } catch (error) {
    console.error('Error in process-affiliate-application:', error);
    return json({ error: 'Failed to process referral program signup' }, 500);
  }
});
