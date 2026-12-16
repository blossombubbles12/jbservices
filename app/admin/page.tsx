import { Profile, Settings, NoticeBar, Recovery } from "./account";
import { UserRound, Settings2 } from "lucide-react";
import { Tools, DocumentView } from "./documents";
import { Booking } from "./booking";
import { Manifest } from "./manifest";
import {
  LayoutDashboard,
  Package,
  Truck,
  CheckCircle2,
  TriangleAlert,
  Users,
  LogOut,
  ArrowUpRight,
  Plus,
  Search,
  ArrowRight,
  ChevronRight,
  History,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { currentStaff } from "@/lib/tracking-auth";
import {
  trackingDatabase,
  trackingConfigured,
  trackingStatuses,
  normalizeCode,
} from "@/lib/tracking";
import { login, logout, update, team } from "./actions";
import { Save, CopyLink, Sidebar } from "./controls";
import "./admin.css";
export const metadata = {
  title: "Operations",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";
type Params = Record<string, string>;
const brand = (
  <div className="brand">
    <img src="/icon.svg" width="44" height="44" alt="JB" />{" "}
    <div>
      JB Trucking<small>Services</small>
    </div>
  </div>
);
const date = (d: Date | string, clock = false) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
    ...(clock ? { hour: "numeric", minute: "2-digit" } : {}),
  });
