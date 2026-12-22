import Link from "next/link";
import {
  AlertCircle, ArrowRight, CalendarDays, Check, ChevronDown, CircleHelp,
  ClipboardList, Clock3, Headset, Mail, MapPin, Package, Phone, Search, Truck,
} from "lucide-react";
import { InteriorHero } from "@/components/interior";
import { businessContact } from "@/lib/business-contact";
import { pageMetadata } from "@/lib/metadata";
import { findShipment, normalizeCode, trackingConfigured, type TrackingStatus } from "@/lib/tracking";
import "./tracking.css";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  return pageMetadata(
    "Track a Shipment",
    "Look up worldwide shipment updates using your JB tracking number.",
    "/track",
    { draft: Boolean(code) },
  );
}

const stages = ["Booked", "Picked up", "In transit", "At destination", "Out for delivery", "Delivered"] as const;

const statusDescriptions: Record<TrackingStatus, string> = {
  Booked: "Your shipment has been booked.",
  "Picked up": "Your shipment has been collected.",
  "In transit": "Your shipment is on its way.",
  "At destination": "Your shipment has reached its destination area.",
  "Out for delivery": "Your shipment is on its final delivery leg.",
  Delivered: "Your shipment has been delivered.",
  Exception: "An issue has been reported. Check the latest update below or contact our team for assistance.",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    timeZone: "UTC", month: "long", day: "numeric", year: "numeric",
  });
}

function formatUpdate(value: string) {
  return new Date(value).toLocaleString("en-US", {
    timeZone: "UTC", dateStyle: "medium", timeStyle: "short",
  }) + " UTC";
}

type ShipmentResult = NonNullable<Awaited<ReturnType<typeof findShipment>>>;

