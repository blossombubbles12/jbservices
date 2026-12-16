"use server";

import { redirect } from "next/navigation";
import { signInStaff, signOutStaff, staffSignedIn } from "@/lib/tracking-auth";
import { addTrackingEvent, createShipment, normalizeCode, trackingStatuses, type TrackingStatus } from "@/lib/tracking";

const dashboard = "/staff/tracking";
const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

export async function login(form: FormData) {
  const password = String(form.get("password") ?? "");
  const signedIn = await signInStaff(text(form, "username"), password).catch(() => false);
  redirect(signedIn ? dashboard : `${dashboard}?error=login`);
}

export async function logout() {
  await signOutStaff();
  redirect(dashboard);
}

export async function create(form: FormData) {
  if (!(await staffSignedIn())) redirect(dashboard);
  const origin = text(form, "origin");
  const destination = text(form, "destination");
  const eta = text(form, "eta");
  const date = eta ? new Date(eta + "T00:00:00Z") : null;
  if (!origin || origin.length > 100 || !destination || destination.length > 100 ||
      (date && (!/^\d{4}-\d{2}-\d{2}$/.test(eta) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== eta || eta.startsWith("0000")))) {
    redirect(`${dashboard}?error=invalid`);
  }
  const code = await createShipment(origin, destination, eta || null).catch(() => null);
  redirect(code ? `${dashboard}?created=${code}` : `${dashboard}?error=save`);
}

export async function update(form: FormData) {
  if (!(await staffSignedIn())) redirect(dashboard);
  const code = normalizeCode(text(form, "code"));
  const status = text(form, "status") as TrackingStatus;
  const location = text(form, "location");
  const note = text(form, "note");
  if (!code || !trackingStatuses.includes(status) || location.length > 100 || note.length > 320) {
    redirect(`${dashboard}?error=invalid`);
  }
  const saved = await addTrackingEvent(code, status, location || null, note || null).catch(() => null);
  redirect(saved ? `${dashboard}?updated=1` : `${dashboard}?error=${saved === null ? "save" : "missing"}`);
}
