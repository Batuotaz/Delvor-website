# Delvor

Delvor is an English-first, international-ready marketing website for Local SEO and Google Maps visibility services.

## Current scope

- Four main pages for home, process, free trial and contact
- Illustrative Google Maps GeoGrid and before-after interaction
- Technical SEO metadata, sitemap and robots
- Server-side audit requests through n8n W08 and a separate contact inquiry endpoint

## Development

Run npm install and then npm run dev.

The local site runs at http://localhost:3000.

## Audit request integration

Use `.env.example` as a template for the server environment. Set `N8N_WEBHOOK_URL` to the HTTPS production webhook URL for n8n W08. Set `N8N_WEBHOOK_SECRET` to the value configured for `x-delvor-secret` in the workflow's Header Auth credential. Keep both variables server-side. The audit endpoint requires a valid HTTPS URL and a nonempty secret, and returns `503` if either requirement is unmet.

The audit endpoint sends one request with a 20-second timeout to allow for Outlook delivery processing. It confirms submission only after W08 returns a successful HTTP status and JSON containing `{"success": true, "status": "accepted"}`. An unconfirmed delivery returns `502`.

If the contact inquiry integration is enabled, set `N8N_CONTACT_WEBHOOK_URL` to its workflow URL. The contact endpoint otherwise falls back to `N8N_WEBHOOK_URL`.
