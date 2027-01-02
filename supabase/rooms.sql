begin;

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  room text not null check (room in ('cafe','lobby','study','team','screening','reading','mixtape','treehouse','clay','bites','yoga','trail','journey','trophy','about','classroom','memory','bottles','renovation','rooftop')),
  title text not null check (char_length(title) between 1 and 80),
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and char_length(data::text) <= 24000),
  published boolean not null default false,
  hidden boolean not null generated always as (
    room = 'bottles'
    or (room = 'yoga' and coalesce(data->>'reach', 'Private') <> 'Public')
    or coalesce(data->>'reach', '') = 'Private'
    or (room = 'journey' and coalesce(data->>'kind', 'Private') like 'Private%')
  ) stored,
  created_at timestamptz not null default now()
);

create index if not exists items_room on public.items (room, created_at desc);

alter table public.items enable row level security;
revoke all on public.items from anon, authenticated;
grant select on public.items to anon, authenticated;
grant insert, update, delete on public.items to authenticated;

drop policy if exists "visitors read public items" on public.items;
create policy "visitors read public items" on public.items for select to anon using (published and not hidden);
drop policy if exists "signed in read public or own items" on public.items;
create policy "signed in read public or own items" on public.items for select to authenticated using ((published and not hidden) or public.is_owner());
drop policy if exists "owner adds items" on public.items;
create policy "owner adds items" on public.items for insert to authenticated with check (public.is_owner());
drop policy if exists "owner edits items" on public.items;
create policy "owner edits items" on public.items for update to authenticated using (public.is_owner()) with check (public.is_owner());
drop policy if exists "owner deletes items" on public.items;
create policy "owner deletes items" on public.items for delete to authenticated using (public.is_owner());

create table if not exists public.bottle_tries (
  bottle uuid not null references public.items (id) on delete cascade,
  tried_at timestamptz not null default now()
);

alter table public.bottle_tries enable row level security;
revoke all on public.bottle_tries from anon, authenticated;

drop function if exists public.list_bottles();
create function public.list_bottles()
returns table (id uuid, title text, question text, circle text)
language sql stable security definer set search_path = ''
as $$
  select i.id, i.title, coalesce(i.data->>'question', ''), coalesce(i.data->>'group', 'Friends')
  from public.items i
  where i.room = 'bottles' and i.published
  order by i.created_at desc
$$;

create or replace function public.open_bottle(bottle_id uuid, guess text)
returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  found_item public.items;
begin
  select * into found_item from public.items where id = bottle_id and room = 'bottles' and published for update;
  if not found then
    return jsonb_build_object('status', 'gone');
  end if;
  delete from public.bottle_tries where bottle = bottle_id and tried_at < now() - interval '10 minutes';
  if (select count(*) from public.bottle_tries where bottle = bottle_id) >= 20 then
    return jsonb_build_object('status', 'wait');
  end if;
  if coalesce(btrim(found_item.data->>'answer'), '') <> '' and lower(btrim(left(guess, 80))) = lower(btrim(found_item.data->>'answer')) then
    return jsonb_build_object(
      'status', 'open',
      'story', coalesce(found_item.data->>'story', ''),
      'song', coalesce(found_item.data->>'song', ''),
      'sent', to_char(found_item.created_at at time zone 'Asia/Jakarta', 'YYYY-MM-DD')
    );
  end if;
  insert into public.bottle_tries (bottle) values (bottle_id);
  return jsonb_build_object('status', 'wrong');
end
$$;

revoke all on function public.list_bottles() from public;
revoke all on function public.open_bottle(uuid, text) from public;
grant execute on function public.list_bottles() to anon, authenticated;
grant execute on function public.open_bottle(uuid, text) to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('uploads', 'uploads', true, 5242880, array['image/webp', 'image/jpeg', 'image/png', 'application/pdf'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "owner sees uploads" on storage.objects;
create policy "owner sees uploads" on storage.objects for select to authenticated using (bucket_id = 'uploads' and public.is_owner());
drop policy if exists "owner adds uploads" on storage.objects;
create policy "owner adds uploads" on storage.objects for insert to authenticated with check (bucket_id = 'uploads' and public.is_owner());
drop policy if exists "owner deletes uploads" on storage.objects;
create policy "owner deletes uploads" on storage.objects for delete to authenticated using (bucket_id = 'uploads' and public.is_owner());

commit;
