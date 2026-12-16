CREATE TABLE IF NOT EXISTS tracking_staff_users (
  username text PRIMARY KEY,
  password_salt text NOT NULL,
  password_hash text NOT NULL
);

CREATE TABLE IF NOT EXISTS tracking_staff_sessions (
  token_hash text PRIMARY KEY,
  username text NOT NULL REFERENCES tracking_staff_users(username) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS tracking_staff_sessions_expiry ON tracking_staff_sessions (expires_at);
