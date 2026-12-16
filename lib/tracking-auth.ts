import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "jb_tracking_staff";
const sessionSeconds = 8 * 60 * 60;

function password() {
  const secret = process.env.TRACKING_STAFF_PASSWORD;
  return secret && secret.length >= 24 ? secret : undefined;
}

function equal(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function signature(expiry: string, secret: string) {
  return createHmac("sha256", secret).update(`jb-tracking-staff:${expiry}`).digest("hex");
}

export function staffConfigured() {
  return Boolean(password());
}

export async function staffSignedIn() {
  const secret = password();
  const session = (await cookies()).get(cookieName)?.value;
  if (!secret || !session) return false;
  const [expiry, mac] = session.split(".");
  return Boolean(mac && /^\d+$/.test(expiry) && Number(expiry) > Date.now() && equal(mac, signature(expiry, secret)));
}

export async function signInStaff(candidate: string) {
  const secret = password();
  if (!secret || !equal(candidate, secret)) return false;
  const expiry = String(Date.now() + sessionSeconds * 1000);
  (await cookies()).set(cookieName, `${expiry}.${signature(expiry, secret)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/staff/tracking",
    maxAge: sessionSeconds,
  });
  return true;
}

export async function signOutStaff() {
  (await cookies()).set(cookieName, "", { path: "/staff/tracking", maxAge: 0 });
}
