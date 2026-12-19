# Black Organization

Black Organization is a connected multi-page digital network. The individual HTML experiences remain independently addressable, while a shared BO Network launcher gives visitors a consistent way to move between projects, companies, learning resources and tools.

## Current preview

- Preview: https://preview.blackorganization.org
- Worker: `black-organization-site`
- Database: Cloudflare D1 (`black-organization-db`)
- Deployment source: `src/index.js`
- Wrangler configuration: `wrangler.jsonc`

## Architecture

- Cloudflare Worker serves the site and routes clean URLs such as `/`, `/about`, `/programs`, `/contact`, `/register` and `/admin`.
- The Worker serves the existing HTML pages from this repository and adds the shared BO Network navigation/search launcher to HTML responses.
- Cloudflare D1 stores membership registrations, contact messages, volunteer interests, donation pledges, companies and the page directory.
- The original HTML experiences are retained; the shared navigation connects them rather than flattening them into one generic page.

## D1 tables

- `site_pages` — searchable page directory (48 catalogued project pages).
- `companies` — organization/company directory.
- `registrations` — membership registration submissions.
- `contacts` — contact messages.
- `volunteers` — volunteer interest submissions.
- `donations` — support pledges. A pledge is recorded as pending; this endpoint does not process payments.

## API

- `GET /health` — Worker and database health.
- `GET /api/pages` — searchable page directory data.
- `GET /api/companies` — company directory.
- `GET /api/stats` — aggregate record counts only.
- `POST /api/registrations` — save a membership registration.
- `POST /api/contact` — save a contact message.
- `POST /api/volunteer` — save a volunteer interest form.
- `POST /api/donations` — save a donation/support pledge (no payment processing).

The admin API intentionally does not expose personal records publicly. Add an authenticated admin identity layer before enabling private record browsing.

## Development

The Worker is configured in `wrangler.jsonc`. Use Wrangler for local development and deployment when working from a machine with Node.js installed:

```bash
npm install
npx wrangler dev
npx wrangler deploy
```

The D1 binding is named `DB`. Keep database credentials and any future admin secrets out of source control.

## Safety and deployment notes

- Work is being developed on `reorganization/audit-cleanup`; `main` remains untouched until review.
- The preview hostname is separate from the main website hostname.
- The existing Strimmer Worker and Brevo email DNS records are separate services and must not be changed as part of this site.
- Do not publish the `CREDENTIALS` file. If it contains real credentials, rotate them; deleting a tracked file does not erase its Git history.