function ShipmentDetails({ result }: { result: ShipmentResult }) {
  const latest = result.events[0];
  const status = latest?.status;
  const milestone = result.events.find((event) => event.status !== "Exception")?.status;
  const currentIndex = stages.findIndex((stage) => stage === milestone);
  const isException = status === "Exception";
  const StatusIcon = isException ? AlertCircle : status === "Delivered" ? Check : status === "Booked" ? ClipboardList : Truck;
  const summary = result.summary;
  const details = summary ? [
    ["Shipment type", summary.type],
    ["Transport", summary.mode],
    ["Service", summary.service],
    ["Packages", summary.pieces],
    ["Gross weight", summary.kg != null ? summary.kg + " kg" : null],
  ].filter(([, value]) => value != null && value !== "") : [];

  return (
    <section className="track-results" aria-labelledby="shipment-status">
      <div className="track-card track-overview">
        <header className="track-overview-header">
          <div>
            <p className="track-kicker">Shipment overview</p>
            <p className="track-reference">{result.code}</p>
          </div>
          <span className={`track-status${isException ? " track-status-exception" : status === "Delivered" ? " track-status-delivered" : ""}`}>
            <StatusIcon size={18} aria-hidden="true" /> {status ?? "Awaiting update"}
          </span>
        </header>
        <div className="track-current">
          <div className="track-current-icon"><StatusIcon size={30} strokeWidth={1.7} aria-hidden="true" /></div>
          <div>
            <h2 id="shipment-status">{status ?? "Awaiting shipment update"}</h2>
            <p>{status ? statusDescriptions[status] : "No shipment activity has been recorded yet."}</p>
            {latest?.location && <p className="track-location"><MapPin size={15} aria-hidden="true" /> {latest.location}</p>}
          </div>
        </div>

        {currentIndex >= 0 && (
          <div className="track-progress">
            <h3>{isException ? "Last recorded milestone" : "Shipment progress"}</h3>
            <ol className="track-stages" aria-label="Shipment milestones">
              {stages.map((stage, index) => (
                <li key={stage} className={index < currentIndex || (index === currentIndex && status === "Delivered") ? "complete" : index === currentIndex ? "current" : "pending"} aria-current={index === currentIndex ? "step" : undefined}>
                  <span className="track-stage-dot" aria-hidden="true">{index < currentIndex || (index === currentIndex && status === "Delivered") ? <Check size={15} strokeWidth={3} /> : index === currentIndex ? <span /> : null}</span>
                  <span>{stage}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="track-route">
          <div className="track-route-place">
            <span className="track-field-label">Origin</span>
            <strong>{result.origin_city || "Not provided"}</strong>
            {summary?.senderCountry && <span>{summary.senderCountry}</span>}
          </div>
          <ArrowRight className="track-route-arrow" size={24} aria-hidden="true" />
          <div className="track-route-place">
            <span className="track-field-label">Destination</span>
            <strong>{result.destination_city || "Not provided"}</strong>
            {summary?.receiverCountry && <span>{summary.receiverCountry}</span>}
          </div>
        </div>
        <div className="track-meta">
          <div><CalendarDays size={21} aria-hidden="true" /><div><span className="track-field-label">Estimated delivery</span><strong>{result.estimated_delivery ? <time dateTime={result.estimated_delivery}>{formatDate(result.estimated_delivery)}</time> : "Not yet available"}</strong></div></div>
          <div><Clock3 size={21} aria-hidden="true" /><div><span className="track-field-label">Last confirmed update</span><strong>{latest ? <time dateTime={latest.created_at}>{formatUpdate(latest.created_at)}</time> : "No updates yet"}</strong></div></div>
        </div>
      </div>

      {details.length > 0 && (
        <section className="track-card track-detail-card" aria-labelledby="shipment-details">
          <h2 id="shipment-details"><Package size={23} aria-hidden="true" /> Shipment details</h2>
          <dl className="public-manifest track-manifest">
            {details.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>
      )}

      <section className="track-card track-detail-card" aria-labelledby="shipment-history">
        <h2 id="shipment-history"><ClipboardList size={23} aria-hidden="true" /> Shipment history</h2>
        <p className="track-muted">Latest updates first. All times are shown in UTC.</p>
        {result.events.length ? (
          <ol className="track-history">
            {result.events.map(({ status, created_at, location, note }, index) => (
              <li key={index}>
                <span className="track-history-dot" aria-hidden="true">{index === 0 && <span />}</span>
                <div className="track-event">
                  <div className="track-event-top"><strong>{status}</strong><time dateTime={created_at}>{formatUpdate(created_at)}</time></div>
                  {location && <p className="track-location"><MapPin size={15} aria-hidden="true" /> {location}</p>}
                  {note && <p className="track-event-note">{note}</p>}
                </div>
              </li>
            ))}
          </ol>
        ) : <p className="track-empty-history">Shipment activity will appear here once an update is recorded.</p>}
      </section>
    </section>
  );
}

const questions = [
  ["Where do I find my tracking number?", "Look for the JB tracking number in your shipment confirmation or tracking email. It begins with JB- followed by 24 letters and numbers."],
  ["Why isn't my tracking number working?", "Check that you entered the complete number, including JB-. If you still cannot find your shipment, contact our support team with your booking details."],
  ["How often is my shipment updated?", "Updates appear when shipment events are recorded by our team. There may be gaps while your freight is moving between locations."],
  ["What does a shipment exception mean?", "An exception means an issue affecting the shipment has been reported. Check the shipment history for details or contact our team for clarification."],
];

function TrackingHelp() {
  return (
    <aside className="track-help" aria-labelledby="tracking-help">
      <div className="track-card track-help-card">
        <h2 id="tracking-help"><CircleHelp size={23} aria-hidden="true" /> Tracking help</h2>
        <div className="track-faq">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={17} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="track-support">
        <Headset size={29} strokeWidth={1.7} aria-hidden="true" />
        <h2>Need a hand?</h2>
        <p>Our team can help you locate your shipment or clarify a tracking update.</p>
        <a href={`tel:${businessContact.main.number}`}><Phone size={17} aria-hidden="true" /> {businessContact.main.display}</a>
        <a href={`mailto:${businessContact.contactEmail}`}><Mail size={17} aria-hidden="true" /> Email customer support</a>
        <Link className="track-support-link" href="/contact">Contact us <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </aside>
  );
}

export default async function TrackingPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string | string[] }>;
}) {
  const input = (await searchParams).code;
  const entered = typeof input === "string" ? input.slice(0, 60) : "";
  const code = normalizeCode(entered);
  const configured = trackingConfigured();
  const result = code && configured ? await findShipment(code).catch(() => undefined) : null;
  const unavailable = !configured || Boolean(code && result === undefined);
  const message = entered && !code
    ? "Enter a valid JB tracking number, including the JB- prefix and all 24 characters."
    : unavailable
      ? "Tracking is temporarily unavailable. Please contact us for a shipment update."
      : entered && !result
        ? "No shipment found. Check the tracking number and try again."
        : "";

  return (
    <main id="main" className="shipment-tracking">
      <InteriorHero
        title="Track a Shipment"
        description="Enter your JB tracking number to view your shipment’s latest confirmed status, estimated delivery and journey history."
        path="/track"
        image={{ src: "/images/jb-highway.webp", alt: "" }}
      />
      <div className="track-workspace">
        <div className="shell track-layout">
          <div className="track-main">
            <form className="track-card track-lookup" action="/track">
              <div className="track-lookup-heading">
                <div className="track-search-icon"><Search size={25} strokeWidth={1.8} aria-hidden="true" /></div>
                <div><h2>Find your shipment</h2><p>Enter the tracking number provided with your booking.</p></div>
              </div>
              <label htmlFor="tracking-code">JB tracking number</label>
              <div className="track-search">
                <input id="tracking-code" name="code" defaultValue={entered} placeholder="JB-..." required maxLength={60} autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-describedby={message ? "tracking-format tracking-message" : "tracking-format"} />
                <button className="button primary" type="submit">Track shipment <ArrowRight size={19} aria-hidden="true" /></button>
              </div>
              <p id="tracking-format" className="track-input-hint">Starts with JB- followed by 24 letters and numbers.</p>
              {message && <div className="track-alert" role="status" id="tracking-message"><AlertCircle size={22} aria-hidden="true" /><div><strong>{entered && !code ? "Invalid tracking number" : unavailable ? "Tracking unavailable" : "Shipment not found"}</strong><p>{message} <Link href="/contact">Get help</Link></p></div></div>}
            </form>
            {result ? <ShipmentDetails result={result} /> : !message && (
              <div className="track-explainer">
                <h2>What you can track</h2>
                <div className="track-explainer-grid">
                  <div><Truck size={24} aria-hidden="true" /><h3>Shipment status</h3><p>See the latest confirmed milestone from pickup to delivery.</p></div>
                  <div><CalendarDays size={24} aria-hidden="true" /><h3>Estimated delivery</h3><p>View the expected delivery date when available.</p></div>
                  <div><ClipboardList size={24} aria-hidden="true" /><h3>Activity history</h3><p>Review recorded locations, timestamps and shipment notes.</p></div>
                </div>
              </div>
            )}
          </div>
          <TrackingHelp />
        </div>
      </div>
    </main>
  );
}
