-- Artist Web World / Echo Groove Launch OS
-- Private market-complete v1 SQL schema
-- Target: PostgreSQL

create extension if not exists "uuid-ossp";

create table artists (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  display_name text not null,
  bio text,
  theme jsonb not null default '{}'::jsonb,
  public_status text not null default 'private',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table users (
  id uuid primary key default uuid_generate_v4(),
  email text not null unique,
  display_name text,
  role text not null default 'owner',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table artist_users (
  artist_id uuid not null references artists(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  role text not null default 'owner',
  created_at timestamptz not null default now(),
  primary key (artist_id, user_id)
);

create table media_assets (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  release_id uuid,
  type text not null, -- audio, cover, promo_video, promo_image, waveform, zip, thumbnail
  storage_key text not null,
  public_url text,
  mime_type text,
  file_size_bytes bigint,
  width int,
  height int,
  duration_seconds numeric,
  checksum text,
  source text not null default 'upload', -- upload, generated, provider
  status text not null default 'uploaded', -- uploaded, processing, ready, failed, archived
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table releases (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  title text not null,
  slug text not null,
  subtitle text,
  description text,
  release_type text not null default 'single',
  status text not null default 'draft', -- draft, processing, ready, scheduled, published, archived, failed
  release_date date,
  cover_asset_id uuid references media_assets(id),
  primary_track_id uuid,
  smartlink_slug text,
  readiness_score int not null default 0,
  readiness jsonb not null default '{}'::jsonb,
  seo jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (artist_id, slug)
);

alter table media_assets
  add constraint media_assets_release_fk
  foreign key (release_id) references releases(id) on delete set null;

create table tracks (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  release_id uuid not null references releases(id) on delete cascade,
  title text not null,
  audio_asset_id uuid not null references media_assets(id),
  duration_seconds numeric,
  explicit boolean not null default false,
  track_number int not null default 1,
  is_primary boolean not null default true,
  waveform jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table releases
  add constraint releases_primary_track_fk
  foreign key (primary_track_id) references tracks(id) on delete set null;

create table promo_templates (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  supported_formats text[] not null default array['vertical_9_16','square_1_1','story_9_16'],
  config jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table render_jobs (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  release_id uuid references releases(id) on delete cascade,
  job_type text not null, -- promo_render, waveform, zip_pack
  status text not null default 'queued', -- queued, processing, completed, failed, cancelled
  input jsonb not null default '{}'::jsonb,
  output jsonb not null default '{}'::jsonb,
  error_code text,
  human_error_message text,
  attempt_count int not null default 0,
  max_attempts int not null default 3,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table promo_assets (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  release_id uuid not null references releases(id) on delete cascade,
  template_id uuid references promo_templates(id),
  render_job_id uuid references render_jobs(id),
  format text not null, -- vertical_9_16, square_1_1, story_9_16
  media_asset_id uuid references media_assets(id),
  preview_asset_id uuid references media_assets(id),
  status text not null default 'draft', -- draft, rendering, ready, approved, failed, archived
  approved_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table campaigns (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  release_id uuid not null references releases(id) on delete cascade,
  status text not null default 'draft', -- draft, ready, active, completed, archived
  campaign_mode text not null default 'balanced',
  launch_date timestamptz,
  notes text,
  reuse_source_campaign_id uuid references campaigns(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table caption_sets (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  release_id uuid not null references releases(id) on delete cascade,
  campaign_id uuid references campaigns(id) on delete cascade,
  platform text not null,
  mode text not null default 'balanced', -- safe, balanced, aggressive
  caption text not null,
  hashtags text[] not null default '{}',
  explanation text,
  status text not null default 'draft', -- draft, approved, archived
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table provider_connections (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  platform text not null,
  account_label text,
  status text not null default 'disconnected', -- disconnected, connected, degraded, failed
  scopes text[] not null default '{}',
  encrypted_token_ref text,
  provider_user_id text,
  last_probe_at timestamptz,
  last_verify_at timestamptz,
  health jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (artist_id, platform, provider_user_id)
);

create table social_posts (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  campaign_id uuid not null references campaigns(id) on delete cascade,
  release_id uuid not null references releases(id) on delete cascade,
  platform text not null,
  status text not null default 'draft', -- draft, ready, verifying, scheduled, published, manual_required, failed, archived
  caption_set_id uuid references caption_sets(id),
  promo_asset_id uuid references promo_assets(id),
  scheduled_for timestamptz,
  published_at timestamptz,
  provider_connection_id uuid references provider_connections(id),
  provider_post_id text,
  external_url text,
  fallback_required boolean not null default false,
  error_code text,
  human_error_message text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table smartlink_clicks (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  release_id uuid references releases(id) on delete set null,
  platform text,
  destination_url text not null,
  referrer text,
  user_agent text,
  ip_hash text,
  occurred_at timestamptz not null default now()
);

create table analytics_events (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid references artists(id) on delete set null,
  release_id uuid references releases(id) on delete set null,
  campaign_id uuid references campaigns(id) on delete set null,
  event_name text not null,
  source text,
  platform text,
  session_id text,
  properties jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);

create table manual_social_metrics (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references artists(id) on delete cascade,
  social_post_id uuid not null references social_posts(id) on delete cascade,
  views int,
  likes int,
  comments int,
  shares int,
  saves int,
  clicks int,
  captured_at timestamptz not null default now(),
  notes text
);

create index idx_releases_artist_status on releases(artist_id, status);
create index idx_media_assets_artist_release on media_assets(artist_id, release_id);
create index idx_render_jobs_status on render_jobs(status);
create index idx_social_posts_campaign_status on social_posts(campaign_id, status);
create index idx_analytics_events_release on analytics_events(release_id, event_name, occurred_at);
