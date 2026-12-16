"use server";
import { dispatchMail } from "@/lib/shipment-mail";
import { readBooking } from "@/lib/consignment";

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

export async function create(
  _previous: string,
  form: FormData,
): Promise<string> {
  const user = await currentStaff();
  if (!user || !["owner", "admin", "dispatcher"].includes(user.role))
    redirect(dashboard);

  const parsed = readBooking(form);
  if (typeof parsed === "string") return parsed;
  const { origin, destination, customer, eta, consignment } = parsed;
  const editing = text(form, "code");
  const saved = editing
    ? await trackingDatabase()
        .query(
          "UPDATE tracking_shipments SET origin_city=$1,destination_city=$2,estimated_delivery=$3,customer=$4,consignment=$6 WHERE code=$5 RETURNING code,txid_current()::text AS tx",
          [
            origin,
            destination,
            eta || null,
            customer,
            normalizeCode(editing),
            consignment,
          ],
        )
        .then((r) => r.rows[0])
        .catch(() => null)
    : await createShipment(
        origin,
        destination,
        eta || null,
        customer,
        user.username,
        consignment,
      ).catch(() => null);
  const code = saved?.code;
  if (!code)
    return "Unable to save the shipment. Check the connection and try again.";
  await dispatchMail(code, { tx: saved.tx }).catch(() =>
    console.error("Email queue unavailable"),
  );
  redirect("/admin?code=" + code + "&saved=1");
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
  if (saved)
    await dispatchMail(code, { tx: saved }).catch(() =>
      console.error("Email queue unavailable"),
    );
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
        `WITH changed AS (UPDATE tracking_staff_users SET role=$2,enabled=$3,reset_hash=NULL,verify_hash=NULL,pending_email=NULL WHERE username=$1 AND role<>'owner' RETURNING username), revoked AS (DELETE FROM tracking_staff_sessions WHERE username IN (SELECT username FROM changed)) SELECT username FROM changed`,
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
export async function retryMail(form: FormData) {
  const user = await currentStaff();
  const code = normalizeCode(text(form, "code")),
    id = text(form, "id");
  if (
    !code ||
    !user ||
    !["owner", "admin", "dispatcher"].includes(user.role) ||
    !/^\d{1,18}$/.test(id)
  )
    redirect(dashboard);
  await dispatchMail(code, { id });
  redirect("/admin?code=" + code);
}
export async function issueInvoice(
  _previous: string,
  form: FormData,
): Promise<string> {
  const user = await currentStaff(),
    code = normalizeCode(text(form, "code"));
  if (!user || !["owner", "admin", "dispatcher"].includes(user.role) || !code)
    redirect(dashboard);
  const billTo = text(form, "billTo"),
    due = text(form, "due"),
    terms = text(form, "terms"),
    currency = text(form, "currency");
  const amounts = [0, 1, 2].map((i) => text(form, "charge" + i) || "0");
  if (
    !billTo ||
    billTo.length > 480 ||
    terms.length > 300 ||
    ![
      "USD",
      "CAD",
      "EUR",
      "GBP",
      "NGN",
      "AUD",
      "AED",
      "ZAR",
      "CNY",
      "INR",
    ].includes(currency)
  )
    return "Check billing details.";
  if (
    !/^\d{4}-\d\d-\d\d$/.test(due) ||
    !Number.isFinite(Date.parse(due)) ||
    new Date(due).toISOString().slice(0, 10) !== due ||
    due < new Date().toISOString().slice(0, 10)
  )
    return "Choose today or a future due date (UTC).";
  if (
    amounts.some((v) => !/^\d{1,9}(\.\d{1,2})?$/.test(v)) ||
    Number(amounts[0]) <= 0
  )
    return "Enter a positive freight charge and up to two decimal places.";
  const charges = {
    billTo,
    due,
    terms,
    currency,
    amounts: amounts.map((v) => Math.round(Number(v) * 100)),
  };
  const result = await trackingDatabase()
    .query(
      `INSERT INTO shipment_invoices(code,issued_by,snapshot,charges) SELECT code,$2,to_jsonb(s),$3 FROM tracking_shipments s WHERE code=$1 AND consignment IS NOT NULL ON CONFLICT(code) DO NOTHING`,
      [code, user.username, charges],
    )
    .catch(() => null);
  if (!result)
    return "Could not issue invoice. Check the connection and try again.";
  redirect("/admin?code=" + code + "&document=invoice");
}
