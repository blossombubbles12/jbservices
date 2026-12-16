import { trackingDatabase } from "./tracking";
import { emailBody, securityTemplate, type Notice } from "./mail-template";

export function emailSettings() {
  const from = process.env.RESEND_FROM?.trim(),
    key = process.env.RESEND_API_KEY?.trim();
  try {
    const site = new URL(process.env.SITE_URL || "");
    if (
      from &&
      key &&
      site.protocol === "https:" &&
      !site.username &&
      !site.password
    )
      return { from, key, origin: site.origin };
  } catch {}
  return null;
}

export async function sendSecurityEmail(
  to: string,
  kind: Notice,
  token?: string,
) {
  const config = emailSettings();
  if (!config || process.env.JB_DEMO === "1") return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + config.key,
      },
      body: JSON.stringify({
        ...securityTemplate(kind, config.origin, token),
        from: config.from,
        to: [to],
      }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
export async function dispatchMail(
  code: string,
  { id, tx }: { id?: string; tx?: string },
) {
  const db = trackingDatabase();
  const demo = process.env.JB_DEMO === "1";
  const config = emailSettings();
  if (!config && !demo) return;
  const result = await db.query(
    `UPDATE shipment_mail SET state='Sending',attempted_at=now()
 WHERE id=(SELECT m.id FROM shipment_mail m JOIN tracking_shipments s ON s.code=m.code
 WHERE m.code=$1 AND m.recipient=s.consignment#>>'{details,notifyEmail}'
 AND (($2::bigint IS NULL AND source_tx=$3 AND state='Pending') OR (m.id=$2 AND (state IN ('Pending','Failed') OR (state='Sending' AND attempted_at<now()-interval '2 minutes'))))
 ORDER BY m.id DESC LIMIT 1 FOR UPDATE OF m SKIP LOCKED) RETURNING *`,
    [code, id || null, tx || null],
  );
  const mail = result.rows[0];
  if (!mail) return;
  let providerId: string | null = null;
  const body = emailBody(
    code,
    mail.subject,
    mail.message,
    config?.origin || "https://example.invalid",
  );
  if (!demo && config) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + config.key,
          "Idempotency-Key": "jb-" + code + "-" + mail.id,
        },
        body: JSON.stringify({
          ...body,
          from: config.from,
          to: [mail.recipient],
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) providerId = (await res.json()).id || null;
    } catch {}
  }
  await db.query(
    "UPDATE shipment_mail SET state=$2,provider_id=$3 WHERE id=$1",
    [
      mail.id,
      demo ? "Demo only" : providerId ? "Accepted" : "Failed",
      providerId,
    ],
  );
}
