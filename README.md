# JB Trucking Services

A Next.js App Router site for freight transportation and logistics inquiries.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run build` for a production build and `npm start` to serve it.

## Configure before deploying

For local configuration, copy `.env.example` to `.env.local`. For Vercel, add the production values in the project environment settings.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Preferred production origin, such as `https://www.example.com`. Defaults to the Vercel project production domain when system variables are enabled. |
| `QUOTE_EMAIL` | Verified inbox for customer quote emails |
| `CONTACT_EMAIL` | Optional general inquiries inbox, with `QUOTE_EMAIL` as its fallback |
| `LINKEDIN_URL` | Optional verified company LinkedIn page |
| `FACEBOOK_URL` | Optional verified company Facebook page |

The quote form prepares a downloadable request in the browser. With an inbox configured, it also opens a prefilled message in the visitor's email app. The visitor sends the message from that app.

The site uses illustrative generated trucking imagery. Add approved fleet photography and confirm any additional service categories, coverage details, or contact information before publishing those claims.

## Site content

The shared navigation and footer link to the public site sections. Edit `lib/site-content.ts` to update page copy, publish a news article, or add an approved project profile. Adding an entry to the case-studies section creates its detail URL and sitemap entry at build time.

The privacy and terms pages are drafts excluded from indexing and the sitemap. Update them to reflect the approved terms, verified contact details, and actual production data handling before removing their draft flags. `CONTACT_EMAIL` controls the general inquiry address and falls back to `QUOTE_EMAIL`.

Service pages carry the selected service through to the dedicated quote form and its downloadable or email draft. The contact form prepares a downloadable message and offers an email draft when an inquiry inbox is configured.


## Deploy on Vercel

1. Import the GitHub repository as a Vercel project. Keep the **Next.js** preset and the repository root.
2. Keep Vercel system environment variables enabled. If a custom domain is ready, connect it and set `SITE_URL` to its preferred HTTPS origin in the Production environment. Use the same host for internal canonical links and Search Console.
3. Deploy the production branch. Confirm the production homepage and a service detail page return HTTP 200, then check `/robots.txt` and `/sitemap.xml` on the production domain.
4. Submit the production sitemap in Google Search Console after verifying ownership of the domain.

The production sitemap includes public content pages and excludes draft legal pages. Preview pages use `noindex` and do not advertise a sitemap. A local build without an origin also uses `noindex`. For a representative SEO test build, set `SITE_URL` to a test origin before running `npm run build`.


## Admin dashboard

Run `npm run demo` and open http://127.0.0.1:3100/admin. The terminal prints a temporary demo login. This uses fictional records in memory on loopback port 55439. Data resets on exit. Keep it local. Stop any other Next development instance for this checkout first. With Chrome installed, `npm run demo -- --check` runs a browser smoke test on a fresh demo.

### Production setup

1. On a new PostgreSQL database run `db/tracking.sql`, `db/tracking-auth.sql`, `db/admin.sql`, `db/consignments.sql`, `db/documents.sql` and `db/accounts.sql` in order. For an existing admin installation apply the last three migrations before deploying.
2. Set DATABASE_URL. To promote a verified existing account run `UPDATE tracking_staff_users SET role='owner' WHERE username='your_username';` in PostgreSQL. For a new owner use `node --env-file=.env.local db/owner.mjs your_username` from a private terminal and store the generated password securely.
3. Use HTTPS. Sign in at /admin. The previous /staff/tracking address redirects there. Sessions expire after eight hours. After ten failed sign-ins in ten minutes an account must wait for the window to expire.
4. Owners can add team members, change roles and disable accounts. Access changes revoke existing sessions. Admins and dispatchers both manage shipments and milestones. Viewers have read-only access. Only owners manage team accounts.
5. Create a shipment and copy its tracking link. Customer names and staff usernames stay internal. Routes, estimated delivery and the last 100 manual milestones including notes and locations are visible to anyone with the tracking code at /track. Dates use UTC.

### International consignments

The shipment editor records a shipper and consignee, transport and service, optional customs references and up to 50 groups of identical packages. Use kilograms per unit and centimetres for dimensions. Older records remain readable. Complete the required fields when editing them. Manual tracking updates work without converting older records.

Staff can search names, companies, waybill and reference numbers. The public tracking page displays cities and countries, shipment type, service, transport mode, total pieces, gross weight, estimated delivery and tracking history. Keep names, street addresses, goods descriptions, contact details and financial data out of public city, location and tracking note fields. Customs fields are for internal record keeping. This app does not submit customs declarations.

### Shipment documents and client emails

Existing consignments have no email recipient until staff add one. Existing bookings without package data need to be completed before documents are available.

From shipment details open **Packing slip** or choose **Create freight invoice**. Enter the billing address, due date, currency, freight and any handling or tax amounts. The invoice is issued once per shipment and freezes the booking details and charges. The packing slip uses current package data. Use Print / Save PDF to export either document. Turn off browser headers and footers in print settings. Documents stay behind staff authentication and are never attached to tracking emails.

Set RESEND_API_KEY, RESEND_FROM (a sender on your verified domain) and SITE_URL (your public HTTPS origin) in the deployment environment. Redeploy after changes. Never use a NEXT_PUBLIC_ variable for the key. Add one client notification email on a shipment to send booking, shipment edit and tracking updates. Clear it to stop future notifications. Customer-facing tracking notes and locations appear in messages.

The database records each notification alongside the shipment change. The app attempts delivery after saving. Accepted means Resend accepted the request. Failed or pending messages can be retried manually from Recent emails, including stalled sends after two minutes. Check provider history before retrying an uncertain send after 24 hours. Only messages addressed to the current notification email can be retried. The latest 20 appear on the shipment. The local demo always simulates sending.

### Staff profiles, password recovery and email templates

1. Configure RESEND_API_KEY, RESEND_FROM and the HTTPS SITE_URL on Vercel. Keep JB_DEMO unset. For authentication links, use a sending domain with click tracking turned off. Redeploy and sign in with your existing username and password.
2. Open **My profile** and add a recovery email. Confirm your current password and open the email verification link. Staff members set up their own addresses. New and existing accounts start without a recovery email.
3. Use **Settings** to change your password, choose a start page, set the number of shipments per page and preview client and staff email templates.
4. **Forgot password?** on the sign-in page sends a reset link to a verified account address. Verification and reset links are single-use and expire after 15 minutes. Password changes end all sessions and send a notification to the verified address. Changing a verified recovery address also alerts the previous address.
5. For a release test use an inbox you control. Confirm a verification, a reset, and the password-change notification before relying on email recovery. The local demo does not send real email.
