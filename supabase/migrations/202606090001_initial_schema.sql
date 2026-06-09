create extension if not exists pgcrypto;

create type public.publish_status as enum ('draft', 'published', 'archived');
create type public.lead_status as enum ('new', 'contacted', 'confirmed', 'completed');
create type public.payment_status as enum ('pending', 'verified', 'rejected');

create table public.admin_users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.settings (
  id integer primary key default 1 check (id = 1),
  institute_name text not null default 'Artistry Institute',
  tagline text not null default 'Create with confidence through guided art classes and focused workshops.',
  phone text not null default '+91 98765 43210',
  email text not null default 'hello@artistryinstitute.com',
  address text not null default 'Creative Studio, India',
  whatsapp_number text not null default '919876543210',
  demo_message_template text not null default 'Hi, I applied for a demo class for {{classTitle}} on {{batchTitle}}. My name is {{name}}.',
  workshop_message_template text not null default 'Hi, I applied for the {{workshopTitle}} workshop and submitted my payment screenshot. My name is {{name}}.',
  upi_id text not null default 'artistry@upi',
  payment_instructions text not null default 'Pay the workshop fee using the UPI ID or QR code, then upload a clear screenshot of the completed payment.',
  qr_image_url text not null default 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&w=800&q=80',
  maps_embed_url text not null default 'https://www.google.com/maps?q=India&output=embed',
  instagram_url text,
  facebook_url text,
  updated_at timestamptz not null default now()
);

create table public.art_classes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  art_type text not null,
  short_intro text not null,
  learning_outcomes text[] not null default '{}',
  materials text[] not null default '{}',
  age_group text not null,
  skill_level text not null,
  duration text not null,
  fees_label text not null,
  instructor text not null,
  seats integer not null check (seats >= 0),
  image_url text not null,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.workshops (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text not null,
  what_to_expect text[] not null default '{}',
  date date not null,
  duration text not null,
  fees integer not null check (fees >= 0),
  payment_instructions text not null,
  upi_id text not null,
  qr_image_url text not null,
  seats integer not null check (seats >= 0),
  instructor text not null,
  image_url text not null,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.batches (
  id uuid primary key default gen_random_uuid(),
  program_type text not null check (program_type in ('art_class', 'workshop')),
  program_id uuid not null,
  title text not null,
  starts_at timestamptz not null,
  timing text not null,
  seats_total integer not null check (seats_total >= 0),
  seats_available integer not null check (seats_available >= 0),
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  image_url text not null,
  alt_text text not null,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  quote text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'resolved')),
  created_at timestamptz not null default now()
);

create table public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  art_class_id uuid references public.art_classes(id) on delete set null,
  batch_id uuid references public.batches(id) on delete set null,
  student_name text not null,
  guardian_name text not null,
  phone text not null,
  email text not null,
  student_age integer not null check (student_age between 3 and 99),
  message text,
  status public.lead_status not null default 'new',
  created_at timestamptz not null default now()
);

create table public.workshop_registrations (
  id uuid primary key default gen_random_uuid(),
  workshop_id uuid references public.workshops(id) on delete set null,
  name text not null,
  phone text not null,
  email text not null,
  participant_age integer not null check (participant_age between 6 and 99),
  notes text,
  payment_screenshot_url text,
  payment_status public.payment_status not null default 'pending',
  registration_status public.lead_status not null default 'new',
  created_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  message text not null,
  created_at timestamptz not null default now()
);

create index art_classes_status_idx on public.art_classes(status);
create index workshops_status_date_idx on public.workshops(status, date);
create index batches_status_start_idx on public.batches(status, starts_at);
create index gallery_status_category_idx on public.gallery(status, category);
create index demo_requests_status_created_idx on public.demo_requests(status, created_at desc);
create index workshop_registrations_payment_idx on public.workshop_registrations(payment_status, created_at desc);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where email = auth.jwt() ->> 'email'
      and is_active = true
  );
$$;

alter table public.admin_users enable row level security;
alter table public.settings enable row level security;
alter table public.art_classes enable row level security;
alter table public.workshops enable row level security;
alter table public.batches enable row level security;
alter table public.gallery enable row level security;
alter table public.testimonials enable row level security;
alter table public.inquiries enable row level security;
alter table public.demo_requests enable row level security;
alter table public.workshop_registrations enable row level security;
alter table public.activity_logs enable row level security;

create policy "public can read settings" on public.settings for select using (true);
create policy "admin can manage settings" on public.settings for all using (public.is_admin()) with check (public.is_admin());

