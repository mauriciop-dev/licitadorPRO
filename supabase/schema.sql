-- ============================================================================
-- LicitadorPro — Esquema SQL de Supabase (PostgreSQL + RLS)
-- Tablas: profiles, leads, tenders
-- ============================================================================

-- Extensiones necesarias
create extension if not exists "pgcrypto";

-- 1. PROFILES (vinculado a auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  company_name text,
  nit_or_country text,
  phone text,
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Función auxiliar para verificar si el usuario autenticado es admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Políticas RLS para profiles
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Trigger para crear perfil automáticamente al registrarse en auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, company_name, nit_or_country, phone, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'company_name', ''),
    coalesce(new.raw_user_meta_data->>'nit_or_country', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    'client'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. LEADS (captura desde Home, /secop, /onu, /ariba-oracle)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text not null,
  nit_or_country text not null,
  platform text not null check (platform in ('SECOP II', 'ONU / UNGM', 'SAP Ariba / Oracle', 'Integral')),
  contact_info text not null,
  source_route text not null default '/',
  notes text,
  status text not null default 'nuevo' check (status in ('nuevo', 'contactado', 'en_diagnostico', 'convertido', 'descartado')),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

-- Cualquier visitante (anon o autenticado) puede enviar un lead desde las landings
create policy "Anyone can submit a lead"
  on public.leads for insert
  with check (true);

-- Solo administradores pueden leer o actualizar leads
create policy "Only admins can view leads"
  on public.leads for select
  using (public.is_admin());

create policy "Only admins can update leads"
  on public.leads for update
  using (public.is_admin())
  with check (public.is_admin());

-- 3. TENDERS (procesos de licitación en curso por cliente)
create table if not exists public.tenders (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  process_code text not null,
  title text not null,
  entity_name text not null,
  platform text not null check (platform in ('SECOP II', 'ONU / UNGM', 'SAP Ariba', 'Oracle')),
  stage text not null default 'Diagnóstico' check (stage in ('Diagnóstico', 'Revisión Documental', 'Radicación', 'Adjudicado', 'No Viable')),
  viability_verdict text default 'En evaluación' check (viability_verdict in ('Viable', 'Con Observaciones', 'No Viable', 'En evaluación')),
  closing_date date,
  estimated_budget text,
  notes text,
  documents jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.tenders enable row level security;

-- Los clientes solo ven sus propias licitaciones; los admins ven todas
create policy "Clients view own tenders or admin views all"
  on public.tenders for select
  using (auth.uid() = client_id or public.is_admin());

-- Los clientes pueden crear/actualizar sus propios procesos (para cargar documentos base) y los admins todos
create policy "Clients can insert own tenders or admin all"
  on public.tenders for insert
  with check (auth.uid() = client_id or public.is_admin());

create policy "Clients can update own tenders or admin all"
  on public.tenders for update
  using (auth.uid() = client_id or public.is_admin())
  with check (auth.uid() = client_id or public.is_admin());

create policy "Only admins can delete tenders"
  on public.tenders for delete
  using (public.is_admin());

-- Bucket de Storage para documentos base de licitaciones (opcional si se habilita Storage)
insert into storage.buckets (id, name, public)
values ('tender-documents', 'tender-documents', false)
on conflict (id) do nothing;

create policy "Authenticated users can upload own tender docs"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'tender-documents' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "Users can read own tender docs or admin all"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'tender-documents'
    and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin())
  );
