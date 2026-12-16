import { businessContact } from "./business-contact";
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
export function template(
  subject: string,
  title: string,
  message: string,
  action?: { url: string; label: string },
) {
  return {
    subject,
    text: [
      "JB Trucking Services",
      title,
      message,
      action?.url,
      businessContact.infoEmail,
    ]
      .filter(Boolean)
      .join("\n\n"),
    html: `<div style="background:#f1f4fa;padding:24px 10px;font:15px/1.65 Arial,sans-serif;color:#14263d"><div style="max-width:560px;margin:auto;background:white;border-radius:12px;overflow:hidden"><div style="background:#102440;border-bottom:4px solid #d71920;color:white;padding:22px 28px;font-size:20px;font-weight:bold"><i>JB</i> Trucking Services</div><div style="padding:26px 28px;overflow-wrap:anywhere"><h2 style="margin:0 0 16px;font-size:23px;line-height:1.25">${escapeHtml(title)}</h2><p>${escapeHtml(message).replaceAll("\n", "<br>")}</p>${action ? `<a style="display:inline-block;margin-top:10px;background:#2356be;color:white;padding:11px 20px;border-radius:7px;text-decoration:none;font-weight:bold" href="${escapeHtml(action.url)}">${escapeHtml(action.label)}</a>` : ""}</div><div style="border-top:1px solid #e3e8ef;padding:18px 28px;font-size:13px;color:#53627a">Need help? ${businessContact.infoEmail}<br>JB Trucking Services · San Antonio, TX</div></div></div>`,
  };
}
export const securityMessages = {
  verify: [
    "Verify your email",
    "Confirm this address for staff account recovery. This link expires in 15 minutes. If you did not request this, ignore this email.",
  ],
  reset: [
    "Reset your password",
    "Use this single-use link within 15 minutes to choose a new password. If you did not request this change, ignore this email.",
  ],
  changed: [
    "Password changed",
    "Your password was changed and all sessions were signed out. If this was not you, contact your administrator immediately.",
  ],
  address: [
    "Recovery email changed",
    "Your recovery email has changed. If this was not you, contact your administrator immediately.",
  ],
};
export type Notice = keyof typeof securityMessages;
export function securityTemplate(kind: Notice, origin: string, token?: string) {
  const [title, message] = securityMessages[kind];
  return template(
    title + " · JB Trucking Services",
    title,
    message,
    token
      ? { label: title, url: origin + "/admin?account=" + kind + "#" + token }
      : undefined,
  );
}
export function emailBody(
  code: string,
  subject: string,
  message: string,
  origin: string,
) {
  return template(
    subject + " · " + code,
    subject === "Shipment Booked" ? "Your shipment is booked" : subject,
    code + "\n\n" + message,
    {
      label: "Track shipment",
      url: origin + "/track?code=" + encodeURIComponent(code),
    },
  );
}