create policy "public can read published art classes" on public.art_classes for select using (status = 'published');
create policy "admin can manage art classes" on public.art_classes for all using (public.is_admin()) with check (public.is_admin());

create policy "public can read published workshops" on public.workshops for select using (status = 'published');
create policy "admin can manage workshops" on public.workshops for all using (public.is_admin()) with check (public.is_admin());

create policy "public can read published batches" on public.batches for select using (status = 'published');
create policy "admin can manage batches" on public.batches for all using (public.is_admin()) with check (public.is_admin());

create policy "public can read published gallery" on public.gallery for select using (status = 'published');
create policy "admin can manage gallery" on public.gallery for all using (public.is_admin()) with check (public.is_admin());

create policy "public can read published testimonials" on public.testimonials for select using (status = 'published');
create policy "admin can manage testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

create policy "public can create inquiries" on public.inquiries for insert with check (true);
create policy "admin can manage inquiries" on public.inquiries for all using (public.is_admin()) with check (public.is_admin());

create policy "public can create demo requests" on public.demo_requests for insert with check (true);
create policy "admin can manage demo requests" on public.demo_requests for all using (public.is_admin()) with check (public.is_admin());

create policy "public can create workshop registrations" on public.workshop_registrations for insert with check (true);
create policy "admin can manage workshop registrations" on public.workshop_registrations for all using (public.is_admin()) with check (public.is_admin());

create policy "admin can read admin users" on public.admin_users for select using (public.is_admin());
create policy "admin can manage admin users" on public.admin_users for all using (public.is_admin()) with check (public.is_admin());

create policy "admin can read activity logs" on public.activity_logs for select using (public.is_admin());
create policy "public actions can create activity logs" on public.activity_logs for insert with check (true);

insert into storage.buckets (id, name, public)
values
  ('gallery', 'gallery', true),
  ('classes', 'classes', true),
  ('workshops', 'workshops', true),
  ('avatars', 'avatars', true),
  ('payment-proofs', 'payment-proofs', true)
on conflict (id) do nothing;

create policy "public can read public media buckets" on storage.objects
for select using (bucket_id in ('gallery', 'classes', 'workshops', 'avatars', 'payment-proofs'));

create policy "admin can manage media buckets" on storage.objects
for all using (public.is_admin()) with check (public.is_admin());

insert into public.settings (id) values (1) on conflict (id) do nothing;

insert into public.art_classes
  (title, slug, art_type, short_intro, learning_outcomes, materials, age_group, skill_level, duration, fees_label, instructor, seats, image_url, status)
values
  ('Watercolor Foundations', 'watercolor-foundations', 'Watercolor', 'A gentle, structured class for washes, layering, brush control, and confident composition.', array['Color mixing','Gradient washes','Botanical studies','Final framed artwork'], array['Watercolor palette','Round brushes','300 GSM paper'], '8-14 years', 'Beginner friendly', '8 weeks', 'Demo free, monthly fee shared after consultation', 'Meera Shah', 10, 'https://images.unsplash.com/photo-1456086272160-b28b0645b729?auto=format&fit=crop&w=1200&q=80', 'published'),
  ('Sketching & Shading', 'sketching-and-shading', 'Drawing', 'Observation, line confidence, proportion, tonal shading, and everyday still-life drawing.', array['Pencil control','Light and shadow','Object drawing','Portrait basics'], array['Graphite pencils','Blending stump','Sketchbook'], '10+ years', 'Beginner to intermediate', '10 weeks', 'Demo free, batch fee shared on WhatsApp', 'Arjun Nair', 12, 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80', 'published')
on conflict (slug) do nothing;

insert into public.workshops
  (title, slug, description, what_to_expect, date, duration, fees, payment_instructions, upi_id, qr_image_url, seats, instructor, image_url, status)
values
  ('Resin Art Tray Workshop', 'resin-art-tray-workshop', 'A guided hands-on session where participants create a premium resin tray and learn safe resin handling.', array['Material briefing','Color pour demo','Hands-on tray making','Curing and care guidance'], '2026-07-12', '3 hours', 2499, 'Pay the workshop fee using the UPI ID or QR code, then upload a clear screenshot.', 'artistry@upi', 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&w=800&q=80', 18, 'Meera Shah', 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=80', 'published')
on conflict (slug) do nothing;

alter publication supabase_realtime add table public.art_classes;
alter publication supabase_realtime add table public.workshops;
alter publication supabase_realtime add table public.gallery;
alter publication supabase_realtime add table public.testimonials;
alter publication supabase_realtime add table public.batches;
alter publication supabase_realtime add table public.settings;
