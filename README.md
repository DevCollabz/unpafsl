# UNPAF Sri Lanka

Website of the U.N. Peace Ambassador Foundation, Sri Lanka chapter. Next.js 16, TypeScript, Tailwind CSS 4, next-intl (English, Sinhala, Tamil). No database and no login: all content lives in files in this repository.

## Run locally

```bash
npm ci
cp .env.example .env.local   # optional, only needed for sending forms by email
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint`, `npm run typecheck`, `npm test` | ESLint, TypeScript, unit tests |
| `npm run i18n:check` | Checks that `si.json` and `ta.json` have the same keys as `en.json` |

## Pages

| Menu | Content |
| --- | --- |
| About → Overview | Who we are, Board of Directors, SDGs |
| About → Governing body | Board of Directors (President, Secretary-General, Finance Directors) and Executive Leadership (Vice President, Deputy Secretary, Finance Officer, National Executive Director) |
| About → Directors & Coordinators | Director and Deputy Director of each department, Provincial Coordinators, District Coordinators (5 roles per district) |
| Ambassadors | Sri Lanka's Peace Ambassadors and how they are appointed |
| Programmes | The 15 departments, each with its own page, and the Youth Leadership Program |
| News & Events, Gallery, Contact | As named |
| Get involved | Become a member, partner with us, volunteer (forms) |
| /verify | Opened by the QR code on an ID card; also lets anyone type an ID |

## Officials, IDs and QR codes

Every position in *UNPAFLK – Board and Executive Responsibilities* has a **fixed ID and QR code**, whether or not someone holds it. When a person changes, only the name and photo change; the ID and the printed QR code stay the same.

| Positions | IDs | Shown with |
| --- | --- | --- |
| President, Secretary-General, 2 Finance Directors | `UNPAFLK/BD/001`–`004` | photo + QR |
| Vice President, Deputy Secretary, Finance Officer, National Executive Director | `UNPAFLK/EL/001`–`004` | photo + QR |
| Director and Deputy Director of each of the 15 departments | `UNPAFLK/DD/<dept 01–15><1 Director, 2 Deputy>`, e.g. `DD/061` | photo + QR |
| Provincial Coordinator per province | `UNPAFLK/PC/<province 01–09><seat>`, e.g. `PC/011` Western | QR only |
| 5 district roles in each of the 25 districts | `UNPAFLK/DC/<district 01–25><role 1–5>`, e.g. `DC/042` Kandy Secretary | QR only |
| Peace Ambassadors, Members | `UNPAFLK/PA/001`, `UNPAFLK/MB/0001`… (numbered as appointed) | photo + QR / QR only |

The full list (172 positions) is produced by `npm run qr:export` in `qr-codes/index.csv`. Seat numbers are defined in `src/data/leadership.ts`; to add a seat (e.g. a third Finance Director), raise the count in `SEATS`. Existing IDs never change.

### How the database is used

- **Neon (Postgres)** holds one table, `officials`: one row per position with the holder's name, credentials, photo URL, term and status.
- **`src/data/officials.ts`** is where you write the details. **`npm run db:seed`** copies that file into Neon (creating the table on the first run). Run it whenever you change the file; it is safe to repeat.
- **The website reads Neon** and refreshes officials pages every 60 seconds, so changes appear within about a minute **without redeploying**.
- Without `DATABASE_URL` (e.g. local development), the site reads `src/data/officials.ts` directly.
- If the database cannot be reached, pages keep showing the last good version.

### Setting up Neon

1. In the Neon console, open your project → **Connect** → copy the connection string (`postgresql://…@….neon.tech/neondb?sslmode=require`).
2. Put it in `.env.local` (never commit it):

   ```
   DATABASE_URL=postgresql://user:password@ep-xxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
3. Run `npm run db:seed`. It prints how many positions were written.
4. In **Vercel → Project → Settings → Environment Variables**, add the same `DATABASE_URL` and redeploy once.

### Appointing or replacing someone

1. Upload the photo to **Cloudinary** (Media Library → Upload). Open it, copy the URL, and add `c_fill,g_face,w_600,h_750/` after `/upload/` so every photo is cropped to the same portrait size, e.g.
   `https://res.cloudinary.com/<cloud>/image/upload/c_fill,g_face,w_600,h_750/v1712/unpaf/full-name.jpg`
2. In `src/data/officials.ts`, fill in the position's entry:

   ```ts
   "UNPAFLK/EL/001": { name: "Full Name", credentials: "Ph.D", photo: "https://res.cloudinary.com/…" },
   "UNPAFLK/DC/042": { name: "Full Name" },  // coordinators: no photo
   ```
3. Run `npm run db:seed`.

To suspend or end an appointment, set `status: "suspended"`, `"revoked"` or `"expired"`; the person's QR code then shows that. Removing the entry makes the position vacant again.

### Printing QR codes

1. Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the real domain (e.g. `https://www.unpafsl.lk`). The QR codes encode this address.
2. Run `npm run qr:export`. It writes a 1024 px PNG for every position to `qr-codes/`, named by ID, plus `index.csv` listing each ID, position, holder and link.

A single QR code can also be downloaded from the person's card on the site (click the card → **Download QR code**).

## Other content

- **News or event:** add an entry to `src/data/news.ts` and its text under `news.items.<slug>` in all three `messages/*.json`. Add `department: "<id>"` to show it on that department's page.
- **Gallery album:** photos in `public/media/gallery/<id>/01.jpg, 02.jpg…`, an entry in `src/data/gallery.ts`, and its title under `gallery.albums.<id>`.
- **Text in any language:** `messages/en.json`, `si.json`, `ta.json`. Run `npm run i18n:check` afterwards.
- **Contact details:** `src/data/site.ts` (`email` is still a placeholder) and the `contact.pending*` texts.

## Forms

Join, Partner and Contact are defined in `src/lib/forms/definitions.ts` and validated the same way in the browser and on the server (Sri Lankan phone numbers, NIC/passport, district ↔ province). Submissions are emailed to `FORMS_TO` through [Resend](https://resend.com):

1. In Resend, verify your domain and create an API key.
2. Set `RESEND_API_KEY`, `EMAIL_FROM` (an address on that domain) and `FORMS_TO` (the inbox).

Until then, the forms ask people to email `site.email` instead.

## Deploying on Vercel

1. Import the GitHub repository (defaults are correct).
2. Add `NEXT_PUBLIC_SITE_URL` and the three email variables.
3. Add your domain.

## Media

Images and videos in `public/media` come from unpaf.info. Use them only with UNPAF's permission. To re-download: `powershell -ExecutionPolicy Bypass -File scripts/media/fetch-media.ps1`.
