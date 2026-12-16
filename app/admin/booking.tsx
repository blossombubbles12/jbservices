"use client";
import { useActionState, useState, startTransition } from "react";
import {
  Truck,
  ArrowUpRight,
  ArrowDownLeft,
  FileText,
  Package,
  Plus,
  Trash2,
} from "lucide-react";
import {
  groups,
  packageFields,
  totals,
  type Values,
  type Field,
  type Consignment,
} from "@/lib/consignment";
import { create } from "./actions";

const icons = [Truck, ArrowUpRight, ArrowDownLeft, FileText];
function Fields({
  fields,
  values,
  set,
  prefix = "",
}: {
  fields: Field[];
  values: Values;
  set: (v: Values) => void;
  prefix?: string;
}) {
  return (
    <div className="freightFields">
      {fields.map((f) => {
        const props = {
          name: prefix + f.key,
          required: f.required,
          value: values[f.key] || "",
          onChange: (
            e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
          ) => set({ ...values, [f.key]: e.target.value }),
        };
        return (
          <label key={f.key}>
            {f.label}
            {f.required && <span aria-hidden="true"> *</span>}
            {f.options ? (
              <select {...props}>
                <option value="">Select…</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                {...props}
                type={f.type}
                maxLength={f.max}
                min={
                  f.type === "number"
                    ? f.key === "quantity"
                      ? 1
                      : 0.001
                    : undefined
                }
                step={
                  f.type === "number"
                    ? f.key === "quantity"
                      ? 1
                      : 0.001
                    : undefined
                }
              />
            )}
          </label>
        );
      })}
    </div>
  );
}
export function Booking({
  initial,
  code = "",
  record,
}: {
  initial?: Values;
  code?: string;
  record?: Consignment;
}) {
  const [values, set] = useState<Values>({ ...record?.details, ...initial });
  const [items, change] = useState<Values[]>(
    record?.packages || [{ quantity: "1" }],
  );
  const [error, action, pending] = useActionState(create, "");
  const { pieces, kg } = totals(items);
  return (
    <form
      className="stack freight"
      method="post"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="code" value={code} />
      <input type="hidden" name="lines" value={items.length} />
      <p>
        Required fields are marked *. Customers can see cities, countries,
        service, shipment type, transport mode, package totals and estimated
        delivery. Enter a client notification email to send booking, shipment
        edit and tracking updates. Leave blank to turn off email.
      </p>
      <div className="freightGrid">
        {groups.map(({ title, fields }, i) => {
          const Icon = icons[i];
          return (
            <section key={title} className="panel stack">
              <h2>
                <Icon />
                {title}
              </h2>
              <Fields fields={fields} values={values} set={set} />
            </section>
          );
        })}
      </div>
      <section className="panel stack">
        <h2>
          <Package />
          Package manifest
        </h2>
        <p>
          Group identical packages together. Enter weight and dimensions for one
          unit in each group.
        </p>
        {items.map((item, i) => (
          <div className="stack event" key={i}>
            <div className="row">
              <b>Package group {i + 1}</b>
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    change(items.filter((_, index) => index !== i))
                  }
                >
                  <Trash2 />
                  Remove
                </button>
              )}
            </div>
            <Fields
              fields={packageFields}
              values={item}
              prefix={"pkg" + i + "."}
              set={(v) => change(items.map((old, j) => (j === i ? v : old)))}
            />
          </div>
        ))}
        <div className="row">
          <button
            type="button"
            disabled={items.length >= 50}
            onClick={() => change([...items, { quantity: "1" }])}
          >
            <Plus />
            Add package group
          </button>
          <b>
            {pieces} pieces · {kg} kg gross
          </b>
        </div>
      </section>
      {error && <p role="alert">{error}</p>}
      <div className="row panel">
        <a href={code ? "?code=" + code : "?view=shipments"}>Cancel</a>
        <button className="primaryBtn" disabled={pending}>
          {pending ? "Saving…" : code ? "Save changes" : "Create shipment"}
        </button>
      </div>
    </form>
  );
}
