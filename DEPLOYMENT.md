# FlowPilot CRM deployment

FlowPilot is a self-hosted source-code starter. Both routes require Node.js 20+, a MongoDB replica set, private secrets, schema synchronization, HTTPS, backups, monitoring, and post-deployment verification.

## Required environment

Copy `.env.example`; replace every placeholder. `NEXTAUTH_URL`, `NEXT_PUBLIC_SITE_URL`, and the server-only `PASSWORD_RESET_ORIGIN` must be the exact final HTTPS origin. Keep `DATABASE_URL`, `NEXTAUTH_SECRET`, `RATE_LIMIT_SALT`, `PASSWORD_RESET_ORIGIN`, and `RESEND_API_KEY` server-only. Verify the `EMAIL_FROM` domain in Resend and configure `NEXT_PUBLIC_SUPPORT_URL` with the seller/deployment owner's HTTPS support page. Reset delivery fails closed before token issuance if its trusted origin is missing or invalid.

## Route 1 — Vercel

1. Import the repository and configure the environment variables.
2. From a trusted machine connected to the target database, run `npm ci`, `npx prisma generate`, and `npx prisma db push`.
3. Deploy with `npm run build`.
4. Verify `/`, `/robots.txt`, `/sitemap.xml`, login/logout, protected redirects, normal-workspace CRUD, demo read-only behavior, exports, and backup access.

The reference Vercel deployment has been exercised, but a buyer's environment remains their responsibility.

## Route 2 — Docker/VPS

Prerequisites are Node.js 20.9+, npm 10+, a MongoDB replica set, and a completed `.env` copied from `.env.example`. On a VPS, install and build in this order:

```bash
npm ci
npx prisma generate
npx prisma db push
npm run build
npm start
```

`npm start` requires `.env` and the standalone output produced by `npm run build`. Register the first production account at `/register`; it becomes owner only of its newly created workspace. Branding locations are documented in `HowToSetup.md`.

For Docker Compose, follow the [Docker installation steps in HowToSetup.md](HowToSetup.md#docker-compose-installation). Build both images, run `docker compose run --rm setup` once, then start the web app. Register your own workspace owner at `/register`. The optional sample workspace has separate instructions for a dedicated demo database. Terminate HTTPS with a reverse proxy before accepting public traffic.

## Upgrade and recovery

Back up MongoDB and test restoration before upgrades. Install the committed lockfile, regenerate Prisma Client, apply `prisma db push`, build, and run the documented regression checks. Roll back application code only alongside a compatible database backup/restore plan. Password reset uses Resend; verify a permitted inbox after every production configuration change.
