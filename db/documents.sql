CREATE TABLE IF NOT EXISTS shipment_invoices (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 code text UNIQUE NOT NULL REFERENCES tracking_shipments(code),
 issued_at timestamptz NOT NULL DEFAULT now(),
 issued_by text NOT NULL,
 snapshot jsonb NOT NULL,
 charges jsonb NOT NULL
);
CREATE TABLE IF NOT EXISTS shipment_mail (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 code text NOT NULL REFERENCES tracking_shipments(code),
 recipient text NOT NULL,
 subject text NOT NULL,
 message text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 attempted_at timestamptz,
 state text NOT NULL DEFAULT 'Pending',
 provider_id text
);
ALTER TABLE shipment_mail ADD COLUMN IF NOT EXISTS source_tx text DEFAULT txid_current()::text;
CREATE INDEX IF NOT EXISTS shipment_mail_code_idx ON shipment_mail(code,id DESC);

CREATE OR REPLACE FUNCTION jb_queue_mail() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
 s tracking_shipments%ROWTYPE;
 title text;
 detail text;
 addr text;
BEGIN
 IF TG_TABLE_NAME='tracking_events' THEN
   SELECT * INTO s FROM tracking_shipments WHERE code=NEW.shipment_code;
   title := 'Shipment ' || NEW.status;
   detail := concat_ws(E'\n', NEW.location, NEW.note);
 ELSE
   s := NEW;
   title := 'Shipment details updated';
   detail := 'Review your updated shipment information using the tracking link.';
 END IF;
 addr := s.consignment#>>'{details,notifyEmail}';
 IF coalesce(addr,'') <> '' THEN
   INSERT INTO shipment_mail(code,recipient,subject,message)
   VALUES (s.code,addr,title,concat_ws(E'\n',s.origin_city || ' → ' || s.destination_city,'Estimated delivery ' || s.estimated_delivery::text,detail));
 END IF;
 RETURN NEW;
END $$;
CREATE OR REPLACE TRIGGER jb_tracking_mail AFTER INSERT ON tracking_events
 FOR EACH ROW EXECUTE FUNCTION jb_queue_mail();
CREATE OR REPLACE TRIGGER jb_booking_mail AFTER UPDATE OF consignment,origin_city,destination_city,estimated_delivery,customer ON tracking_shipments
 FOR EACH ROW WHEN (OLD.* IS DISTINCT FROM NEW.*) EXECUTE FUNCTION jb_queue_mail();
