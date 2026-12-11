-- En Skill Enhancer v10.9: the AI plans' tables (Cloudflare D1). The administrator's 「足りないものを作る」 (settings → AI プラン)
-- makes them; or paste all of this into the D1 database's console once.
-- plans: one row a person (uid = Firebase's). The state is copied from Stripe by the webhook (the server asks Stripe
--        again for each event). plan = p100〜p500 (plans.js); times in milliseconds. mode = Stripe's test / live: a row of the
--        other mode is not used (the tests before going live do not give anyone a plan).
CREATE TABLE IF NOT EXISTS plans (
  uid TEXT PRIMARY KEY,
  customer TEXT NOT NULL DEFAULT '',
  subscription TEXT NOT NULL DEFAULT '',
  item TEXT NOT NULL DEFAULT '',
  plan TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT '',
  cancel_at_end INTEGER NOT NULL DEFAULT 0,
  auto_stopped INTEGER NOT NULL DEFAULT 0,
  pay_failed INTEGER NOT NULL DEFAULT 0,
  period_start INTEGER NOT NULL DEFAULT 0,
  period_end INTEGER NOT NULL DEFAULT 0,
  checkout TEXT NOT NULL DEFAULT '',
  checkout_at INTEGER NOT NULL DEFAULT 0,
  dup INTEGER NOT NULL DEFAULT 0,
  updated INTEGER NOT NULL DEFAULT 0,
  mode TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS plans_subscription ON plans (subscription);
CREATE INDEX IF NOT EXISTS plans_customer ON plans (customer);
-- usage: the AI of one period (a paid month, or the administrator's month). Yen in millionths (micro-yen).
CREATE TABLE IF NOT EXISTS usage (
  uid TEXT NOT NULL,
  period_start INTEGER NOT NULL,
  plan TEXT NOT NULL DEFAULT '',
  cap_micro INTEGER NOT NULL DEFAULT 0,
  used_micro INTEGER NOT NULL DEFAULT 0,
  calls INTEGER NOT NULL DEFAULT 0,
  updated INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (uid, period_start)
);
-- events: Stripe's events already done (each is done once)
CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  at INTEGER NOT NULL DEFAULT 0
);
-- log: each AI request (for the limits a minute / a day and the administrator's numbers; older than 30 days goes)
CREATE TABLE IF NOT EXISTS log (
  uid TEXT NOT NULL,
  at INTEGER NOT NULL,
  kind TEXT NOT NULL DEFAULT '',
  in_tok INTEGER NOT NULL DEFAULT 0,
  out_tok INTEGER NOT NULL DEFAULT 0,
  yen_micro INTEGER NOT NULL DEFAULT 0,
  ok INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS log_uid_at ON log (uid, at);
CREATE INDEX IF NOT EXISTS log_at ON log (at);
-- config: what the administrator's 「足りないものを作る」 made in Stripe (the customer portal's settings, by the mode: portal_test / portal_live)
CREATE TABLE IF NOT EXISTS config (
  k TEXT PRIMARY KEY,
  v TEXT NOT NULL DEFAULT ''
);
