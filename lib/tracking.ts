import type { Consignment } from "./consignment";
import { randomBytes } from "node:crypto";
import { Pool } from "pg";

export const trackingStatuses = [
  "Booked",
  "Picked up",
  "In transit",
  "At destination",
  "Out for delivery",
  "Delivered",
  "Exception",
] as const;
export type TrackingStatus = (typeof trackingStatuses)[number];

type Shipment = {
  summary: {
    type: string;
    mode: string;
    service: string;
    senderCountry: string;
    receiverCountry: string;
    pieces: number;
    kg: number;
  } | null;
  code: string;
  origin_city: string;
  destination_city: string;
  estimated_delivery: string | null;
};
type TrackingEvent = {
  status: TrackingStatus;
  location: string | null;
  note: string | null;
  created_at: Date;
};

let pool: Pool | undefined;

export function trackingConfigured() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function trackingDatabase() {
  if (!trackingConfigured())
    throw new Error("Shipment database is not configured.");
  return (pool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 3,
    connectionTimeoutMillis: 5000,
  }));
}

export function normalizeCode(value: string) {
  const code = value.trim().toUpperCase();
  return /^JB-[A-F0-9]{24}$/.test(code) ? code : null;
}

export async function createShipment(
  origin: string,
  destination: string,
  eta: string | null,
  customer: string,
  author: string,
  consignment: Consignment,
) {
  const code = `JB-${randomBytes(12).toString("hex").toUpperCase()}`;
  const result = await trackingDatabase().query(
    `WITH shipment AS (
       INSERT INTO tracking_shipments (code, origin_city, destination_city, estimated_delivery,customer,consignment)
       VALUES ($1, $2, $3, $4,$5,$7) RETURNING code
     )
     INSERT INTO tracking_events (shipment_code, status, location,author)
     SELECT code, 'Booked', $2,$6 FROM shipment RETURNING shipment_code AS code,txid_current()::text AS tx`,
    [code, origin, destination, eta, customer, author, consignment],
  );
  return result.rows[0];
}

export async function addTrackingEvent(
  code: string,
  status: TrackingStatus,
  location: string | null,
  note: string | null,
  author: string,
) {
  const result = await trackingDatabase().query(
    `INSERT INTO tracking_events (shipment_code, status, location, note,author)
     SELECT code, $2, $3, $4,$5 FROM tracking_shipments WHERE code = $1 RETURNING txid_current()::text AS tx`,
    [code, status, location, note, author],
  );
  return result.rows[0]?.tx || false;
}

export async function findShipment(code: string) {
  const result = await trackingDatabase().query<
    Shipment & {
      events: Array<Omit<TrackingEvent, "created_at"> & { created_at: string }>;
    }
  >(
    `SELECT s.code, s.origin_city, s.destination_city, to_char(s.estimated_delivery, 'YYYY-MM-DD') AS estimated_delivery,
CASE WHEN s.consignment IS NOT NULL THEN
 (SELECT jsonb_build_object('type',s.consignment#>>'{details,type}','mode',s.consignment#>>'{details,mode}','service',s.consignment#>>'{details,service}','senderCountry',s.consignment#>>'{details,senderCountry}','receiverCountry',s.consignment#>>'{details,receiverCountry}','pieces',sum((item->>'quantity')::int),'kg',sum((item->>'quantity')::numeric*(item->>'weight')::numeric))
 FROM jsonb_array_elements(s.consignment->'packages') item) END AS summary,
       COALESCE((SELECT json_agg(row_to_json(event) ORDER BY event.id DESC)
         FROM (SELECT id, status, location, note, created_at FROM tracking_events
           WHERE shipment_code = s.code ORDER BY id DESC LIMIT 100) event), '[]') AS events
     FROM tracking_shipments s WHERE s.code = $1`,
    [code],
  );
  return result.rows[0] ?? null;
}
