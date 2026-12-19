DROP TABLE IF EXISTS claims;
DROP TABLE IF EXISTS campaigns;
DROP TABLE IF EXISTS ledger;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS publishers;
DROP TABLE IF EXISTS impressions;
DROP TABLE IF EXISTS withdrawals;
DROP TABLE IF EXISTS devices;

CREATE TABLE users (
  tg_id INTEGER PRIMARY KEY, first_name TEXT, username TEXT, created_at INTEGER NOT NULL);

CREATE TABLE devices (
  device_id TEXT PRIMARY KEY, tg_id INTEGER NOT NULL UNIQUE, created_at INTEGER NOT NULL);

CREATE TABLE publishers (
  id INTEGER PRIMARY KEY, owner INTEGER NOT NULL, bot_username TEXT NOT NULL UNIQUE,
  verify_code TEXT NOT NULL UNIQUE, verified INTEGER NOT NULL DEFAULT 0,
  key_hash TEXT UNIQUE, created_at INTEGER NOT NULL);

CREATE TABLE campaigns (
  id INTEGER PRIMARY KEY, advertiser INTEGER NOT NULL, ad_type TEXT NOT NULL,
  target TEXT NOT NULL, title TEXT NOT NULL, body TEXT, image TEXT,
  countries TEXT NOT NULL, cpm_micro INTEGER NOT NULL, budget_micro INTEGER NOT NULL,
  daily_micro INTEGER NOT NULL, spent_micro INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending', created_at INTEGER NOT NULL);

CREATE TABLE ledger (
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, amount_micro INTEGER NOT NULL,
  kind TEXT NOT NULL, ref_key TEXT NOT NULL UNIQUE,
  available_at INTEGER NOT NULL, created_at INTEGER NOT NULL);

CREATE TABLE impressions (
  id INTEGER PRIMARY KEY, ad_id INTEGER NOT NULL, viewer_key TEXT NOT NULL,
  day TEXT NOT NULL, publisher_id INTEGER NOT NULL, cost_micro INTEGER NOT NULL,
  created_at INTEGER NOT NULL, UNIQUE (ad_id, viewer_key, day));

CREATE TABLE withdrawals (
  id INTEGER PRIMARY KEY, ref TEXT NOT NULL UNIQUE, user_id INTEGER NOT NULL,
  amount_micro INTEGER NOT NULL, fee_micro INTEGER NOT NULL DEFAULT 0,
  method TEXT NOT NULL, address TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending',
  tx TEXT, created_at INTEGER NOT NULL);