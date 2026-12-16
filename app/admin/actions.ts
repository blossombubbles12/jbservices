"use server";

import { redirect } from "next/navigation";
import { signInStaff, signOutStaff, currentStaff } from "@/lib/tracking-auth";
import {
  addTrackingEvent,
  createShipment,
  normalizeCode,
  trackingStatuses,
  type TrackingStatus,
} from "@/lib/tracking";

const dashboard = "/admin";
const text = (form: FormData, name: string) =>
  String(form.get(name) ?? "").trim();

export async function login(form: FormData) {
  const password = String(form.get("password") ?? "");
  const signedIn = await signInStaff(text(form, "username"), password).catch(
    () => false,
  );
  redirect(signedIn ? dashboard : `${dashboard}?error=login`);
}

export async function logout() {
  await signOutStaff();
  redirect(dashboard);
}

export async function create(form: FormData) {
  const user = await currentStaff();
  if (!user || !["owner", "admin", "dispatcher"].includes(user.role))
    redirect(dashboard);
  const origin = text(form, "origin");
  const destination = text(form, "destination");
  const eta = text(form, "eta");
  const date = eta ? new Date(eta + "T00:00:00Z") : null;
  if (
    !origin ||
    origin.length > 100 ||
    !destination ||
    destination.length > 100 ||
    (date &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(eta) ||
        !Number.isFinite(date.getTime()) ||
        date.toISOString().slice(0, 10) !== eta ||
        eta.startsWith("0000")))
  ) {
    redirect(`${dashboard}?error=invalid`);
  }
  const customer = text(form, "customer");
  if (customer.length > 120) redirect("/admin?error=invalid");
  const editing = text(form, "code");
  const code = editing
    ? await trackingDatabase()
        .query(
          "UPDATE tracking_shipments SET origin_city=$1,destination_city=$2,estimated_delivery=$3,customer=$4 WHERE code=$5 RETURNING code",
          [origin, destination, eta || null, customer, normalizeCode(editing)],
        )
        .then((r) => r.rows[0]?.code)
        .catch(() => null)
    : await createShipment(
        origin,
        destination,
        eta || null,
        customer,
        user.username,
      ).catch(() => null);
  redirect(
    code ? `${dashboard}?code=${code}&saved=1` : `${dashboard}?error=save`,
  );
}

export async function update(form: FormData) {
  const user = await currentStaff();
  if (!user || !["owner", "admin", "dispatcher"].includes(user.role))
    redirect(dashboard);
  const code = normalizeCode(text(form, "code"));
  const status = text(form, "status") as TrackingStatus;
  const location = text(form, "location");
  const note = text(form, "note");
  if (
    !code ||
    !trackingStatuses.includes(status) ||
    location.length > 100 ||
    note.length > 320
  ) {
    redirect(`${dashboard}?error=invalid`);
  }
  const saved = await addTrackingEvent(
    code,
    status,
    location || null,
    note || null,
    user.username,
  ).catch(() => null);
  redirect(
    saved
      ? `${dashboard}?code=${code}&saved=1`
      : `${dashboard}?error=${saved === null ? "save" : "missing"}`,
  );
}

import { trackingDatabase } from "@/lib/tracking";
import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
export async function team(form: FormData) {
  const me = await currentStaff();
  if (me?.role !== "owner") redirect("/admin");
  const name = text(form, "username").toLowerCase(),
    role = text(form, "role"),
    password = String(form.get("password") ?? "");
  const fail = "/admin?view=team&error=account";
  if (
    !/^[a-z0-9._-]{1,64}$/.test(name) ||
    name === me.username ||
    !["admin", "dispatcher", "viewer"].includes(role)
  )
    redirect(fail);
  const db = trackingDatabase();
  let success = false;
  try {
    if (form.has("existing")) {
      const result = await db.query(
        `WITH changed AS (UPDATE tracking_staff_users SET role=$2,enabled=$3 WHERE username=$1 AND role<>'owner' RETURNING username), revoked AS (DELETE FROM tracking_staff_sessions WHERE username IN (SELECT username FROM changed)) SELECT username FROM changed`,
        [name, role, form.has("enabled")],
      );
      success = !!result.rowCount;
    } else if (password.length >= 12 && password.length <= 256) {
      const salt = randomBytes(16).toString("hex");
      const hash = (await promisify(scrypt)(password, salt, 64)) as Buffer;
      await db.query(
        "INSERT INTO tracking_staff_users(username,password_salt,password_hash,role) VALUES($1,$2,$3,$4)",
        [name, salt, hash.toString("hex"), role],
      );
      success = true;
    }
  } catch {
    success = false;
  }
  redirect(success ? "/admin?view=team&saved=1" : fail);
}
