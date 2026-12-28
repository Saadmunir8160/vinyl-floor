-- Munir Ahmed Flooring Platform — Supabase PostgreSQL Schema & RLS Policies

-- 1. Enable UUID extension
create extension if not exists "pgcrypto";

-- 2. Admin Users Table
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- 3. Quote Requests Table
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text,
  whatsapp_number text not null,
  email text,
  city text not null,
  service_type text not null,
  project_area_sqm text not null,
  project_location text,
  expected_start_date text,
  project_description text,
  attachment_urls text[] not null default '{}',
  status text not null default 'New' check (status in ('New', 'Contacted', 'Quotation Sent', 'Approved', 'Rejected', 'Completed')),
  created_at timestamptz not null default now()
);

-- 4. Partner Inquiries Table
create table if not exists public.partner_inquiries (
  id uuid primary key default gen_random_uuid(),
  contact_person text not null,
  company_name text not null,
  whatsapp_number text not null,
  email text,
  city text not null,
  business_type text not null,
  message text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Approved', 'Rejected')),
  created_at timestamptz not null default now()
);

-- 5. Contact Messages Table
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  whatsapp_number text not null,
  subject text,
  message text not null,
  status text not null default 'New' check (status in ('New', 'Read', 'Replied')),
  created_at timestamptz not null default now()
);

-- 6. Helper function to check if current authenticated user is an authorized admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.admin_users
    where auth_user_id = auth.uid()
  );
$$;

-- 7. Enable Row Level Security (RLS)
alter table public.admin_users enable row level security;
alter table public.quote_requests enable row level security;
alter table public.partner_inquiries enable row level security;
alter table public.contact_messages enable row level security;

-- 8. RLS Policies
-- admin_users: only admins can read their own or admin list
create policy "Admins can view admin_users"
  on public.admin_users for select
  to authenticated
  using (public.is_admin());

-- quote_requests: public can insert (or via server-side API), only admins can select/update
create policy "Public can insert quote_requests"
  on public.quote_requests for insert
  to anon, authenticated
  with check (true);

create policy "Admins can view quote_requests"
  on public.quote_requests for select
  to authenticated
  using (public.is_admin());

create policy "Admins can update quote_requests"
  on public.quote_requests for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- partner_inquiries: public can insert, only admins can select/update
create policy "Public can insert partner_inquiries"
  on public.partner_inquiries for insert
  to anon, authenticated
  with check (true);

create policy "Admins can view partner_inquiries"
  on public.partner_inquiries for select
  to authenticated
  using (public.is_admin());

create policy "Admins can update partner_inquiries"
  on public.partner_inquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- contact_messages: public can insert, only admins can select/update
create policy "Public can insert contact_messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

create policy "Admins can view contact_messages"
  on public.contact_messages for select
  to authenticated
  using (public.is_admin());

create policy "Admins can update contact_messages"
  on public.contact_messages for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 9. Private Storage Bucket for Quote Attachments
insert into storage.buckets (id, name, public)
values ('quote-attachments', 'quote-attachments', false)
on conflict (id) do nothing;

-- Storage RLS: only admins can read objects; server-side service role handles validated uploads
create policy "Admins can read quote attachments"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'quote-attachments' and public.is_admin());
