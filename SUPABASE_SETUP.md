# Supabase Setup Guide — Munir Ahmed Flooring Platform

## 1. Create a Supabase Project
1. Sign in to [Supabase](https://supabase.com) and click **New Project**.
2. Choose your organization, project name (`munir-ahmed-flooring`), database password, and region (e.g., Middle East / Europe).
3. Wait for the project to finish provisioning.

## 2. Configure Environment Variables
1. Copy `.env.example` to `.env.local`:
   ```powershell
   Copy-Item .env.example .env.local
   ```
2. In your Supabase Dashboard, go to **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep this strictly server-side; never expose it in client code).
3. (Optional) For email notifications via Resend, add:
   - `EMAIL_PROVIDER_API_KEY`
   - `NOTIFICATION_FROM_EMAIL`
   - `NOTIFICATION_ADMIN_EMAIL`

## 3. Create Database Tables, RLS Policies & Storage Bucket
1. Open **SQL Editor** in your Supabase Dashboard.
2. Open `supabase/schema.sql` from this repository, copy its full contents, and run it in the SQL Editor.
3. This creates:
   - `public.admin_users`
   - `public.quote_requests`
   - `public.partner_inquiries`
   - `public.contact_messages`
   - `public.is_admin()` helper function
   - Row Level Security (RLS) policies on all tables
   - Private storage bucket `quote-attachments`

## 4. Create the First Admin User Securely
1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create new user**.
2. Enter the admin email and a strong password, then click **Create user**.
3. Copy the newly created user's **User UID**.
4. In **SQL Editor**, insert the admin record:
   ```sql
   insert into public.admin_users (auth_user_id, full_name, role)
   values ('PASTE-USER-UID-HERE', 'Munir Ahmed', 'admin');
   ```
5. Public admin registration is disabled; only users listed in `public.admin_users` can access `/admin`.

## 5. Run the Application
```powershell
npm run dev
```
Visit `/admin/login` to sign in with your admin credentials.
