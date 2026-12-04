-- STC Quick Loan: initial private applications table
-- All applicant access must go through trusted server-side Edge Functions.
-- Do not add public SELECT/UPDATE policies for applicant records.

create table if not exists public.stc_loan_applications (
  id uuid primary key default gen_random_uuid(),
  product text not null default 'Personal Loan',
  full_name text not null,
  mobile text not null,
  iqama_ciphertext text not null,
  iqama_iv text not null,
  iqama_auth_tag text not null,
  requested_amount_sar numeric(14,2) not null check (requested_amount_sar > 0),
  monthly_income_sar numeric(14,2) not null check (monthly_income_sar >= 0),
  consent boolean not null default false check (consent = true),
  status text not null default 'pending'
    check (status in ('pending', 'under_review', 'approved', 'rejected', 'contacted')),
  telegram_notified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists stc_loan_applications_created_at_idx
  on public.stc_loan_applications (created_at desc);

create index if not exists stc_loan_applications_status_idx
  on public.stc_loan_applications (status);

alter table public.stc_loan_applications enable row level security;

-- Intentionally no anon/authenticated policies:
-- public form submission and admin reads/updates must be implemented in
-- Edge Functions using server-side validation and the service-role key.
-- Never expose the service-role key in frontend code or GitHub.
