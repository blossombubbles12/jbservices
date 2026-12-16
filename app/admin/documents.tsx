import { trackingDatabase } from "@/lib/tracking";
import { businessAddress, businessContact } from "@/lib/business-contact";
import { totals, type Values, type Consignment } from "@/lib/consignment";
import { emailSettings } from "@/lib/shipment-mail";
import { Billing, PrintButton } from "./billing";
import { retryMail } from "./actions";
import { Save } from "./controls";
import { FileText, Mail } from "lucide-react";
function address(d: Values, prefix: string, city: string) {
  return [
    d[prefix + "Company"],
    d[prefix + "Name"],
    d[prefix + "Address"],
    [city, d[prefix + "Region"], d[prefix + "Postal"]]
      .filter(Boolean)
      .join(" "),
    d[prefix + "Country"],
  ]
    .filter(Boolean)
    .join("\n");
}
export async function Tools({
  code,
  record,
  origin,
  destination,
  write,
}: {
  code: string;
  record: Consignment;
  origin: string;
  destination: string;
  write: boolean;
}) {
  const db = trackingDatabase();
  const issued = (
    await db.query("SELECT id FROM shipment_invoices WHERE code=$1", [code])
  ).rowCount;
  const emails = (
    await db.query(
      "SELECT *, attempted_at < now()-interval '2 minutes' stale FROM shipment_mail WHERE code=$1 ORDER BY id DESC LIMIT 20",
      [code],
    )
  ).rows;
  const d = record.details;
  const configured = !!emailSettings(),
    demo = process.env.JB_DEMO === "1";
  return (
    <>
      <section className="panel stack">
        <div className="row">
          <h2>
            <FileText /> Documents
          </h2>
          <a href={"?code=" + code + "&document=packing"}>Packing slip</a>
          {issued ? (
            <a href={"?code=" + code + "&document=invoice"}>View invoice</a>
          ) : null}
        </div>
        {!issued && write && (
          <Billing
            code={code}
            billTo={
              d.payment === "Third party"
                ? ""
                : d.payment === "Collect"
                  ? address(d, "receiver", destination)
                  : address(d, "sender", origin)
            }
          />
        )}
      </section>
      <section className="panel stack">
        <h2>
          <Mail /> Client notifications
        </h2>
        <p>
          {d.notifyEmail
            ? "Booking, shipment edits and tracking updates · " + d.notifyEmail
            : "Email off. Add a notification email in shipment details to enable updates."}
        </p>
        {demo ? (
          <p>Local demo · No emails leave this device.</p>
        ) : (
          !configured && (
            <p>
              Resend setup incomplete. Messages stay pending until staff send
              them.
            </p>
          )
        )}
        {emails.length > 0 && (
          <details>
            <summary>Recent emails · {emails[0].state}</summary>
            {emails.map((m) => (
              <div className="event" key={m.id}>
                <div className="row">
                  <b>{m.subject}</b>
                  <span>{m.state}</span>
                </div>
                <p>
                  {m.recipient} ·{" "}
                  {m.created_at.toISOString().slice(0, 16).replace("T", " ")}{" "}
                  UTC
                </p>
                <div style={{ whiteSpace: "pre-line" }}>{m.message}</div>
                {write &&
                  configured &&
                  !demo &&
                  m.recipient === d.notifyEmail &&
                  (["Pending", "Failed"].includes(m.state) ||
                    (m.state === "Sending" && m.stale)) && (
                    <form action={retryMail}>
                      <input type="hidden" name="code" value={code} />
                      <input type="hidden" name="id" value={m.id} />
                      <Save>
                        {m.state === "Pending" ? "Send email" : "Retry"}
                      </Save>
                    </form>
                  )}
              </div>
            ))}
          </details>
        )}
      </section>
    </>
  );
}
export async function DocumentView({
  code,
  invoice,
}: {
  code: string;
  invoice: boolean;
}) {
  const db = trackingDatabase();
  const row = (
    await db.query(
      invoice
        ? "SELECT * FROM shipment_invoices WHERE code=$1"
        : "SELECT * FROM tracking_shipments WHERE code=$1",
      [code],
    )
  ).rows[0];
  const r = invoice ? row?.snapshot : row;
  const record: Consignment = r?.consignment;
  const back = <a href={"?code=" + code}>Back to shipment</a>;
  if (!record)
    return (
      <main className="ops panel">
        {back}
        <p>Document unavailable.</p>
      </main>
    );
  const d = record.details;
  const { pieces, kg } = totals(record.packages);
  const c = row.charges;
  const money = (amount: number) =>
    c.currency +
    " " +
    (amount / 100).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  return (
    <main id="main" className="ops paper">
      <div className="row toolbar">
        {back}
        <PrintButton />
      </div>
      <article>
        <div className="row letterhead">
          <div>
            <img src="/icon.svg" width="50" height="50" alt="JB" />
            <h2>JB Trucking Services</h2>
            <p>
              {businessAddress}, US
              <br />
              {businessContact.infoEmail} · {businessContact.main.display}
            </p>
          </div>
          <div>
            <h1>{invoice ? "Freight invoice" : "Packing slip"}</h1>
            <b>
              {invoice
                ? "INV-" + String(row.id).padStart(6, "0")
                : "PS-" + code.slice(3, 15)}
            </b>
            <p>
              {invoice ? "Issued" : "Booked"}{" "}
              {new Date(invoice ? row.issued_at : r.created_at)
                .toISOString()
                .slice(0, 10)}
            </p>
            {invoice && <b>Due {c.due}</b>}
          </div>
        </div>
        <div className="row route">
          <b>
            {r.origin_city} → {r.destination_city}
          </b>
          <span>{code}</span>
        </div>
        <div className="addresses">
          {invoice ? (
            <div>
              <h3>Bill to</h3>
              {c.billTo}
            </div>
          ) : (
            <>
              <div>
                <h3>Shipper</h3>
                {address(d, "sender", r.origin_city)}
              </div>
              <div>
                <h3>Consignee</h3>
                {address(d, "receiver", r.destination_city)}
              </div>
            </>
          )}
          <div>
            <h3>Shipment</h3>
            {[
              d.mode + " · " + d.service,
              d.reference && "Ref. " + d.reference,
              d.waybill && "Waybill " + d.waybill,
              d.container && "Container " + d.container,
            ]
              .filter(Boolean)
              .join("\n")}
          </div>
        </div>
        {invoice ? (
          <>
            <table>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {["Freight", "Handling", "Tax"].map(
                  (name, i) =>
                    c.amounts[i] > 0 && (
                      <tr key={name}>
                        <td>{name}</td>
                        <td>{money(c.amounts[i])}</td>
                      </tr>
                    ),
                )}
              </tbody>
            </table>
            <h2 className="sum">
              Total due ·{" "}
              {money(c.amounts.reduce((a: number, b: number) => a + b, 0))}
            </h2>
            {c.terms && (
              <div>
                <h3>Payment instructions</h3>
                {c.terms}
              </div>
            )}
          </>
        ) : (
          <>
            <table>
              <thead>
                <tr>
                  <th>Packaging & contents</th>
                  <th>Qty</th>
                  <th>Unit kg</th>
                  <th>Gross kg</th>
                </tr>
              </thead>
              <tbody>
                {record.packages.map((item, i) => (
                  <tr key={i}>
                    <td>
                      <b>{item.packaging}</b> · {item.description}
                      <p>
                        {[
                          item.length &&
                            [item.length, item.width, item.height].join(" × ") +
                              " cm",
                          item.madeIn,
                          item.hs && "HS " + item.hs,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </td>
                    <td>{item.quantity}</td>
                    <td>{item.weight}</td>
                    <td>{totals([item]).kg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h2 className="sum">
              {pieces} pieces · {kg} kg gross
            </h2>
            <div className="row receipt">
              Received by _____________________ <span>Date ______________</span>
            </div>
          </>
        )}
      </article>
    </main>
  );
}
