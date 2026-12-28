drop policy if exists "Anyone can insert affiliate applications" on public.affiliates;

create table if not exists public.affiliate_signup_rate_limits (
  id bigserial primary key,
  ip_address text not null,
  created_at timestamptz not null default now()
);
create index if not exists affiliate_signup_rate_limits_ip_time on public.affiliate_signup_rate_limits (ip_address, created_at);
alter table public.affiliate_signup_rate_limits enable row level security;
revoke all on public.affiliate_signup_rate_limits from anon, authenticated;

create or replace function public.check_affiliate_signup_rate_limit(p_ip text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  ip_count int;
begin
  delete from public.affiliate_signup_rate_limits where created_at < now() - interval '1 day';
  select count(*) into ip_count from public.affiliate_signup_rate_limits
    where ip_address = coalesce(p_ip, 'unknown') and created_at > now() - interval '1 hour';
  if ip_count >= 3 then
    return false;
  end if;
  insert into public.affiliate_signup_rate_limits (ip_address) values (coalesce(p_ip, 'unknown'));
  return true;
end;
$$;
revoke all on function public.check_affiliate_signup_rate_limit(text) from public, anon, authenticated;
grant execute on function public.check_affiliate_signup_rate_limit(text) to service_role;

create or replace function public.is_live_referral_code(p_code text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.affiliates where referral_code = p_code and status in ('approved','active'));
$$;
grant execute on function public.is_live_referral_code(text) to anon, authenticated;

drop policy if exists "Anyone can insert referrals" on public.referrals;
create policy "Anyone can insert referrals" on public.referrals
  for insert to public
  with check (referrer_code is null or public.is_live_referral_code(referrer_code));
