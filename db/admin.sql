ALTER TABLE tracking_staff_users ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'dispatcher' CHECK(role IN ('owner','admin','dispatcher','viewer'));
ALTER TABLE tracking_staff_users ADD COLUMN IF NOT EXISTS enabled boolean NOT NULL DEFAULT true;
ALTER TABLE tracking_shipments ADD COLUMN IF NOT EXISTS customer text NOT NULL DEFAULT '';
ALTER TABLE tracking_events ADD COLUMN IF NOT EXISTS author text;
CREATE INDEX IF NOT EXISTS tracking_created ON tracking_shipments(created_at DESC);
CREATE TABLE IF NOT EXISTS tracking_attempts (username text PRIMARY KEY, attempts integer NOT NULL, started timestamptz NOT NULL);
