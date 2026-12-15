-- Records of visitors agreeing to the Terms of Service and Privacy Policy.
-- Project: Zenyra-Pipeline (same database as site_leads).
-- Written only by the site's server functions with the service role key.

create table if not exists public.terms_acceptances (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  context text not null check (context in ('booking_gate', 'cal_booking', 'audit_unlock', 'app_login')),
  terms_version text not null,
  email text,
  name text,
  company text,
  ip text,
  user_agent text,
  page text,
  booking_uid text,
  consent_id uuid references public.terms_acceptances (id) on delete set null,
  details jsonb
);

create index if not exists terms_acceptances_email_idx on public.terms_acceptances (lower(email));
create index if not exists terms_acceptances_booking_uid_idx on public.terms_acceptances (booking_uid);

-- No policies: anon and authenticated roles get nothing. The service role bypasses RLS.
alter table public.terms_acceptances enable row level security;

alter table public.site_leads
  add column if not exists terms_version text,
  add column if not exists terms_accepted_at timestamptz;
