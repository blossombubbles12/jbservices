ALTER TABLE tracking_staff_users
 ADD COLUMN IF NOT EXISTS display_name text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS phone text NOT NULL DEFAULT '',
 ADD COLUMN IF NOT EXISTS email text,
 ADD COLUMN IF NOT EXISTS pending_email text,
 ADD COLUMN IF NOT EXISTS verify_hash text,
 ADD COLUMN IF NOT EXISTS verify_sent timestamptz,
 ADD COLUMN IF NOT EXISTS reset_hash text,
 ADD COLUMN IF NOT EXISTS reset_sent timestamptz,
 ADD COLUMN IF NOT EXISTS home_view text NOT NULL DEFAULT 'overview',
 ADD COLUMN IF NOT EXISTS page_size integer NOT NULL DEFAULT 15,
 ADD COLUMN IF NOT EXISTS password_changed timestamptz;
CREATE UNIQUE INDEX IF NOT EXISTS staff_recovery_email ON tracking_staff_users(lower(email));
CREATE UNIQUE INDEX IF NOT EXISTS staff_reset_token ON tracking_staff_users(reset_hash) WHERE reset_hash IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS staff_verify_token ON tracking_staff_users(verify_hash) WHERE verify_hash IS NOT NULL;
