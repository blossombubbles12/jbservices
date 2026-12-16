import {
  groups,
  packageFields,
  totals,
  type Field,
  type Values,
  type Consignment,
} from "@/lib/consignment";
function Facts({ fields, values }: { fields: Field[]; values: Values }) {
  return (
    <dl className="freightFields">
      {fields.map(
        (f) =>
          values[f.key] && (
            <div key={f.key}>
              <dt>{f.label}</dt>
              <dd>{values[f.key]}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
export function Manifest({
  record,
  base,
}: {
  record?: Consignment;
  base: Values;
}) {
  if (!record)
    return (
      <p>
        Legacy shipment · Contact and package details have not been recorded.
      </p>
    );
  const values = { ...record.details, ...base };
  const { pieces, kg } = totals(record.packages);
  return (
    <div className="freightGrid">
      {groups.map(
        (g) =>
          g.fields.some((f) => values[f.key]) && (
            <section key={g.title} className="panel stack">
              <h2>{g.title}</h2>
              <Facts fields={g.fields} values={values} />
            </section>
          ),
      )}
      <section className="panel stack">
        <div className="row">
          <h2>Package manifest</h2>
          <b>
            {pieces} pieces · {kg} kg gross
          </b>
        </div>
        {record.packages.map((item, i) => (
          <div className="event stack" key={i}>
            <b>Package group {i + 1}</b>
            <Facts fields={packageFields} values={item} />
          </div>
        ))}
      </section>
    </div>
  );
}
