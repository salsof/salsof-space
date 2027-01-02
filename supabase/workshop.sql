begin;

create table public.owner (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.owner enable row level security;
revoke all on public.owner from anon, authenticated;

insert into public.owner (user_id)
select id from auth.users order by created_at limit 1;

create function public.is_owner() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.owner where user_id = (select auth.uid()))
$$;

revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to anon, authenticated;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  shape text not null default 'hotel' check (shape in ('hotel', 'cafes', 'board', 'plant', 'buddy', 'parcel')),
  purpose text not null default 'Personal project' check (purpose in ('Personal project', 'Coursework', 'Competition', 'Organization', 'Internship')),
  stack text[] not null default '{}',
  problem text not null default '' check (char_length(problem) <= 600),
  solution text not null default '' check (char_length(solution) <= 600),
  role text not null default '' check (char_length(role) <= 600),
  demo_url text not null default '' check (demo_url = '' or (demo_url ~* '^https?://' and char_length(demo_url) <= 300)),
  github_url text not null default '' check (github_url = '' or (github_url ~* '^https?://' and char_length(github_url) <= 300)),
  published boolean not null default false,
  starter boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;

create policy "visitors read published projects" on public.projects
  for select to anon using (published);

create policy "signed in read published or owned projects" on public.projects
  for select to authenticated using (published or (select public.is_owner()));

create policy "owner adds projects" on public.projects
  for insert to authenticated with check ((select public.is_owner()));

create policy "owner edits projects" on public.projects
  for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));

create policy "owner removes projects" on public.projects
  for delete to authenticated using ((select public.is_owner()));

insert into public.projects (name, shape, purpose, stack, problem, solution, role, github_url, published, starter)
values (
  'Salsof Space',
  'hotel',
  'Personal project',
  array['Next.js', 'React', 'Supabase'],
  'A portfolio that reads like a CV pasted on a website does not show who I am.',
  'A little hotel where every window opens into one side of me, with Cora the corgi as the guide.',
  'Concept, art direction and every decision. Built solo, coding with AI help.',
  'https://github.com/salsof/salsof-space',
  true,
  true
);

commit;
