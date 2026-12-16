import { randomBytes } from "node:crypto";
import { Pool } from "pg";

export const trackingStatuses = ["Booked", "Picked up", "In transit", "At destination", "Out for delivery", "Delivered", "Exception"] as const;
export type TrackingStatus = (typeof trackingStatuses)[number];

type Shipment = { code: string; origin_city: string; destination_city: string; estimated_delivery: string | null };
type TrackingEvent = { status: TrackingStatus; location: string | null; note: string | null; created_at: Date };

let pool: Pool | undefined;

export function trackingConfigured() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function trackingDatabase() {
  if (!trackingConfigured()) throw new Error("Shipment database is not configured.");
  return pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 5000 });
}

export function normalizeCode(value: string) {
  const code = value.trim().toUpperCase();
  return /^JB-[A-F0-9]{24}$/.test(code) ? code : null;
}

export async function createShipment(origin: string, destination: string, eta: string | null) {
  const code = `JB-${randomBytes(12).toString("hex").toUpperCase()}`;
  await trackingDatabase().query(
    `WITH shipment AS (
       INSERT INTO tracking_shipments (code, origin_city, destination_city, estimated_delivery)
       VALUES ($1, $2, $3, $4) RETURNING code
     )
     INSERT INTO tracking_events (shipment_code, status, location)
     SELECT code, 'Booked', $2 FROM shipment`,
    [code, origin, destination, eta],
  );
  return code;
}

export async function addTrackingEvent(code: string, status: TrackingStatus, location: string | null, note: string | null) {
  const result = await trackingDatabase().query(
    `INSERT INTO tracking_events (shipment_code, status, location, note)
     SELECT code, $2, $3, $4 FROM tracking_shipments WHERE code = $1`,
    [code, status, location, note],
  );
  return result.rowCount === 1;
}

export async function findShipment(code: string) {
  const result = await trackingDatabase().query<Shipment & { events: Array<Omit<TrackingEvent, "created_at"> & { created_at: string }> }>(
    `SELECT s.code, s.origin_city, s.destination_city, to_char(s.estimated_delivery, 'YYYY-MM-DD') AS estimated_delivery,
       COALESCE((SELECT json_agg(row_to_json(event) ORDER BY event.id DESC)
         FROM (SELECT id, status, location, note, created_at FROM tracking_events
           WHERE shipment_code = s.code ORDER BY id DESC LIMIT 100) event), '[]') AS events
     FROM tracking_shipments s WHERE s.code = $1`,
    [code],
  );
  return result.rows[0] ?? null;
}

export async function recentShipments() {
  const result = await trackingDatabase().query<Shipment & { status: TrackingStatus }>(
    `SELECT s.code, s.origin_city, s.destination_city, to_char(s.estimated_delivery, 'YYYY-MM-DD') AS estimated_delivery,
       (SELECT e.status FROM tracking_events e WHERE e.shipment_code = s.code ORDER BY e.id DESC LIMIT 1) AS status
     FROM tracking_shipments s ORDER BY s.created_at DESC LIMIT 50`,
  );
  return result.rows;
}
