"use server";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { trackingDatabase } from "@/lib/tracking";
import { currentStaff, signOutStaff } from "@/lib/tracking-auth";
import { emailSettings, sendSecurityEmail } from "@/lib/shipment-mail";
const get = (form: FormData, key: string) => String(form.get(key) ?? "");
const hash = (v: string) => createHash("sha256").update(v).digest("hex");
const makeKey = () => randomBytes(32).toString("hex");
const derive = promisify(scrypt);
const profile = "/admin?view=profile";
const settings = "/admin?view=settings";
const validEmail = (email: string) =>
  email.length <= 254 && /^[a-z0-9._%+\-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email);
async function staff() {
  const user = await currentStaff();
  if (!user) redirect("/admin");
  return user;
}
async function confirmPassword(username: string, password: string) {
  if (!password || password.length > 256) return null;
  const {
    rows: [a],
  } = await trackingDatabase().query(
    "SELECT password_hash,password_salt FROM tracking_staff_users WHERE username=$1 AND enabled",
    [username],
  );
  if (!a) return null;
  const value = (await derive(password, a.password_salt, 64)) as Buffer;
  return timingSafeEqual(value, Buffer.from(a.password_hash, "hex"))
    ? a.password_hash
    : null;
}
export async function saveProfile(form: FormData) {
  const user = await staff();
  const name = get(form, "display").trim(),
    phone = get(form, "phone").trim();
  if (name.length > 80 || phone.length > 35)
    redirect(profile + "&error=invalid");
  await trackingDatabase().query(
    "UPDATE tracking_staff_users SET display_name=$2,phone=$3 WHERE username=$1 AND enabled",
    [user.username, name, phone],
  );
  redirect(profile + "&saved=1");
}
export async function savePreferences(form: FormData) {
  const user = await staff();
  const home = get(form, "home"),
    size = Number(get(form, "size"));
  if (
    !["overview", "shipments", "activity"].includes(home) ||
    ![15, 30, 50].includes(size)
  )
    redirect(settings + "&error=invalid");
  await trackingDatabase().query(
    "UPDATE tracking_staff_users SET home_view=$2,page_size=$3 WHERE username=$1 AND enabled",
    [user.username, home, size],
  );
  redirect(settings + "&saved=1");
}
export async function requestVerification(form: FormData) {
  const user = await staff();
  const email = get(form, "email").trim().toLowerCase();
  if (
    !validEmail(email) ||
    email === user.email ||
    !emailSettings() ||
    process.env.JB_DEMO === "1"
  )
    redirect(profile + "&notice=unavailable");
  const credential = await confirmPassword(user.username, get(form, "current"));
  if (!credential) redirect(profile + "&notice=incorrect");
  const key = makeKey();
  const result = await trackingDatabase().query(
    `UPDATE tracking_staff_users SET pending_email=$2,verify_hash=$3,verify_sent=now() WHERE username=$1 AND enabled AND password_hash=$4 AND (verify_sent IS NULL OR verify_sent<now()-interval '1 minute')`,
    [user.username, email, hash(key), credential],
  );
  if (!result.rowCount) redirect(profile + "&notice=wait");
  const sent = await sendSecurityEmail(email, "verify", key);
  if (!sent)
    await trackingDatabase().query(
      "UPDATE tracking_staff_users SET verify_hash=NULL,pending_email=NULL WHERE verify_hash=$1",
      [hash(key)],
    );
  redirect(profile + "&notice=" + (sent ? "sent" : "unavailable"));
}
export async function verifyAddress(form: FormData) {
  const token = get(form, "token");
  if (!/^[a-f0-9]{64}$/.test(token))
    redirect("/admin?account=verify&notice=expired");
  const result = await trackingDatabase()
    .query(
      `WITH prior AS (SELECT username,email AS previous FROM tracking_staff_users WHERE enabled AND verify_hash=$1 AND pending_email IS NOT NULL AND verify_sent>now()-interval '15 minutes' FOR UPDATE)
 UPDATE tracking_staff_users u SET email=u.pending_email,pending_email=NULL,verify_hash=NULL,reset_hash=NULL FROM prior WHERE prior.username=u.username AND u.verify_hash=$1 RETURNING prior.previous`,
      [hash(token)],
    )
    .catch(() => null);
  if (!result?.rowCount) redirect("/admin?account=verify&notice=expired");
  const previous = result.rows[0].previous;
  if (previous) await sendSecurityEmail(previous, "address");
  redirect(profile + "&notice=verified");
}
export async function forgotPassword(form: FormData) {
  const email = get(form, "email").trim().toLowerCase();
  if (validEmail(email) && emailSettings() && process.env.JB_DEMO !== "1") {
    after(async () => {
      try {
        const token = makeKey();
        const result = await trackingDatabase().query(
          `UPDATE tracking_staff_users SET reset_hash=$2,reset_sent=now() WHERE enabled AND email=$1 AND (reset_sent IS NULL OR reset_sent<now()-interval '2 minutes')`,
          [email, hash(token)],
        );
        if (
          result.rowCount &&
          !(await sendSecurityEmail(email, "reset", token))
        ) {
          await trackingDatabase().query(
            "UPDATE tracking_staff_users SET reset_hash=NULL WHERE reset_hash=$1",
            [hash(token)],
          );
          console.error("Recovery email could not be sent");
        }
      } catch {
        console.error("Account recovery unavailable");
      }
    });
  }
  redirect("/admin?account=forgot&notice=requested");
}
export async function replacePassword(
  _state: string,
  form: FormData,
): Promise<string> {
  const password = get(form, "password");
  if (
    password.length < 12 ||
    password.length > 256 ||
    password !== get(form, "confirm")
  )
    return "Use 12–256 characters and make sure both passwords match.";
  const token = get(form, "token");
  const db = trackingDatabase();
  let where: string, params: string[];
  const invalid =
    "This link is invalid or expired. Request a new password reset.";
  if (token) {
    if (!/^[a-f0-9]{64}$/.test(token)) return invalid;
    where = "reset_hash=$3 AND reset_sent>now()-interval '15 minutes'";
    params = [hash(token)];
    if (
      !(
        await db.query(
          "SELECT 1 FROM tracking_staff_users WHERE enabled AND reset_hash=$1 AND reset_sent>now()-interval '15 minutes'",
          params,
        )
      ).rowCount
    )
      return invalid;
  } else {
    const user = await staff();
    const current = get(form, "current");
    const credential = await confirmPassword(user.username, current);
    if (!credential) return "Your current password was incorrect.";
    if (password === current) return "Choose a different password.";
    where = "username=$3 AND password_hash=$4";
    params = [user.username, credential];
  }
  const salt = randomBytes(16).toString("hex");
  const value = ((await derive(password, salt, 64)) as Buffer).toString("hex");
  const result = await db.query(
    `WITH changed AS (UPDATE tracking_staff_users SET password_salt=$1,password_hash=$2,password_changed=now(),reset_hash=NULL,verify_hash=NULL,pending_email=NULL WHERE enabled AND ${where} RETURNING username,email),
 revoked AS (DELETE FROM tracking_staff_sessions WHERE username IN (SELECT username FROM changed)),
 cleared AS (DELETE FROM tracking_attempts WHERE username IN (SELECT username FROM changed))
 SELECT email FROM changed`,
    [salt, value, ...params],
  );
  if (!result.rowCount) return invalid;
  await signOutStaff();
  const email = result.rows[0].email;
  const notified = email && (await sendSecurityEmail(email, "changed"));
  redirect("/admin?notice=" + (notified ? "changed" : "changedOnly"));
}
