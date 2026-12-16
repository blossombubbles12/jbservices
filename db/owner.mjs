import { randomBytes, scryptSync } from "node:crypto";
import { Client } from "pg";
const username = process.argv[2];
if (
  !process.env.DATABASE_URL ||
  !username ||
  !/^[a-z0-9._-]{1,64}$/.test(username)
)
  throw Error("Provide DATABASE_URL and a lowercase username");
const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  const secret = randomBytes(18).toString("base64url"),
    salt = randomBytes(16).toString("hex");
  await client.query(
    "INSERT INTO tracking_staff_users(username,password_salt,password_hash,role) VALUES($1,$2,$3,'owner')",
    [username, salt, scryptSync(secret, salt, 64).toString("hex")],
  );
  console.log("Store the owner password securely:", secret);
} finally {
  await client.end();
}
