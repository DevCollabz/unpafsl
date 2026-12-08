# UNPAF Sri Lanka

Website of the U.N. Peace Ambassador Foundation, Sri Lanka chapter. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, next-intl (English, Sinhala, Tamil), Better Auth, PostgreSQL + Drizzle, Cloudinary.

## Run locally

```bash
npm ci
cp .env.example .env.local   # fill in what you have; everything is optional
npm run dev                  # http://localhost:3000
```

Without any environment variables the public site works fully. Forms, sign-in and uploads explain that they are not configured yet.

| Command | What it does |
| --- | --- |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint`, `npm run typecheck`, `npm test` | ESLint, TypeScript, unit tests (Vitest) |
| `npm run i18n:check` | Checks that `si.json` and `ta.json` have exactly the keys of `en.json` |
| `npm run db:generate` | Creates a SQL migration in `drizzle/` after editing `src/lib/db/schema.ts` |
| `npm run db:migrate` | Applies migrations (uses `DATABASE_MIGRATION_URL`) |
| `npm run db:studio` | Browse the database |

## How it is organised

```
messages/{en,si,ta}.json     all interface text, one file per language
src/app/[locale]/            pages; English at /, Sinhala at /si, Tamil at /ta
src/app/api/                 auth, form submission and upload endpoints
src/components/              ui/ (buttons, cards, sections), layout/, and feature folders
src/data/                    content: ambassadors, news & events, gallery albums, site details
src/lib/auth/                Better Auth setup, roles and permissions
src/lib/db/                  database schema and client
src/lib/forms/               form definitions + validation (shared by browser and server)
src/lib/uploads/             Cloudinary signing and upload tokens
src/proxy.ts                 language routing + quick redirect for /admin and /account
```

- **Languages.** The URL decides the language. A missing Sinhala/Tamil string shows the English one instead of breaking the page. Content pages are prerendered as static HTML for all three languages.
- **Roles.** `member` (anyone who signs up), `viewer` (reads submissions), `editor` (also changes status), `admin` (also deletes and manages users). The table is in `src/lib/auth/roles.ts`; every page, server action and API route checks it on the server.
- **Forms.** Contact, Join and Partner are defined once in `src/lib/forms/definitions.ts`. The same rules validate in the browser and on the server (Sri Lankan phone numbers, NIC/passport, district ↔ province). Submissions go to the `submissions` table and appear in `/admin`.

## Adding content

Content lives in files for now. A database-backed editor can be added later without changing the pages.

- **News or event:** add an entry to `src/data/news.ts`, then its title/summary/body under `news.items.<slug>` in all three `messages/*.json`. Images go in `public/media/`.
- **Ambassador:** add an entry to `src/data/ambassadors.ts` (portrait in `public/media/ambassadors/`), with the bio under `ambassadors.people.<slug>`.
- **Gallery album:** put photos in `public/media/gallery/<id>/01.jpg, 02.jpg…`, add the album to `src/data/gallery.ts` and its title to `gallery.albums.<id>`.
- **Where officials appear:** About → *Governing body* (`/about/governing-body`: Board of Directors, national officers, Secretariat, finance, documents) and About → *Executive Council* (`/about/executive-council`: council members, department directors, national coordinators, district coordinators by province). Department directors also appear on their department page under Programmes. Every appointed person's card opens an ID card with their QR code.
- **Appointing someone** (officer, Board director, National Executive member, department director, national or district coordinator, Peace Ambassador): add one entry to `appointments` in `src/data/leadership.ts` (instructions at the top of the file). Their card, department or district, verification page `/verify/<ID>` and QR code appear automatically. Offices without an entry show "To be appointed".
  - ID format: `UNPAFLK/<series>/<year>/<number>`, e.g. `UNPAFLK/DD/2026/001` (series: NO officers, BD board, NE executive, DD department directors, NC national coordinators, DC district coordinators, PA ambassadors). Never reuse an ID.
  - When an appointment ends, set `status` to `expired`, `suspended` or `revoked` instead of deleting it, so a scanned card shows it is no longer valid.
  - QR codes for ID cards: open the person's verification page and use **Download QR code** (1024 px PNG). Set `NEXT_PUBLIC_SITE_URL` to the real domain first, because the QR encodes that address.
  - Photos go in `public/media/leadership/`.
- **Linking a news story to a department:** add `department: "<id>"` to the story in `src/data/news.ts`; it then appears under "Activities" on that department's page.
- Run `npm run i18n:check` afterwards.

## Setting up the services

Add each variable to `.env.local` for local work and to **Vercel → Project → Settings → Environment Variables** for production. See `.env.example` for the full list.

### 1. Database (PostgreSQL)

Neon (free tier) or Supabase both work.

1. Create a project in the region closest to Sri Lanka (e.g. Singapore / `ap-southeast-1`).
2. Copy two connection strings:
   - `DATABASE_URL`: the **pooled** one (Neon host containing `-pooler`; Supabase "Transaction pooler", port 6543). The app uses it at runtime.
   - `DATABASE_MIGRATION_URL`: the **direct** one (Neon without `-pooler`; Supabase "Session"/direct, port 5432). Used only for migrations.
3. Run `npm run db:migrate` once (and after every new migration).

### 2. Sign-in (Better Auth)

1. `BETTER_AUTH_SECRET`: 32+ random characters (`npx @better-auth/cli secret`). Never change it in production; doing so signs everyone out and invalidates upload tokens.
2. `BETTER_AUTH_URL` and `NEXT_PUBLIC_SITE_URL`: the site address (`http://localhost:3000` locally, `https://your-domain` in production).
3. `ADMIN_EMAILS`: comma-separated emails that become `admin` when they sign in with a verified email. This is how the first admin is created. Other roles are assigned in `/admin/users`.

### 3. Google sign-in

1. [Google Cloud Console](https://console.cloud.google.com/) → create a project.
2. **APIs & Services → OAuth consent screen**: type *External*, app name "UNPAF Sri Lanka", support email, your domain. Scopes: `openid`, `email`, `profile`. Publish the app when you go live.
3. **Credentials → Create credentials → OAuth client ID → Web application**:
   - Authorized JavaScript origins: `http://localhost:3000`, `https://your-domain`
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`, `https://your-domain/api/auth/callback/google`
4. Put the client ID and secret into `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

The "Continue with Google" button appears once these and the database are set. The same button signs people in and signs them up.

### 4. Email (optional, enables email + password accounts)

1. [Resend](https://resend.com): add and verify your domain (DNS records), create an API key.
2. Set `RESEND_API_KEY` and `EMAIL_FROM` (an address on the verified domain).

Without email, accounts are Google-only. With it, people can register with email and password, must verify their email, and can reset forgotten passwords.

### 5. Cloudinary (document uploads in Join / Partner forms)

1. [Cloudinary](https://cloudinary.com) → Settings → API Keys.
2. Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and optionally `CLOUDINARY_FOLDER` (default `unpaf`).

Uploads require sign-in, go straight from the browser to Cloudinary as **private** files (PDF, JPG, PNG, WebP, max 5 MB), and are only viewable by admins through links that expire after 10 minutes.

### 6. Deploying on Vercel

1. Import the GitHub repository; the defaults (Next.js, `npm run build`) are correct.
2. Add the environment variables above (Production, and Preview if you want).
3. Run `npm run db:migrate` from your machine against the production database before the first deploy.
4. Add your domain, then update `NEXT_PUBLIC_SITE_URL`, `BETTER_AUTH_URL` and the Google redirect URI to match.

## Media

Images and videos in `public/media` come from unpaf.info. Use them only with UNPAF's permission. To re-download: `powershell -ExecutionPolicy Bypass -File scripts/media/fetch-media.ps1` (list in `scripts/media/manifest.txt`).
