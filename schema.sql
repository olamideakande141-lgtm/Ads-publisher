CREATE TABLE IF NOT EXISTS users (
  tg_id INTEGER PRIMARY KEY,
  first_name TEXT,
  username TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS devices (
  device_id TEXT PRIMARY KEY,
  tg_id INTEGER NOT NULL UNIQUE,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS publishers (
  id INTEGER PRIMARY KEY,
  owner INTEGER NOT NULL,
  bot_username TEXT NOT NULL UNIQUE,
  verify_code TEXT NOT NULL UNIQUE,
  verified INTEGER NOT NULL DEFAULT 0,
  key_hash TEXT UNIQUE,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS campaigns (
  id INTEGER PRIMARY KEY,
  advertiser INTEGER NOT NULL,
  ad_type TEXT NOT NULL,
  target TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  image TEXT,
  countries TEXT NOT NULL,
  cpm_micro INTEGER NOT NULL,
  budget_micro INTEGER NOT NULL,
  daily_micro INTEGER NOT NULL,
  spent_micro INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS ledger (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  amount_micro INTEGER NOT NULL,
  kind TEXT NOT NULL,
  ref_key TEXT NOT NULL UNIQUE,
  available_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS impressions (
  id INTEGER PRIMARY KEY,
  ad_id INTEGER NOT NULL,
  viewer_key TEXT NOT NULL,
  day TEXT NOT NULL,
  publisher_id INTEGER NOT NULL,
  cost_micro INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  UNIQUE (ad_id, viewer_key, day)
);

CREATE TABLE IF NOT EXISTS withdrawals (
  id INTEGER PRIMARY KEY,
  ref TEXT NOT NULL UNIQUE,
  user_id INTEGER NOT NULL,
  amount_micro INTEGER NOT NULL,
  fee_micro INTEGER NOT NULL DEFAULT 0,
  method TEXT NOT NULL,
  address TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  tx TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS platform_config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT OR IGNORE INTO platform_config (key, value) VALUES
  ('pub_cpm_micro', '750000'),
  ('click_micro', '0'),
  ('click_cost_micro', '0'),
  ('click_enabled', '0'),
  ('min_channel_members', '200');

CREATE TABLE IF NOT EXISTS channels (
  id INTEGER PRIMARY KEY,
  owner INTEGER NOT NULL,
  chat TEXT NOT NULL UNIQUE,
  title TEXT,
  display_name TEXT,
  tg_chat_id INTEGER,
  members INTEGER NOT NULL DEFAULT 0,
  verify_code TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'unverified',
  reject_reason TEXT,
  posts_per_day INTEGER NOT NULL DEFAULT 1,
  post_times TEXT NOT NULL DEFAULT '',
  teaser INTEGER NOT NULL DEFAULT 1,
  regions TEXT NOT NULL DEFAULT 'Africa',
  verified_at INTEGER,
  reviewed_at INTEGER,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS clicks (
  id INTEGER PRIMARY KEY,
  campaign_id INTEGER NOT NULL,
  publisher_id INTEGER NOT NULL,
  viewer_key TEXT NOT NULL,
  day TEXT NOT NULL,
  cost_micro INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  UNIQUE (campaign_id, publisher_id, viewer_key, day)
);

CREATE INDEX IF NOT EXISTS idx_clicks_campaign_day ON clicks (campaign_id, day);