create extension if not exists postgis;
create extension if not exists pgcrypto;

create type public.user_role as enum ('client', 'talent');
create type public.tier_package as enum ('basic', 'standard', 'premium');

create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  role public.user_role not null,
  full_name text,
  age int not null check (age >= 18),
  current_location geography(point, 4326),
  is_verified boolean default false not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table public.wallets (
  profile_id uuid references public.profiles(id) on delete cascade primary key,
  balance_cents bigint default 0 not null check (balance_cents >= 0),
  currency text default 'USD' not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table public.talent_profiles (
  profile_id uuid references public.profiles(id) on delete cascade primary key,
  display_name text not null,
  city text not null,
  preview_bio text not null,
  full_bio text not null,
  unlock_price_cents int not null check (unlock_price_cents > 0),
  hourly_rate_cents int not null check (hourly_rate_cents > 0),
  is_published boolean default false not null
);

create table public.talent_media (
  id uuid primary key default gen_random_uuid(),
  talent_id uuid references public.profiles(id) on delete cascade not null,
  storage_path text not null,
  sort_order int not null default 0,
  is_public_preview boolean default false not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table public.talent_boosts (
  id uuid primary key default gen_random_uuid(),
  talent_id uuid references public.profiles(id) on delete cascade not null,
  package public.tier_package not null,
  expires_at timestamptz not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table public.profile_unlocks (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.profiles(id) on delete cascade not null,
  talent_id uuid references public.profiles(id) on delete cascade not null,
  unlocked_at timestamptz default timezone('utc'::text, now()) not null,
  unique(client_id, talent_id),
  check (client_id <> talent_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid references public.profiles(id) on delete cascade not null,
  recipient_id uuid references public.profiles(id) on delete cascade not null,
  body text not null check (length(body) between 1 and 4000),
  created_at timestamptz default timezone('utc'::text, now()) not null,
  check (sender_id <> recipient_id)
);

create table public.active_meetups (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.profiles(id) on delete cascade not null,
  talent_id uuid references public.profiles(id) on delete cascade not null,
  hourly_rate_cents int not null check (hourly_rate_cents > 0),
  start_time timestamptz default timezone('utc'::text, now()) not null,
  last_billing_cycle timestamptz default timezone('utc'::text, now()) not null,
  status text default 'active' not null check (status in ('active', 'completed', 'cancelled')),
  check (client_id <> talent_id)
);

create table public.location_pings (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade not null,
  location geography(point, 4326) not null,
  accuracy_meters numeric,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table public.ledger_entries (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade not null,
  meetup_id uuid references public.active_meetups(id) on delete set null,
  amount_cents bigint not null,
  reason text not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create index location_pings_profile_created_idx on public.location_pings(profile_id, created_at desc);
create index talent_media_talent_sort_idx on public.talent_media(talent_id, sort_order);
create index active_meetups_status_idx on public.active_meetups(status);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role public.user_role;
  requested_age int;
begin
  requested_role := coalesce((new.raw_user_meta_data ->> 'role')::public.user_role, 'client');
  requested_age := greatest(coalesce((new.raw_user_meta_data ->> 'age')::int, 18), 18);

  insert into public.profiles(id, role, full_name, age)
  values (
    new.id,
    requested_role,
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    requested_age
  );

  insert into public.wallets(profile_id)
  values (new.id);

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.wallets enable row level security;
alter table public.talent_profiles enable row level security;
alter table public.talent_media enable row level security;
alter table public.talent_boosts enable row level security;
alter table public.profile_unlocks enable row level security;
alter table public.messages enable row level security;
alter table public.active_meetups enable row level security;
alter table public.location_pings enable row level security;
alter table public.ledger_entries enable row level security;

create or replace function public.is_verified_profile(profile uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = profile and is_verified = true
  );
$$;

create or replace function public.has_profile_unlock(client uuid, talent uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profile_unlocks
    where client_id = client and talent_id = talent
  );
$$;

create or replace function public.set_location_from_lat_lng()
returns trigger
language plpgsql
as $$
begin
  if new.location is null then
    raise exception 'location is required';
  end if;
  update public.profiles
  set current_location = new.location
  where id = new.profile_id;
  return new;
end;
$$;

create trigger location_pings_update_profile_location
after insert on public.location_pings
for each row execute function public.set_location_from_lat_lng();

create policy "Users can read their own profile"
on public.profiles for select
using (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Verified users can read published talent basics"
on public.talent_profiles for select
using (
  is_published = true
  and public.is_verified_profile(auth.uid())
);

create policy "Talent can manage own profile"
on public.talent_profiles for all
using (auth.uid() = profile_id)
with check (auth.uid() = profile_id);

create policy "Users can read own wallet"
on public.wallets for select
using (auth.uid() = profile_id);

create policy "Public preview media visible to verified users"
on public.talent_media for select
using (
  is_public_preview = true
  and public.is_verified_profile(auth.uid())
);

create policy "Unlocked media visible to purchasing client"
on public.talent_media for select
using (
  public.has_profile_unlock(auth.uid(), talent_id)
  or auth.uid() = talent_id
);

create policy "Talent can manage own media"
on public.talent_media for all
using (auth.uid() = talent_id)
with check (auth.uid() = talent_id);

create policy "Clients can read own unlocks"
on public.profile_unlocks for select
using (auth.uid() = client_id or auth.uid() = talent_id);

create policy "Clients can create own unlocks"
on public.profile_unlocks for insert
with check (auth.uid() = client_id and public.is_verified_profile(auth.uid()));

create policy "Participants can read messages"
on public.messages for select
using (
  auth.uid() in (sender_id, recipient_id)
  and (
    public.has_profile_unlock(sender_id, recipient_id)
    or public.has_profile_unlock(recipient_id, sender_id)
  )
);

create policy "Participants can send unlocked messages"
on public.messages for insert
with check (
  auth.uid() = sender_id
  and (
    public.has_profile_unlock(sender_id, recipient_id)
    or public.has_profile_unlock(recipient_id, sender_id)
  )
);

create policy "Participants can read meetups"
on public.active_meetups for select
using (auth.uid() in (client_id, talent_id));

create policy "Participants can insert location pings"
on public.location_pings for insert
with check (auth.uid() = profile_id);

create policy "Users can read own ledger"
on public.ledger_entries for select
using (auth.uid() = profile_id);

create or replace view public.latest_locations as
select distinct on (profile_id)
  profile_id,
  location,
  accuracy_meters,
  created_at
from public.location_pings
order by profile_id, created_at desc;

create or replace function public.meetup_participants_within_radius(
  meetup_id_input uuid,
  radius_meters_input numeric
)
returns boolean
language sql
security definer
set search_path = public
as $$
  with meetup as (
    select client_id, talent_id
    from public.active_meetups
    where id = meetup_id_input and status = 'active'
  ),
  client_location as (
    select ll.location
    from public.latest_locations ll
    join meetup m on m.client_id = ll.profile_id
  ),
  talent_location as (
    select ll.location
    from public.latest_locations ll
    join meetup m on m.talent_id = ll.profile_id
  )
  select coalesce((
    select st_dwithin(c.location, t.location, radius_meters_input)
    from client_location c cross join talent_location t
  ), false);
$$;

create or replace function public.bill_meetup_hour(meetup_id_input uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  meetup_record public.active_meetups%rowtype;
begin
  select *
  into meetup_record
  from public.active_meetups
  where id = meetup_id_input
  and status = 'active'
  for update;

  if not found then
    raise exception 'Active meetup not found';
  end if;

  if meetup_record.last_billing_cycle > timezone('utc'::text, now()) - interval '1 hour' then
    return;
  end if;

  update public.wallets
  set
    balance_cents = balance_cents - meetup_record.hourly_rate_cents,
    updated_at = timezone('utc'::text, now())
  where profile_id = meetup_record.client_id
  and balance_cents >= meetup_record.hourly_rate_cents;

  if not found then
    raise exception 'Client wallet has insufficient funds';
  end if;

  update public.wallets
  set
    balance_cents = balance_cents + meetup_record.hourly_rate_cents,
    updated_at = timezone('utc'::text, now())
  where profile_id = meetup_record.talent_id;

  insert into public.ledger_entries(profile_id, meetup_id, amount_cents, reason)
  values
    (meetup_record.client_id, meetup_record.id, -meetup_record.hourly_rate_cents, 'meetup_hour_debit'),
    (meetup_record.talent_id, meetup_record.id, meetup_record.hourly_rate_cents, 'meetup_hour_credit');

  update public.active_meetups
  set last_billing_cycle = last_billing_cycle + interval '1 hour'
  where id = meetup_record.id;
end;
$$;
