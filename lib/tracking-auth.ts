import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { trackingDatabase, trackingConfigured } from "@/lib/tracking";

const cookieName = "jb_tracking_staff";
const sessionSeconds = 8 * 60 * 60;
const derive = promisify(scrypt);

function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function sessionToken() {
  const token = (await cookies()).get(cookieName)?.value;
  return token && /^[a-f0-9]{64}$/.test(token) ? token : null;
}

export async function currentStaff() {
  const token = await sessionToken();
  if (!token || !trackingConfigured()) return null;
  const result = await trackingDatabase()
    .query(
      "SELECT username, role, display_name,phone,email,pending_email,home_view,page_size,password_changed FROM tracking_staff_sessions JOIN tracking_staff_users USING(username) WHERE enabled AND token_hash = $1 AND expires_at > now()",
      [tokenHash(token)],
    )
    .catch(() => null);
  return result?.rows[0] ?? null;
}

export async function signInStaff(username: string, password: string) {
  const name = username.trim().toLowerCase();
  if (
    !trackingConfigured() ||
    !/^[a-z0-9._-]{1,64}$/.test(name) ||
    !password ||
    password.length > 256
  )
    return false;
  const db = trackingDatabase();
  const attempt = await db.query(
    `INSERT INTO tracking_attempts SELECT username,1,now() FROM tracking_staff_users WHERE username=$1 ON CONFLICT(username) DO UPDATE SET attempts=CASE WHEN tracking_attempts.started < now()-interval '10 minutes' THEN 1 ELSE tracking_attempts.attempts+1 END, started=CASE WHEN tracking_attempts.started < now()-interval '10 minutes' THEN now() ELSE tracking_attempts.started END RETURNING attempts`,
    [name],
  );
  if (attempt.rows[0]?.attempts > 10) return false;
  const result = await db.query<{
    password_salt: string;
    password_hash: string;
  }>(
    "SELECT password_salt, password_hash FROM tracking_staff_users WHERE enabled AND username = $1",
    [name],
  );
  const account = result.rows[0];
  const actual = (await derive(
    password,
    account?.password_salt ?? "jb-tracking-invalid-account",
    64,
  )) as Buffer;
  if (
    !account ||
    !timingSafeEqual(actual, Buffer.from(account.password_hash, "hex"))
  )
    return false;

  await db.query("DELETE FROM tracking_attempts WHERE username=$1", [name]);
  const token = randomBytes(32).toString("hex");
  await db.query(
    "DELETE FROM tracking_staff_sessions WHERE expires_at <= now()",
  );
  const inserted = await db.query(
    "INSERT INTO tracking_staff_sessions (token_hash, username, expires_at) SELECT $1,username,now()+$3*interval '1 second' FROM tracking_staff_users WHERE username=$2 AND enabled AND password_hash=$4 FOR UPDATE",
    [tokenHash(token), name, sessionSeconds, account.password_hash],
  );
  if (!inserted.rowCount) return false;
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: sessionSeconds,
  });
  return true;
}

export async function signOutStaff() {
  const token = await sessionToken();
  if (token && trackingConfigured()) {
    await trackingDatabase()
      .query("DELETE FROM tracking_staff_sessions WHERE token_hash = $1", [
        tokenHash(token),
      ])
      .catch(() => {});
  }
  (await cookies()).set(cookieName, "", { path: "/", maxAge: 0 });
}
