# Seven Chapters of Us

A React/Vite story experience with an Express API for published configuration, private admin editing, and Cloudinary media uploads.

## Project layout

- `frontend/` contains the Vite application, React source, and public assets.
- `backend/` contains the Express server, API tests, and password utility.
- `api/index.js` is the thin Vercel serverless entry point.
- `vercel.json` defines the Vercel frontend build and API routes.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `backend/server/.env`.
3. Configure `MONGODB_URI` or `SUPABASE_DATABASE_URL` for persistent configuration storage. Set the Cloudinary credentials to enable media uploads.
4. Create an admin password hash with `npm run admin:hash`, then set `ADMIN_USERNAME` and `ADMIN_PASSWORD_HASH` in `backend/server/.env`. The hash utility prompts without echoing the password.
5. Set `ALLOWED_ORIGINS` to the exact frontend origin(s) that should be able to access the API.
6. Run `npm run server` and `npm run dev` in separate terminals. Open the Vite URL and visit `/admin` to sign in.

Admin sessions use an HttpOnly, SameSite=Strict cookie and expire after eight hours. To rotate the admin password, generate a new hash, replace `ADMIN_PASSWORD_HASH`, and restart the API. Do not put credentials or database/provider secrets in frontend files.

## Admin media

Upload up to three photos per chapter, a couple logo image in Settings, and a default or optional chapter song. Video uploads are not supported.

## Build

Run `npm test` for API authentication tests and `npm run build` to create the production frontend in `frontend/dist/`.

The admin can export and import versioned JSON configuration backups. Backups contain configuration and media references, not media binaries or credentials.

## Vercel deployment

The repository is configured for a Vercel frontend and serverless backend:

- `frontend/dist/` is the Vite frontend build output.
- `api/index.js` is the Express serverless backend.
- `vercel.json` routes `/api/*` to the backend and serves the SPA frontend.

In the Vercel project settings:

1. Import this repository. The root `vercel.json` configures the frontend and serverless backend.
2. Set `ALLOWED_ORIGINS` to the exact deployed frontend origin, including `https://`.
3. Set `SUPABASE_DATABASE_URL` or `MONGODB_URI` for persistent configuration storage.
4. Set `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, and `ADMIN_SESSION_SECRET`.
5. Set Cloudinary credentials if media uploads are required.
6. Deploy with the configured `npm ci --prefix frontend && npm ci --prefix backend` install command and `npm --prefix frontend run build` build command.

The serverless backend initializes the selected database on its first request. A `PORT` value is not required on Vercel.

## Render deployment

Deploy the project as a single Node.js web service:

1. Set `NODE_ENV=production`, `PORT` (if the host does not set it automatically), and `ALLOWED_ORIGINS` to the public frontend origin.
2. Configure `SUPABASE_DATABASE_URL` or `MONGODB_URI` for persistent configuration storage.
3. Configure Cloudinary credentials if media uploads are required.
4. Generate the admin hash locally with `npm run admin:hash`, then set `ADMIN_USERNAME` and `ADMIN_PASSWORD_HASH` on the server. Set `ADMIN_SESSION_SECRET` to a long, random value so admin sessions remain valid across restarts and can be revoked independently of password rotation.
5. Use `npm ci --prefix frontend && npm ci --prefix backend && npm --prefix frontend run build` as the build command and `node backend/server/index.js` as the start command.

The Express server hosts both the built frontend from `frontend/dist/` and `/api` routes on the same origin, which keeps the admin session secure and avoids cross-origin cookie issues.
