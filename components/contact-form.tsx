"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { useState, type FormEvent } from "react";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", required: true, maxLength: 120 },
  { name: "email", label: "Email address", autoComplete: "email", type: "email", required: true, maxLength: 254 },
  { name: "company", label: "Company", autoComplete: "organization", maxLength: 120 },
  { name: "phone", label: "Phone number", autoComplete: "tel", type: "tel", maxLength: 40 },
];

export function ContactForm({ email }: { email?: string }) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    if (!value("name") || !value("message")) {
      setError("Please enter your name and a message.");
      setDraft("");
      return;
    }

    const details = fields.flatMap(({ name, label }) => value(name) ? [`${label}: ${value(name)}`] : []);
    setError("");
    setDraft([value("topic"), "", ...details, "", value("message")].join("\n"));
  }

  return (
    <form className="quote-form contact-form" method="post" onSubmit={prepareMessage} onChange={() => { setDraft(""); setError(""); }} aria-labelledby="contact-heading">
      <h2 id="contact-heading">Write to JB Trucking</h2>
      <div className="form-grid">
        {fields.map(({ name, label, type, autoComplete, required, maxLength }) => (
          <label key={name}>{label}{required && <span className="required" aria-hidden="true"> *</span>}
            <input name={name} type={type ?? "text"} autoComplete={autoComplete} required={required} maxLength={maxLength} />
          </label>
        ))}
        <label className="details">Topic
          <select name="topic">
            <option>General inquiry</option>
            <option>Freight and logistics services</option>
            <option>Military contractor services</option>
            <option>Follow up on a shipment</option>
          </select>
        </label>
        <label className="details">Message <span className="required" aria-hidden="true">*</span>
          <textarea name="message" rows={6} maxLength={2000} required />
        </label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button primary" type="submit">Prepare Message <ArrowUpRight size={18} aria-hidden="true" /></button>
      <p className="form-note">{email ? "Prepare a message to send from your email app." : "Prepare and download a copy of your message."}</p>
      <span className="sr-only" role="status">{draft && "Your message draft is ready."}</span>
      {draft && <div className="draft flex flex-wrap gap-3">
        {email && <a className="button primary" href={`mailto:${email}?subject=JB%20Trucking%20Services%20inquiry&body=${encodeURIComponent(draft)}`}>Open Email Draft <ArrowUpRight size={18} aria-hidden="true" /></a>}
        <a className="button secondary" href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`} download="jb-trucking-inquiry.txt">Download Message <Download size={18} aria-hidden="true" /></a>
      </div>}
    </form>
  );
}
