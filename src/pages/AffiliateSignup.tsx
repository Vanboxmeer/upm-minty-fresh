import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { updateMetaTags } from '@/utils/seoUtils';

// The referral program is by invitation: people message us first, we talk,
// and approved partners get a referral link and access to the tracking portal.
const CONTACT_EMAIL = 'contact@unitedpress.media';
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Referral program')}&body=${encodeURIComponent(
  'Hi UPM,\n\nI would like to join your referral program.\n\nName:\nCompany or website:\nWho I would refer:\n'
)}`;

const AffiliateSignup = () => {
  React.useEffect(() => {
    updateMetaTags({
      title: 'Referral Program | UPM',
      description: 'Refer clients to UPM and earn a 10% commission. Message us to join, and approved partners get their own referral link.',
      keywords: 'referral program, affiliate program, partnership, digital marketing referrals, commission',
      canonical: 'https://unitedpress.media/affiliate-signup'
    });
  }, []);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-16">

      <main className="container mx-auto px-4 py-24">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Refer a Client, Earn a Commission
            </h1>
            <p className="text-xl text-muted-foreground">
              Know a brand that needs press, creators or content? Send them our way and take
              10% of what they spend with us.
            </p>
          </div>

          <Card className="border-primary/40">
            <CardHeader>
              <CardTitle>Message us to join</CardTitle>
              <CardDescription>
                Tell us a little about you and who you would refer. We reply to every message,
                and partners we work with get their own referral link and tracking portal.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button asChild className="w-full">
                <a href={MAILTO}>
                  <Mail className="mr-2 h-4 w-4" />
                  Message us to join
                </a>
              </Button>
              <p className="text-sm text-muted-foreground text-center">
                Or email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </CardContent>
          </Card>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">What you get</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li>&bull; 10% commission on what your referral spends with us</li>
                  <li>&bull; Your own referral link once we agree to work together</li>
                  <li>&bull; A portal that tracks visits and referrals through your link</li>
                  <li>&bull; Free to join, and nothing exclusive on your side</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">How it works</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li>&bull; Send us a message about you and who you would refer</li>
                  <li>&bull; We talk it through with you</li>
                  <li>&bull; If it is a fit, you get your link and portal access</li>
                  <li>&bull; Commission is confirmed with you directly on any referral that becomes a client</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

        <Footer />
      </div>
    </>
  );
};

export default AffiliateSignup;
