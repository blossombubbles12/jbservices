export type Values = Record<string, string>;
export type Consignment = { details: Values; packages: Values[] };
export type Field = {
  key: string;
  label: string;
  required?: boolean;
  options?: string[];
  type?: string;
  max?: number;
};
const field = (
  key: string,
  label: string,
  required = false,
  type = "text",
  max = 120,
): Field => ({ key, label, required, type, max });
const choice = (
  key: string,
  label: string,
  options: string[],
  required = true,
): Field => ({ key, label, required, options });
function party(prefix: string, city: string) {
  return [
    field(prefix + "Name", "Contact name", true),
    field(prefix + "Company", "Company"),
    field(prefix + "Phone", "Phone with country code", true, "tel", 35),
    field(prefix + "Email", "Email", false, "email", 254),
    field(prefix + "Address", "Street address", true, "text", 240),
    field(city, "City", true, "text", 100),
    field(prefix + "Region", "State / province"),
    field(prefix + "Postal", "Postal code"),
    field(prefix + "Country", "Country", true),
  ];
}
export const groups = [
  {
    title: "Shipment details",
    fields: [
      field("customer", "Customer account"),
      field("notifyEmail", "Client notification email", false, "email", 254),
      field("reference", "Shipment reference"),
      choice("type", "Shipment type", [
        "Documents",
        "Parcel",
        "Freight",
        "Personal effects",
        "Vehicle",
        "Other",
      ]),
      choice("mode", "Transport mode", [
        "Road",
        "Air",
        "Ocean",
        "Rail",
        "Multimodal",
      ]),
      choice("service", "Service level", [
        "Standard",
        "Express",
        "Economy",
        "Priority",
        "Dedicated",
        "Charter",
      ]),
      field("pickup", "Pickup date", false, "date"),
      field("eta", "Estimated delivery", false, "date"),
      field("carrier", "Carrier"),
      field("waybill", "Waybill / bill of lading"),
      field("container", "Container number"),
    ],
  },
  { title: "Sender · Shipper", fields: party("sender", "origin") },
  { title: "Receiver · Consignee", fields: party("receiver", "destination") },
  {
    title: "Customs & handling",
    fields: [
      field("invoice", "Commercial invoice number"),
      field("terms", "Incoterm and named place"),
      field("declared", "Total declared value", false, "number"),
      field("currency", "Currency code (e.g. USD)", false, "text", 3),
      choice(
        "payment",
        "Freight payment",
        ["Prepaid", "Collect", "Third party"],
        false,
      ),
      field("broker", "Customs broker"),
      field(
        "instructions",
        "Internal handling instructions",
        false,
        "text",
        500,
      ),
    ],
  },
];
export const packageFields = [
  choice("packaging", "Packaging", [
    "Box",
    "Carton",
    "Pallet",
    "Crate",
    "Envelope",
    "Bag",
    "Drum",
    "Container",
    "Unpacked",
    "Other",
  ]),
  field("description", "Contents", true, "text", 240),
  field("quantity", "Quantity", true, "number"),
  field("weight", "Unit gross weight (kg)", true, "number"),
  field("length", "Length (cm)", false, "number"),
  field("width", "Width (cm)", false, "number"),
  field("height", "Height (cm)", false, "number"),
  field("madeIn", "Country of manufacture"),
  field("hs", "HS code"),
];
export function totals(packages: Values[]) {
  let pieces = 0,
    grams = 0;
  for (const item of packages) {
    pieces += Number(item.quantity || 0);
    grams +=
      Number(item.quantity || 0) * Math.round(Number(item.weight || 0) * 1000);
  }
  return { pieces, kg: grams / 1000 };
}
export function validate(fields: Field[], values: Values) {
  for (const f of fields) {
    const v = values[f.key];
    if (!v) {
      if (f.required) return "Enter " + f.label.toLowerCase() + ".";
      continue;
    }
    if (v.length > (f.max || 120) || (f.options && !f.options.includes(v)))
      return "Check " + f.label.toLowerCase() + ".";
    if (
      f.type === "number" &&
      (!/^\d{1,12}(\.\d{1,3})?$/.test(v) ||
        Number(v) <= 0 ||
        (f.key === "quantity" && (!Number.isInteger(+v) || +v > 99999)) ||
        (f.key !== "declared" && +v > 1000000))
    )
      return (
        "Check " +
        f.label.toLowerCase() +
        ". Use a positive number, with whole units for quantity."
      );
    if (
      f.type === "date" &&
      (!/^\d{4}-\d\d-\d\d$/.test(v) ||
        !Number.isFinite(Date.parse(v)) ||
        new Date(v).toISOString().slice(0, 10) !== v ||
        v.startsWith("0000"))
    )
      return "Check " + f.label.toLowerCase() + ".";
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+$/.test(v))
      return "Check the email address.";
    if (f.type === "tel" && v.replace(/\D/g, "").length < 6)
      return "Include the phone number and country code.";
  }
}
export function readBooking(form: FormData) {
  function read(fields: Field[], prefix = ""): Values {
    return Object.fromEntries(
      fields.map((f) => [f.key, String(form.get(prefix + f.key) ?? "").trim()]),
    );
  }
  const details = read(groups.flatMap((g) => g.fields));
  for (const g of groups) {
    const problem = validate(g.fields, details);
    if (problem) return g.title + " — " + problem;
  }
  if (details.eta && details.pickup > details.eta)
    return "Delivery cannot precede pickup.";
  if (
    details.notifyEmail &&
    !/^[a-z0-9._%+\-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(details.notifyEmail)
  )
    return "Enter a single client notification email.";
  details.currency = details.currency.toUpperCase();
  if (
    (details.declared || details.currency) &&
    (!details.declared || !/^[A-Z]{3}$/.test(details.currency))
  )
    return "Enter both the declared value and a three-letter currency code.";
  const count = Number(form.get("lines"));
  if (!Number.isInteger(count) || count < 1 || count > 50)
    return "Include 1 to 50 package groups.";
  const packages: Values[] = [];
  for (let i = 0; i < count; i++) {
    const item = read(packageFields, "pkg" + i + ".");
    const problem = validate(packageFields, item);
    if (problem) return "Package group " + (i + 1) + " — " + problem;
    const dims = [item.length, item.width, item.height].filter(Boolean);
    if (dims.length && dims.length !== 3)
      return "Enter all three dimensions for package group " + (i + 1) + ".";
    packages.push(item);
  }
  const { origin, destination, customer, eta, ...privateDetails } = details;
  return {
    origin,
    destination,
    customer,
    eta,
    consignment: { details: privateDetails, packages },
  };
}
