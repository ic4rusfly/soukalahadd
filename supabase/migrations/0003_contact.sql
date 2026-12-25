-- Contact form messages (parity with the MySQL schema, deploy/mysql-schema.sql).
create table if not exists contact_messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text,
  email       text not null,
  subject     text,
  message     text not null,
  lang        text,
  ip          text,
  status      text not null default 'new'
);

create index if not exists contact_messages_created_idx on contact_messages (created_at desc);

alter table contact_messages enable row level security;
