# Black Organization

Black Organization's public website and API.

## Project structure

- `public/` — website files published by GitHub Pages.
- `public/pages/` — organized copies of secondary company, programme and project pages. Existing root-level copies are retained for compatibility with older links.
- `public/assets/css/` and `public/assets/js/` — shared frontend assets.
- `backend/` — Express API, MongoDB models, routes and dependencies.
- `tools/` — project utility scripts.
- `.env.example` — backend environment-variable template.

## Website deployment

GitHub Pages publishes only `public/` using `.github/workflows/pages.yml`. GitHub Pages serves static files; it does not run Node.js or the API.

## Run the API locally

1. Install Node.js 18 or newer.
2. Open a terminal in `backend/` and run `npm install`.
3. Create `backend/.env` and set `MONGODB_URI` and `PORT=5000`.
4. Run `npm start`.
5. Check `/health`; API routes are under `/api`.

For deployment, use a Node.js host and set `MONGODB_URI` and `PORT`. When the website and API are hosted separately, frontend forms must use the deployed API origin.

## Security

Never commit environment files, database credentials, API keys or production secrets. Rotate credentials that have previously been committed; deleting a file from the latest commit does not remove it from Git history.
