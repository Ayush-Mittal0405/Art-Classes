# Artistry Institute Website

Production-ready Next.js 15 website for art classes and workshops with Supabase content, demo class leads, workshop payment-proof registration, WhatsApp follow-up, and an admin dashboard.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives
- React Hook Form-ready server actions with Zod validation
- Supabase Auth, Postgres, Storage, RLS, Realtime
- Resend transactional email
- Vercel deployment

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs in demo mode if Supabase env vars are absent. Configure Supabase to use real content, Auth, Storage, and form submissions.

## Environment Variables

```bash
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
```

Use only `NEXT_PUBLIC_*` values in browser code. Keep `SUPABASE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `RESEND_API_KEY` server-only in Vercel.

## Supabase Setup

1. Create or open a Supabase project.
2. Run `supabase/migrations/202606090001_initial_schema.sql` in the SQL editor or through the Supabase CLI.
3. Create an Auth user for the admin.
4. Insert the admin email in `public.admin_users`.

```sql
insert into public.admin_users (email, role, is_active)
values ('admin@example.com', 'admin', true);
```

5. Configure storage buckets created by the migration: `gallery`, `classes`, `workshops`, `avatars`, `payment-proofs`.
6. Update `settings` with WhatsApp number, UPI ID, QR image, contact details, and message templates.

## User Flows

- Art class users read compact class details, submit demo details, see confirmation, then open WhatsApp with a prefilled demo request.
- Workshop users read how the workshop happens, pay via UPI, upload payment screenshot, submit registration, then open WhatsApp with a prefilled registration message.
- Admin users sign in with Supabase Auth and must be allowlisted in `admin_users`.

## Verification

```bash
npm run lint
npm run build
```

Before production launch, verify RLS with anon, authenticated non-admin, and admin users; verify payment screenshot uploads; verify Resend emails; and test WhatsApp redirects on mobile.
