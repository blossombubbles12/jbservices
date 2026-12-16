import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { readFileSync } from "node:fs";
import { randomBytes, scryptSync } from "node:crypto";
import { spawn } from "node:child_process";
const db = await PGlite.create();
for (const file of [
  "tracking",
  "tracking-auth",
  "admin",
  "consignments",
  "documents",
  "accounts",
])
  await db.exec(readFileSync("db/" + file + ".sql", "utf8"));
const password = randomBytes(9).toString("base64url"),
  salt = randomBytes(16).toString("hex");
await db.query(
  "INSERT INTO tracking_staff_users(username,password_salt,password_hash,role,enabled) VALUES ('demo',$1,$2,'owner',true)",
  [salt, scryptSync(password, salt, 64).toString("hex")],
);
await db.exec(`INSERT INTO tracking_shipments(code,customer,origin_city,destination_city,created_at,estimated_delivery)
SELECT 'JB-'||upper(left(md5(i::text),24)),(ARRAY['Cedar Supply','Atlas Foods','Union Paper','Summit Steel','Evergreen Mills'])[1+i%5],
(ARRAY['Dallas, TX','Phoenix, AZ','Columbus, OH','Atlanta, GA','Denver, CO'])[1+i%5],
(ARRAY['Memphis, TN','Tulsa, OK','Chicago, IL','Tampa, FL','Austin, TX','Reno, NV'])[1+i%6],
now()-interval '1 minute'*(i*i/2+30*i),current_date+3-(i*i/2+30*i)/1440 FROM generate_series(1,184)i;
INSERT INTO tracking_events(shipment_code,status,location,created_at,author) SELECT code,'Booked',origin_city,created_at,'demo' FROM tracking_shipments;
INSERT INTO tracking_events(shipment_code,status,location,created_at,author)
SELECT code,case when n%29=0 then 'Exception' when n>79 then 'Delivered' when n%4=0 then 'Picked up' else 'In transit' end,case when n>79 then destination_city else origin_city end,least(now(),created_at+interval '20 minutes'),'demo' FROM (select *,row_number() over(order by created_at desc)n from tracking_shipments)s WHERE n%7<>0 OR n>79;`);
const server = new PGLiteSocketServer({
  db,
  port: 55439,
  host: "127.0.0.1",
  maxConnections: 10,
});
await server.start();
console.log("Local demo username demo, password", password);
const child = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "dev",
    "--webpack",
    "-H",
    "127.0.0.1",
    "-p",
    "3100",
  ],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      DATABASE_URL: "postgres://postgres@127.0.0.1:55439/postgres",
      JB_DEMO: "1",
    },
  },
);
child.on("exit", (code) => process.exit(process.exitCode ?? code ?? 1));

if (process.argv.includes("--check")) {
  let result = 1;
  try {
    for (let i = 0; i < 60; i++) {
      await new Promise((r) => setTimeout(r, 500));
      try {
        await fetch("http://127.0.0.1:3100/admin");
        break;
      } catch {}
    }
    await (await import("./check.mjs")).check(password);
    result = 0;
  } catch (e) {
    console.error(e);
  } finally {
    process.exitCode = result;
    child.kill();
    await server.stop();
  }
}
