-- Admin, publications, mailing and statistics tables.
-- All access happens through the service-role key (RLS enabled, no public
-- policies) — nothing here is writable from the browser.

-- Admin users (roles: admin | editor). Passwords are scrypt hashes.
create table if not exists admin_users (
  id uuid primary key,
  email text unique not null,
  name text,
  role text not null default 'editor' check (role in ('admin','editor')),
  password_hash text not null,
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

-- Server-side sessions (only the SHA-256 of the cookie token is stored).
create table if not exists admin_sessions (
  token_hash text primary key,
  user_id uuid not null references admin_users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- Multi-language publications (news, history, culture…).
-- Primary fields are the English copy; `title/excerpt/body_md` are objects
-- keyed by language code (en, fr, ar, es, de, it).
create table if not exists publications (
  id uuid primary key,
  slug text unique not null,
  category text not null default 'news',
  cover_image text,
  cover_credit text,
  status text not null default 'draft' check (status in ('draft','published')),
  author text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  title jsonb not null default '{}',
  excerpt jsonb not null default '{}',
  body_md jsonb not null default '{}'
);
create index if not exists publications_status_idx on publications (status, published_at desc);

-- Newsletter subscribers (mailing provider is configured later).
create table if not exists subscribers (
  email text primary key,
  lang text default 'en',
  confirmed boolean default false,
  created_at timestamptz not null default now()
);

-- Privacy-friendly, cookieless visit log (aggregated in /admin statistics).
create table if not exists visits (
  at timestamptz not null default now(),
  path text not null,
  ref text,
  lang text,
  source text,
  device text,
  country text,
  screen text
);
create index if not exists visits_at_idx on visits (at desc);

-- Simple key/value settings controlled from the admin panel.
create table if not exists settings (
  key text primary key,
  value jsonb
);

alter table admin_users enable row level security;
alter table admin_sessions enable row level security;
alter table publications enable row level security;
alter table subscribers enable row level security;
alter table visits enable row level security;
alter table settings enable row level security;
