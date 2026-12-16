import Link from "next/link";
import { InteriorHero } from "@/components/interior";
import { normalizeCode, recentShipments, trackingConfigured, trackingStatuses } from "@/lib/tracking";
import { staffSignedIn } from "@/lib/tracking-auth";
import { create, login, logout, update } from "./actions";

export const metadata = { title: "Staff Shipment Dashboard", robots: { index: false, follow: false } };

const errors: Record<string, string> = {
  login: "That username or password could not be verified.",
  invalid: "Check the required fields and try again.",
  save: "The change could not be saved. Try again.",
  missing: "No shipment matches that tracking number.",
};

export default async function StaffTracking({ searchParams }: { searchParams: Promise<{ error?: string; created?: string; updated?: string; shipment?: string }> }) {
  const { error, created, updated, shipment } = await searchParams;
  const signedIn = await staffSignedIn();
  const ready = trackingConfigured();
  const recent = ready && signedIn ? await recentShipments().catch(() => null) : [];
  const createdCode = signedIn && typeof created === "string" ? normalizeCode(created) : null;
  const selected = typeof shipment === "string" ? normalizeCode(shipment) : createdCode;

  return (
    <main id="main">
      <InteriorHero title="Shipment dashboard" description="Create a JB tracking number and publish shipment updates." />
      <div className="shell tracking-content">
        {!ready ? <p>Staff tracking setup is required before signing in.</p> : !signedIn ? (
          <form className="tracking-panel tracking-form" action={login}>
            <h2>Staff sign-in</h2>
            {error === "login" && <p role="alert">{errors.login}</p>}
            <label>Username<input name="username" required autoComplete="username" maxLength={64} /></label>
            <label>Password<input name="password" type="password" required autoComplete="current-password" maxLength={256} /></label>
            <button className="button primary" type="submit">Sign in</button>
          </form>
        ) : (
          <>
            <form action={logout}><button className="button secondary" type="submit">Sign out</button></form>
            {typeof error === "string" && Object.hasOwn(errors, error) && <p role="alert">{errors[error]}</p>}
            {createdCode && <p role="status">Shipment created. Share <Link className="text-link" href={`/track?code=${createdCode}`}>{createdCode}</Link> with the customer.</p>}
            {updated === "1" && <p role="status">Shipment update published.</p>}
            <div className="staff-tracking-grid">
              <form className="tracking-panel tracking-form" action={create}>
                <h2>Create shipment</h2>
                <label>Origin city and country<input name="origin" required maxLength={100} /></label>
                <label>Destination city and country<input name="destination" required maxLength={100} /></label>
                <label>Estimated delivery (optional)<input name="eta" type="date" /></label>
                <button className="button primary" type="submit">Create tracking number</button>
              </form>
              <form className="tracking-panel tracking-form" action={update}>
                <h2>Post an update</h2>
                <label>JB tracking number<input key={selected ?? ""} name="code" defaultValue={selected ?? ""} required maxLength={27} /></label>
                <label>Status<select name="status" defaultValue="In transit">{trackingStatuses.map((status) => <option key={status}>{status}</option>)}</select></label>
                <label>Location (optional)<input name="location" placeholder="City and country only" maxLength={100} /></label>
                <label>Public note (optional)<textarea name="note" rows={3} maxLength={320} /></label>
                <button className="button primary" type="submit">Publish update</button>
              </form>
            </div>
            <section className="tracking-panel">
              <h2>Recent shipments</h2>
              {recent === null ? <p>Shipment records are temporarily unavailable.</p> : !recent.length ? <p>No shipments have been created.</p> : (
                <ul className="tracking-timeline">
                  {recent.map((item) => <li key={item.code}>
                    <Link className="text-link" href={`/staff/tracking?shipment=${item.code}`}>{item.code}</Link>
                    <span>{item.origin_city} → {item.destination_city} · {item.status}</span>
                  </li>)}
                </ul>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
