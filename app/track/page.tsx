import Link from "next/link";
import { InteriorHero } from "@/components/interior";
import { pageMetadata } from "@/lib/metadata";
import { findShipment, normalizeCode, trackingConfigured } from "@/lib/tracking";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code } = await searchParams;
  return pageMetadata("Track a Shipment", "Look up worldwide shipment updates using your JB tracking number.", "/track", { draft: Boolean(code) });
}

export default async function TrackingPage({ searchParams }: { searchParams: Promise<{ code?: string | string[] }> }) {
  const input = (await searchParams).code;
  const entered = typeof input === "string" ? input.slice(0, 60) : "";
  const code = normalizeCode(entered);
  const configured = trackingConfigured();
  const result = code && configured ? await findShipment(code).catch(() => undefined) : null;
  const latest = result?.events[0];
  const unavailable = !configured || Boolean(code && result === undefined);
  const message = unavailable ? "Tracking is temporarily unavailable. Contact us for a shipment update."
    : entered && !result ? "No shipment found. Check the JB tracking number and try again." : "";

  return (
    <main id="main">
      <InteriorHero title="Track a Shipment" description="Use your JB tracking number to see the latest confirmed update on your shipment." path="/track" />
      <div className="shell tracking-content">
        <form className="tracking-panel" action="/track">
          <label htmlFor="tracking-code">JB tracking number</label>
          <div className="tracking-search">
            <input id="tracking-code" name="code" defaultValue={entered} placeholder="Enter your JB number" required maxLength={27} autoComplete="off" />
            <button className="button primary" type="submit">Track shipment</button>
          </div>
          {message && <p role="status">{message} <Link className="text-link" href="/contact">Contact JB Trucking</Link></p>}
        </form>
        {result && (
          <section className="tracking-panel" aria-labelledby="shipment-status">
            <h2 id="shipment-status">{latest?.status ?? "Booked"}</h2>
            <p className="tracking-code">{result.code}</p>
            <p>{result.origin_city} → {result.destination_city}</p>
            {result.estimated_delivery && <p>Estimated delivery <time dateTime={result.estimated_delivery}>{result.estimated_delivery}</time></p>}
            <h3>Shipment history</h3>
            <ol className="tracking-timeline">
              {result.events.map(({ status, created_at, location, note }, index) => (
                <li key={index}>
                  <time dateTime={created_at}>{new Date(created_at).toLocaleString("en-US", { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" })} UTC</time>
                  <strong>{status}{location && ` · ${location}`}</strong>
                  {note && <p>{note}</p>}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
}
