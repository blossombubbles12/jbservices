import {
  Mail,
  UserRound,
  Settings2,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import { emailSettings } from "@/lib/shipment-mail";
import { emailBody, securityTemplate, type Notice } from "@/lib/mail-template";
import {
  forgotPassword,
  requestVerification,
  savePreferences,
  saveProfile,
} from "./account-actions";
import { Save } from "./controls";
import { PasswordForm } from "./password";
const messages: Record<string, string> = {
  unavailable:
    "Unable to send verification. Check your new email address and Resend configuration.",
  incorrect: "Your current password was incorrect.",
  sent: "Verification email sent. Open the link within 15 minutes to confirm your address.",
  verified: "Email verified. You can now recover your password by email.",
  expired:
    "This link has expired, has already been used or the address is unavailable.",
  requested:
    "If this address is verified on an active account, look for an email with a reset link. It expires in 15 minutes.",
  wait: "Wait one minute before requesting another verification email.",
  changed:
    "Password updated. We sent a confirmation to your verified address. Sign in again.",
  changedOnly:
    "Password updated. No email confirmation was sent. Sign in again.",
};
export function NoticeBar({ notice }: { notice?: string }) {
  if (!notice || !Object.hasOwn(messages, notice)) return null;
  return (
    <p role="status" className="notice">
      {messages[notice]}
    </p>
  );
}
const ready = () => Boolean(emailSettings()) && process.env.JB_DEMO !== "1";
export function Recovery({
  mode,
  notice,
  brand,
}: {
  mode: string;
  notice?: string;
  brand: React.ReactNode;
}) {
  return (
    <main id="main" className="ops signin">
      <section className="panel stack">
        {brand}
        <h1>
          {mode === "verify"
            ? "Verify your email"
            : mode === "reset"
              ? "New password"
              : "Forgot password?"}
        </h1>
        <NoticeBar notice={notice} />
        {mode === "forgot" ? (
          ready() ? (
            <form className="stack" action={forgotPassword}>
              <p>Enter the verified email from your staff profile.</p>
              <label>
                Email address
                <input
                  type="email"
                  autoComplete="email"
                  name="email"
                  required
                  maxLength={254}
                />
              </label>
              <Save>Send reset link</Save>
            </form>
          ) : (
            <p>
              Email recovery is unavailable. Contact the workspace owner for
              help.
            </p>
          )
        ) : (
          notice !== "expired" && (
            <PasswordForm mode={mode === "verify" ? "verify" : "reset"} />
          )
        )}
        {mode === "reset" && <a href="?account=forgot">Request another link</a>}
        <a href="/admin">Back to sign in</a>
      </section>
    </main>
  );
}
type Staff = {
  username: string;
  display_name: string;
  phone: string;
  email: string | null;
  pending_email: string | null;
  role: string;
  home_view: string;
  page_size: number;
  password_changed: Date | null;
};
export function Profile({ user }: { user: Staff }) {
  return (
    <div className="accountGrid">
      <section className="panel stack">
        <h2>
          <UserRound /> Personal information
        </h2>
        <div className="identity">
          <b>
            {(user.display_name || user.username).slice(0, 2).toUpperCase()}
          </b>
          <div>
            {user.display_name || user.username}
            <p>
              @{user.username} · {user.role}
            </p>
          </div>
        </div>
        <form className="stack" action={saveProfile}>
          <label>
            Display name
            <input
              name="display"
              defaultValue={user.display_name}
              maxLength={80}
              autoComplete="name"
            />
          </label>
          <label>
            Phone
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={35}
              defaultValue={user.phone}
            />
          </label>
          <Save>Save profile</Save>
        </form>
      </section>
      <section className="panel stack">
        <h2>
          <ShieldCheck /> Recovery email
        </h2>
        <p>
          {user.email
            ? "Verified · " + user.email
            : "Add and verify an email to recover your password and receive security alerts."}
        </p>
        {user.pending_email && (
          <p>Awaiting confirmation · {user.pending_email}</p>
        )}
        {ready() ? (
          <form className="stack" action={requestVerification}>
            <label>
              {user.email ? "New email address" : "Email address"}
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={254}
                defaultValue={user.pending_email || ""}
              />
            </label>
            <label>
              Current password
              <input
                type="password"
                name="current"
                required
                autoComplete="current-password"
              />
            </label>
            <Save>Send verification link</Save>
          </form>
        ) : (
          <p className="notice">
            Email verification will be available after Resend is configured in
            production.
          </p>
        )}
        <a href="?view=settings">Change password →</a>
      </section>
    </div>
  );
}
function Templates() {
  const origin = "https://example.invalid";
  const previews = [
    ...[
      "Shipment Booked",
      "Shipment details updated",
      "Shipment In transit",
      "Shipment Delivered",
      "Shipment Exception",
    ].map((title) =>
      emailBody(
        "JB-SAMPLE",
        title,
        "Dallas, TX → Toronto, Canada\nEstimated delivery 2026-12-22",
        origin,
      ),
    ),
    ...(["verify", "reset", "changed", "address"] as Notice[]).map((type) =>
      securityTemplate(
        type,
        origin,
        ["verify", "reset"].includes(type) ? "preview" : undefined,
      ),
    ),
  ];
  return (
    <section className="panel stack">
      <h2>
        <Mail /> Email templates
      </h2>
      <p>
        Preview the messages sent to clients and staff. Links in these examples
        are disabled.
      </p>
      {previews.map((item) => (
        <details key={item.subject}>
          <summary>{item.subject.split(" · ")[0]}</summary>
          <iframe
            title={item.subject}
            loading="lazy"
            sandbox=""
            srcDoc={
              "<style>a{pointer-events:none}body{margin:0}</style>" + item.html
            }
          />
        </details>
      ))}
    </section>
  );
}
export function Settings({ user }: { user: Staff }) {
  return (
    <>
      <div className="accountGrid">
        <section className="panel stack">
          <h2>
            <Settings2 /> Workspace preferences
          </h2>
          <form action={savePreferences} className="stack">
            <label>
              Start page
              <select name="home" defaultValue={user.home_view}>
                <option value="overview">Overview</option>
                <option value="shipments">Shipments</option>
                <option value="activity">Tracking history</option>
              </select>
            </label>
            <label>
              Shipments per page
              <select name="size" defaultValue={user.page_size}>
                {[15, 30, 50].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <Save>Save preferences</Save>
          </form>
          <h2>Email notifications</h2>
          <p>
            {ready()
              ? "Resend configured"
              : process.env.JB_DEMO === "1"
                ? "Demo mode · Sending disabled"
                : "Resend setup incomplete"}{" "}
            ·{" "}
            {user.email
              ? "Security alerts enabled"
              : "No verified recovery email"}
          </p>
          <a href="?view=profile">Manage recovery email →</a>
        </section>
        <section className="panel stack">
          <h2>
            <KeyRound /> Password & security
          </h2>
          {user.password_changed && (
            <p>
              Last changed {user.password_changed.toISOString().slice(0, 10)}{" "}
              UTC
            </p>
          )}
          <PasswordForm />
        </section>
      </div>
      <Templates />
    </>
  );
}
