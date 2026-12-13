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

## Adding people

Everyone is in **`src/data/leadership.ts`**, in one list per group (following *UNPAFLK – Board and Executive Responsibilities*):

| List | Shown with | ID series |
| --- | --- | --- |
| President, Secretary-General, Finance Directors | photo + QR | `BD` |
| Vice President, Deputy Secretary, Finance Officer, National Executive Director | photo + QR | `EL` |
| Department directors (`role: "director"` or `"deputy"`, plus `department`) | photo + QR | `DD` |
| Provincial coordinators (`province`) | QR only | `PC` |
| District team (`district`, `role`: coordinator, secretary, finance, programme, volunteer) | QR only | `DC` |
| Members (verifiable by ID, not listed) | QR only | `MB` |
| Peace Ambassadors | photo + QR | `PA` |

Examples:

```ts
{ id: "UNPAFLK/EL/2026/001", name: "Full Name", photo: "/media/people/full-name.jpg" },
{ id: "UNPAFLK/DD/2026/001", name: "Full Name", department: "youth", role: "deputy", photo: "/media/people/full-name.jpg" },
{ id: "UNPAFLK/DC/2026/001", name: "Full Name", district: "kandy", role: "secretary" },
```

Every list can hold any number of people. Their card, QR code and verification page appear automatically; empty positions show "To be appointed".

- **ID format:** `UNPAFLK/<series>/<year>/<number>`. Never reuse an ID.
- **Photos:** portrait, at least 600 px wide, in `public/media/people/`.
- **When someone leaves:** set `status: "expired"` (or `"revoked"`) instead of deleting them, so their old QR code shows the card is no longer valid.
- **QR for printing:** click the person's card, then **Download QR code** (1024 px PNG). Set `NEXT_PUBLIC_SITE_URL` to the real domain first; the QR encodes that address.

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
