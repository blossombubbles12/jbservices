CREATE TABLE IF NOT EXISTS tracking_shipments (
  code text PRIMARY KEY,
  origin_city text NOT NULL,
  destination_city text NOT NULL,
  estimated_delivery date,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS tracking_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  shipment_code text NOT NULL REFERENCES tracking_shipments(code),
  status text NOT NULL CHECK (status IN ('Booked','Picked up','In transit','At destination','Out for delivery','Delivered','Exception')),
  location text,
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS tracking_events_shipment_idx ON tracking_events (shipment_code, id DESC);
