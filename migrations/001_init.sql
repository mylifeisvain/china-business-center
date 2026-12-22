create table if not exists app_settings (
  key text primary key,
  value text not null
);

create table if not exists stored_files (
  id text primary key,
  filename text not null,
  mime_type text not null,
  byte_size integer not null,
  content bytea not null,
  created_at timestamptz not null default now()
);

create table if not exists books (
  id text primary key,
  title text not null,
  author text not null,
  published_on date not null,
  description text not null,
  cover_url text,
  cover_file_id text references stored_files(id) on delete set null,
  spine_color text not null default '#0B1F3A',
  kyobo_url text,
  yes24_url text,
  aladin_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists members (
  id text primary key,
  name text not null,
  role_group text not null,
  title text not null,
  bio text not null,
  fields text not null,
  email text,
  phone text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists notices (
  id text primary key,
  title text not null,
  content text not null,
  is_pinned boolean not null default false,
  view_count integer not null default 0,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists resources (
  id text primary key,
  title text not null,
  category text not null,
  summary text not null,
  content text not null,
  file_id text references stored_files(id) on delete set null,
  view_count integer not null default 0,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists admin_users (
  id text primary key,
  username text unique not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists admin_sessions (
  id text primary key,
  user_id text not null references admin_users(id) on delete cascade,
  token_hash text unique not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists books_sort_idx on books (sort_order, published_on desc);
create index if not exists members_sort_idx on members (role_group, sort_order);
create index if not exists notices_list_idx on notices (is_pinned desc, published_at desc);
create index if not exists resources_list_idx on resources (category, published_at desc);
create index if not exists admin_sessions_expires_idx on admin_sessions (expires_at);