const colors = ["#3869da", "#15969b", "#128259", "#cc482c"];
const labels = ["Total shipments", "In progress", "Delivered", "Exceptions"];
function group(s: string) {
  return s === "Delivered" ? 2 : s === "Exception" ? 3 : s === "Booked" ? 0 : 1;
}
function Badge({ s }: { s: string }) {
  return (
    <span className="badge" style={{ color: colors[group(s)] }}>
      {s}
    </span>
  );
}
export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const p = Object.fromEntries(
    Object.entries(await searchParams).filter(([, v]) => typeof v === "string"),
  );
  const user = await currentStaff();
  const demo = process.env.JB_DEMO === "1";
  if (["reset", "verify", "forgot"].includes(p.account))
    return <Recovery mode={p.account} notice={p.notice} brand={brand} />;
  if (!user)
    return (
      <main id="main" className="ops signin">
        <form className="panel stack" action={login}>
          {brand}
          <h1>Staff sign in</h1>
          <NoticeBar notice={p.notice} />
          <p>
            {demo
              ? "Local demo · Sample shipments"
              : "Access your operations workspace."}
          </p>
          <label>
            Username
            <input name="username" autoComplete="username" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          {!trackingConfigured() ? (
            <p role="alert">
              Connect PostgreSQL to enable sign-in. For local sample data, run
              npm run demo.
            </p>
          ) : (
            <Save>
              Sign in <ArrowRight />
            </Save>
          )}
          <a href="?account=forgot">Forgot password?</a>
          {p.error && (
            <p role="alert">
              Sign-in failed. Check your details or try again later.
            </p>
          )}
        </form>
      </main>
    );
  const owner = user.role === "owner",
    write = ["owner", "admin", "dispatcher"].includes(user.role);
  const nav = [
    ["overview", "Overview", LayoutDashboard],
    ["shipments", "Shipments", Package],
    ["activity", "Tracking history", History],
    ...(owner ? [["team", "Team & access", Users] as const] : []),
    ["profile", "My profile", UserRound],
    ["settings", "Settings", Settings2],
  ] as const;
  const code = normalizeCode(p.code || "");
  if (code && (p.document === "packing" || p.document === "invoice"))
    return <DocumentView code={code} invoice={p.document === "invoice"} />;
  const view = code
    ? "shipments"
    : nav.find(([k]) => k === (p.view || user.home_view))?.[0] || "overview";
  const title = code
    ? p.edit && write
      ? "Edit shipment"
      : "Shipment details"
    : p.new && write
      ? "New shipment"
      : nav.find(([k]) => k === view)?.[1];
  return (
    <main id="main" className="ops">
      <Sidebar>
        {brand}
        <small>Workspace</small>
        {nav.map(([k, name, Icon]) => (
          <a
            key={k}
            aria-current={view === k ? "page" : undefined}
            href={"/admin?view=" + k}
          >
            <Icon />
            {name}
          </a>
        ))}
        <div className="bottom">
          <a href="/track" target="_blank">
            Customer tracking <ArrowUpRight />
          </a>
          <div className="who">
            <b>
              {(user.display_name || user.username).slice(0, 2).toUpperCase()}
            </b>
            <div>
              {user.display_name || user.username}
              <p>{user.role}</p>
            </div>
            <form action={logout}>
              <button aria-label="Sign out" title="Sign out">
                <LogOut />
              </button>
            </form>
          </div>
        </div>
      </Sidebar>
      <div className="workspace">
        <div className="bar">
          <form>
            <input type="hidden" name="view" value="shipments" />
            <Search />
            <input
              type="search"
              name="q"
              defaultValue={p.q}
              aria-label="Search shipments"
              placeholder="Search shipments"
            />
          </form>
          {demo && <strong>Demo data</strong>}
          <span>
            <CalendarDays />
            {date(new Date())} UTC
          </span>
        </div>
        <div className="content">
          <div className="row">
            <h1>{title}</h1>
            {write &&
              !p.new &&
              !code &&
              ["overview", "activity", "shipments"].includes(view) && (
                <a className="primaryBtn" href="/admin?view=shipments&new=1">
                  <Plus />
                  New shipment
                </a>
              )}
          </div>
          {p.error && (
            <p role="alert">
              {p.error === "account"
                ? "Check the username, password and role. Usernames must be unique."
                : "Could not save. Check the details and try again."}
            </p>
          )}
          <NoticeBar notice={p.notice} />
          {p.saved && <p role="status">Changes saved</p>}
          {code ? (
            <Details code={code} write={write} edit={!!p.edit} />
          ) : p.new && write ? (
            <Booking />
          ) : view === "profile" ? (
            <Profile user={user} />
          ) : view === "settings" ? (
            <Settings user={user} />
          ) : view === "team" && owner ? (
            <Team />
          ) : view === "activity" ? (
            <Activity />
          ) : (
            <>
              {view === "overview" && <Metrics />}
              <Shipments
                size={user.page_size}
                p={p}
                overview={view === "overview"}
              />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
const base = ` FROM tracking_shipments s LEFT JOIN LATERAL (SELECT status FROM tracking_events WHERE shipment_code=s.code ORDER BY id DESC LIMIT 1)e ON true`;
async function Metrics() {
  const db = trackingDatabase();
  const counts = [0, 0, 0, 0];
  let booked = 0;
  for (const r of (
    await db.query("SELECT status,count(*)::int n" + base + " GROUP BY status")
  ).rows) {
    counts[0] += r.n;
    if (group(r.status)) counts[group(r.status)] += r.n;
    else booked = r.n;
  }
  const days = (
    await db.query(
      `SELECT d::date::text AS "day",count(code)::int n FROM generate_series((now() at time zone 'UTC')::date-13,(now() at time zone 'UTC')::date,interval '1 day')d LEFT JOIN tracking_shipments ON (created_at at time zone 'UTC')::date=d::date GROUP BY d ORDER BY d`,
    )
  ).rows;
  const max = Math.max(1, ...days.map((d) => d.n));
  const parts = [booked, ...counts.slice(1)];
  let end = 0;
  const stops = parts.map(
    (n, i) =>
      colors[i] +
      " " +
      end +
      "% " +
      (end += (100 * n) / (counts[0] || 1)) +
      "%",
  );
  return (
    <>
      <div className="metrics">
        {[Package, Truck, CheckCircle2, TriangleAlert].map((Icon, i) => (
          <a
            key={i}
            className="panel"
            href={
              "/admin?view=shipments&status=" +
              ["", "active", "Delivered", "Exception"][i]
            }
          >
            <i style={{ color: colors[i] }}>
              <Icon />
            </i>
            <div>
              {labels[i]}
              <b>{counts[i]}</b>
            </div>
          </a>
        ))}
      </div>
      <div className="charts">
        <div className="panel">
          <div className="row">
            <h2>Shipment bookings</h2>
            <p>Last 14 days</p>
          </div>
          <div className="bars">
            {days.map((d, i) => (
              <div key={d.day} title={date(d.day) + ": " + d.n}>
                <b>{d.n}</b>
                <i style={{ height: (d.n / max) * 74 + "%" }} />
                <span>{i % 2 ? "" : date(d.day).split(",")[0]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <h2>Shipment status</h2>
          <div className="split">
            <div
              className="ring"
              style={{
                background: counts[0]
                  ? "conic-gradient(" + stops.join(",") + ")"
                  : "#edf1f8",
              }}
            >
              <div>
                {counts[0]}
                <p>Total</p>
              </div>
            </div>
            <div>
              {parts.map((n, i) => (
                <div className="row" key={i}>
                  <i style={{ background: colors[i] }} />
                  {i ? labels[i] : "Booked"}
                  <b>{n}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Pages({ p, more }: { p: Params; more: boolean }) {
  const page = pageNum(p);
  const url = (n: number) =>
    "?" + new URLSearchParams({ ...p, page: String(n) });
  return page > 1 || more ? (
    <div className="row paging">
      {page > 1 && <a href={url(page - 1)}>Previous</a>}Page {page}
      {more && <a href={url(page + 1)}>Next</a>}
    </div>
  ) : null;
}
const pageNum = (p: Params) =>
  Math.max(1, Math.min(100000, parseInt(p.page) || 1));
async function Shipments({
  p,
  overview,
  size,
}: {
  p: Params;
  overview: boolean;
  size: number;
}) {
  const limit = overview ? 6 : size;
  const rows = (
    await trackingDatabase().query(
      `SELECT s.*,estimated_delivery::text eta,status ` +
        base +
        ` WHERE strpos(lower(concat_ws(' ',code,customer,origin_city,destination_city,consignment#>>'{details,senderName}',consignment#>>'{details,receiverName}',consignment#>>'{details,reference}',consignment#>>'{details,waybill}',consignment#>>'{details,senderCompany}',consignment#>>'{details,receiverCompany}')),lower($1))>0 AND ($2='' OR status=$2 OR ($2='active' AND status NOT IN ('Booked','Delivered','Exception'))) ORDER BY s.created_at DESC,code LIMIT $3 OFFSET $4`,
      [
        overview ? "" : p.q || "",
        overview ? "" : p.status || "",
        limit + 1,
        overview ? 0 : (pageNum(p) - 1) * limit,
      ],
    )
  ).rows;
  return (
    <div className="panel list">
      {overview ? (
        <div className="row">
          <h2>Recent shipments</h2>
          <a href="?view=shipments">
            View all <ArrowRight />
          </a>
        </div>
      ) : (
        <form className="row filters">
          <input type="hidden" name="view" value="shipments" />
          <input
            name="q"
            placeholder="Search shipments"
            aria-label="Filter shipments"
            defaultValue={p.q}
          />
          <select name="status" aria-label="Status" defaultValue={p.status}>
            <option value="">All statuses</option>
            <option value="active">In progress</option>
            {trackingStatuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button>Apply</button>
          <a href="?view=shipments">Reset</a>
        </form>
      )}
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {[
                "Tracking ID",
                "Customer",
                "Route",
                "Status",
                "Est. delivery",
                "",
              ].map((t) => (
                <th key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, limit).map((r) => (
              <tr key={r.code}>
                <td>
                  <a title={r.code} href={"?code=" + r.code}>
                    {r.code.slice(0, 11)}…
                  </a>
                </td>
                <td>
                  {r.customer || r.consignment?.details.senderName || "—"}
                  {r.consignment && (
                    <p>
                      {r.consignment.details.type} ·{" "}
                      {r.consignment.details.mode}
                    </p>
                  )}
                </td>
                <td>
                  {r.origin_city} <ArrowRight /> {r.destination_city}
                </td>
                <td>
                  <Badge s={r.status} />
                </td>
                <td>{r.eta ? date(r.eta) : "Pending"}</td>
                <td>
                  <ChevronRight />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && (
        <p className="empty">
          {overview
            ? "No bookings yet. New shipments will appear here."
            : "No shipments found. Check your search and filters."}
        </p>
      )}
      {!overview && <Pages p={p} more={rows.length > limit} />}
    </div>
  );
}

async function Details({
  code,
  write,
  edit,
}: {
  code: string;
  write: boolean;
  edit: boolean;
}) {
  const r = (
    await trackingDatabase().query(
      "SELECT *,estimated_delivery::text eta FROM tracking_shipments WHERE code=$1",
      [code],
    )
  ).rows[0];
  if (!r) return <p>Shipment not found.</p>;
  const base = {
    origin: r.origin_city,
    destination: r.destination_city,
    customer: r.customer,
    eta: r.eta || "",
  };
  if (edit && write)
    return <Booking code={code} initial={base} record={r.consignment} />;
  return (
    <>
      <div className="panel stack">
        <div className="row">
          <h2>
            {r.origin_city} → {r.destination_city}
          </h2>
          {write && <a href={"?edit=1&code=" + code}>Edit details</a>}
        </div>
        <p>
          {r.customer || "No customer name"} · Estimated delivery{" "}
          {r.eta ? date(r.eta) : "pending"}
        </p>
        <div className="row">
          <code>{code}</code>
          <CopyLink code={code} />
          <a target="_blank" href={"/track?code=" + code}>
            Open tracking <ArrowUpRight />
          </a>
        </div>
      </div>
      {r.consignment && (
        <Tools
          code={code}
          record={r.consignment}
          origin={r.origin_city}
          destination={r.destination_city}
          write={write}
        />
      )}
      <Manifest record={r.consignment} base={base} />
      <div className="charts">
        <Activity code={code} />
        {write && (
          <form className="panel stack" action={update}>
            <h2>Post tracking update</h2>
            <input type="hidden" name="code" value={code} />
            <label>
              Status
              <select required name="status" defaultValue="">
                <option value="" disabled>
                  Select milestone
                </option>
                {trackingStatuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Current location
              <input required name="location" maxLength={100} />
            </label>
            <label>
              Customer note
              <textarea name="note" maxLength={320} />
            </label>
            <p>Anyone with the tracking link can see this update.</p>
            <Save>Publish update</Save>
          </form>
        )}
      </div>
    </>
  );
}
async function Activity({ code }: { code?: string }) {
  const events = (
    await trackingDatabase().query(
      "SELECT * FROM tracking_events " +
        (code ? "WHERE shipment_code=$1" : "") +
        " ORDER BY id DESC LIMIT 100",
      code ? [code] : [],
    )
  ).rows;
  return (
    <div className="panel">
      <h2>Latest updates</h2>
      {!events.length && <p>No tracking updates yet.</p>}
      {events.map((e) => (
        <div key={e.id} className="event">
          <div className="row">
            <Badge s={e.status} />
            {!code && (
              <a href={"?code=" + e.shipment_code}>
                {e.shipment_code.slice(0, 11)}…
              </a>
            )}
          </div>
          {e.location && (
            <div>
              <MapPin /> {e.location}
            </div>
          )}
          {e.note}
          <p>
            {date(e.created_at, true)} UTC · {e.author || "Staff"}
          </p>
        </div>
      ))}
    </div>
  );
}
function Role({ role = "viewer" }) {
  return (
    <select aria-label="Staff role" defaultValue={role} name="role">
      <option value="viewer">Viewer</option>
      <option value="dispatcher">Dispatcher</option>
      <option value="admin">Admin</option>
    </select>
  );
}
async function Team() {
  const users = (
    await trackingDatabase().query(
      "SELECT username,role,enabled FROM tracking_staff_users ORDER BY username",
    )
  ).rows;
  return (
    <>
      <form className="panel stack" action={team}>
        <h2>Add staff member</h2>
        <p>
          Viewers can read shipments. Dispatchers and admins can also edit
          shipments and publish tracking updates. Only owners manage access.
        </p>
        <div className="row filters">
          <input
            name="username"
            required
            placeholder="Username"
            aria-label="Username"
            pattern="[A-Za-z0-9._\-]{1,64}"
            autoComplete="off"
          />
          <input
            name="password"
            type="password"
            required
            minLength={12}
            maxLength={256}
            autoComplete="new-password"
            placeholder="Password (12+ characters)"
            aria-label="Password"
          />
          <Role />
          <Save>Add member</Save>
        </div>
      </form>
      <div className="panel">
        <h2>Staff accounts</h2>
        <p>
          Saving changes signs the member out. Uncheck Enabled to suspend
          access.
        </p>
        {users.map((u) => (
          <form className="row event filters" key={u.username} action={team}>
            <b>{u.username}</b>
            {u.role === "owner" ? (
              "Owner"
            ) : (
              <>
                <input type="hidden" name="existing" value="1" />
                <input type="hidden" name="username" value={u.username} />
                <Role role={u.role} />
                <label>
                  <input
                    type="checkbox"
                    name="enabled"
                    defaultChecked={u.enabled}
                  />{" "}
                  Enabled
                </label>
                <Save>Save</Save>
              </>
            )}
          </form>
        ))}
      </div>
    </>
  );
}
