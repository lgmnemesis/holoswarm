create table if not exists waitlist (
  email text primary key,
  created_at timestamptz not null default now()
);
