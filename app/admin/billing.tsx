"use client";
import { Printer } from "lucide-react";
import { useActionState, useState } from "react";
import { issueInvoice } from "./actions";
export function PrintButton() {
  return (
    <button className="primaryBtn" onClick={() => window.print()}>
      <Printer />
      Print / Save PDF
    </button>
  );
}
export function Billing({ code, billTo }: { code: string; billTo: string }) {
  const [error, submit, pending] = useActionState(issueInvoice, "");
  const [amounts, set] = useState(["", "", ""]);
  const [currency, select] = useState("USD");
  const total = amounts.reduce((n, v) => n + Math.round(Number(v) * 100), 0);
  return (
    <details className="billing">
      <summary>Create freight invoice</summary>
      <form
        className="stack event"
        action={submit}
        onReset={(e) => e.preventDefault()}
      >
        <input name="code" type="hidden" value={code} />
        <div className="freightFields">
          <label>
            Bill to
            <textarea
              name="billTo"
              maxLength={480}
              required
              defaultValue={billTo}
            />
          </label>
          <label>
            Currency
            <select
              name="currency"
              value={currency}
              onChange={(e) => select(e.target.value)}
            >
              {[
                "USD",
                "CAD",
                "EUR",
                "GBP",
                "NGN",
                "AUD",
                "AED",
                "ZAR",
                "CNY",
                "INR",
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Payment due
            <input type="date" name="due" required />
          </label>
        </div>
        <div className="freightFields">
          {["Freight charge", "Handling", "Tax"].map((label, i) => (
            <label key={label}>
              {label}
              <input
                type="number"
                name={"charge" + i}
                required={!i}
                min={i ? 0 : 0.01}
                step="0.01"
                max="999999999.99"
                placeholder="0.00"
                value={amounts[i]}
                onChange={(e) =>
                  set(amounts.map((a, j) => (i === j ? e.target.value : a)))
                }
              />
            </label>
          ))}
        </div>
        <label>
          Payment instructions
          <input name="terms" maxLength={300} />
        </label>
        <p>
          Review the charges before issuing. Each shipment can have one fixed
          invoice. Later shipment edits leave it unchanged.
        </p>
        {error && <p role="alert">{error}</p>}
        <div className="row">
          <b>
            Invoice total · {currency} {(total / 100).toFixed(2)}
          </b>
          <button className="primaryBtn" disabled={pending}>
            {pending ? "Issuing…" : "Issue invoice"}
          </button>
        </div>
      </form>
    </details>
  );
}
