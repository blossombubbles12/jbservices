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

## Shipment tracking setup

1. Provision a PostgreSQL database and run the schema in `db/tracking.sql` once against it.
2. Add `DATABASE_URL` and a randomly generated `TRACKING_STAFF_PASSWORD` of at least 24 characters to the deployment environment. Use a pooled database connection string where available. Keep staff access private.
3. Sign in at `/staff/tracking`. Enter the origin and destination cities and countries, create the shipment, and share its JB tracking link with the customer.
4. Post new milestones through the same dashboard. A customer can look up the number at `/track`. Only enter locations and notes that may be shared with the holder of the tracking number. The dashboard displays the 50 most recent bookings, and staff can update an older shipment by entering its tracking number.

Tracking reflects milestones posted by staff. Status timestamps are shown in UTC. For local development, use the same variables in `.env.local` and run the schema on your development database.
