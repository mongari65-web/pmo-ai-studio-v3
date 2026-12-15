-- Liste d'attente « Prévenez-moi à l'ouverture des offres » (page Tarifs).
-- À exécuter une fois dans Supabase > SQL Editor.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text default 'pricing',
  created_at timestamptz not null default now()
);

create unique index if not exists waitlist_email_key on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

-- Tout visiteur peut s'inscrire ; personne ne peut relire la liste depuis le site (lecture via le tableau de bord Supabase).
drop policy if exists "waitlist_insert_public" on public.waitlist;
create policy "waitlist_insert_public" on public.waitlist
  for insert to anon, authenticated
  with check (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$');
