"use client";

import { ArrowRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", required: true },
  { name: "company", label: "Company", autoComplete: "organization" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "pickup", label: "Pickup city and state", required: true },
  { name: "delivery", label: "Delivery city and state", required: true },
  { name: "pickupDate", label: "Preferred pickup date", type: "date" },
  { name: "weight", label: "Estimated weight (lb)", type: "number", min: 1 },
];

export function QuoteForm({ email, service }: { email?: string; service?: string }) {
  const [pickup, setPickup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [draft, setDraft] = useState("");

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [...fields, { name: "details", label: "Shipment requirements" }]
      .map(({ name, label }) => ({ label, value: String(data.get(name) ?? "").trim() }))
      .filter(({ value }) => value)
      .map(({ label, value }) => `${label}: ${value}`);
    setDraft(["Freight quote request", "", ...(service ? [`Service: ${service}`] : []), ...lines].join("\n"));
  }

  return (
    <form method="post" className="quote-form" onSubmit={prepareRequest} onChange={() => { if (draft) setDraft(""); }}>
      {service && <p className="quote-service">Selected service: <strong>{service}</strong></p>}
      <div className="route-preview" aria-hidden="true">
        <MapPin size={19} /><span>{pickup.trim() || "Pickup"}</span><ArrowRight size={17} /><span>{delivery.trim() || "Delivery"}</span>
      </div>
      <div className="form-grid">
        {fields.map(({ name, label, type, autoComplete, required, min }) => (
          <label key={name}>
            {label}{required && <span className="required" aria-hidden="true"> *</span>}
            <input name={name} type={type ?? "text"} autoComplete={autoComplete} required={required} min={min} maxLength={name === "email" ? 254 : 120} onChange={name === "pickup" ? (event) => setPickup(event.target.value) : name === "delivery" ? (event) => setDelivery(event.target.value) : undefined} />
          </label>
        ))}
        <label className="details">Shipment requirements <span className="required" aria-hidden="true">*</span>
          <textarea name="details" required rows={4} maxLength={1000} placeholder="Cargo type, dimensions, and any handling or delivery requirements" />
        </label>
      </div>
      <button className="button primary" type="submit">Prepare Quote Request <ArrowUpRight size={19} /></button>
      <p className="form-note">{email ? "Review your request before sending it through your email app." : "Prepare and download your shipment details."}</p>
      {draft && <div className="draft">
        <p role="status">Your quote request is ready.</p>
        <div className="flex flex-wrap gap-3">
          {email && <a className="button primary" href={`mailto:${email}?subject=Freight%20quote%20request&body=${encodeURIComponent(draft)}`}>Open Email Draft <ArrowUpRight size={18} /></a>}
          <a className="button secondary" href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`} download="jb-trucking-quote-request.txt">Download Request <Download size={18} /></a>
        </div>
      </div>}
    </form>
  );
}
