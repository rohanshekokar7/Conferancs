-- Run this in your Supabase Dashboard -> SQL Editor

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  reg_id text unique not null,
  title text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  company text not null,
  city text not null,
  country text not null,
  interested_in text not null,
  billing text,
  category text not null,
  participants integer not null check (participants > 0 and participants <= 20),
  currency text not null check (currency in ('INR', 'USD')),
  accommodation text not null,
  unit_fee integer not null,
  accom_fee integer not null,
  total_amount integer not null,
  payment_method text not null,
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed')),
  razorpay_order_id text unique,
  razorpay_payment_id text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists registrations_email_idx on public.registrations (email);
create index if not exists registrations_status_idx on public.registrations (payment_status);

alter table public.registrations enable row level security;
