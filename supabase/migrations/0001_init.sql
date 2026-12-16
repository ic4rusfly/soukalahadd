-- Souk El Had — initial schema (deferred: apply once a Supabase project slot is free).
-- The app reads map data from bundled JSON; only user-generated rows live here.

create table if not exists itineraries (
  id          text primary key,
  created_at  timestamptz not null default now(),
  lang        text not null default 'en',
  from_lat    double precision not null,
  from_lon    double precision not null,
  to_lat      double precision not null,
  to_lon      double precision not null,
  from_label  text,
  to_label    text,
  distance    integer,
  duration    integer,
  steps       jsonb not null default '[]'::jsonb
);

create index if not exists itineraries_created_idx on itineraries (created_at desc);

-- Future: pois table for crowd-sourced corrections (admin-reviewed).
create table if not exists poi_suggestions (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  osm_id      text,
  lat         double precision not null,
  lon         double precision not null,
  cat         text,
  name        text,
  note        text,
  status      text not null default 'pending' check (status in ('pending','approved','rejected'))
);

-- RLS: service-role key (server only) bypasses RLS; deny anon by default.
alter table itineraries enable row level security;
alter table poi_suggestions enable row level security;
