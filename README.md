# naskenhealth.com

Source for [naskenhealth.com](https://www.naskenhealth.com), the website of **Nasken Health**, the healthcare practice of Nasken Inc., Boston.

## What the site covers

- **Services:** health-system readiness review; clinical AI evaluation and monitoring; EHR integration and FHIR engineering; security controls for procurement; part-time technical lead.
- **Work:** [scribecheck](https://github.com/NaskenAI/scribecheck), an open-source, pre-alpha tool that checks AI-written clinical notes against the consultation transcript.
- **In development:** a between-session journaling app and post-discharge risk identification (neither available yet).
- **About:** the founder, Sandesh GV.
- **Contact:** info@nasken.ai, or book a 30-minute call through Calendly.

## Editing

- Links, the contact email, the address and the Calendly URL are defined once in `src/lib/links.ts`. Keep `utm_source=naskenhealth` on the Calendly URL.
- Home-page sections live in `src/components/`, pages in `src/pages/`. `Layout.tsx` wraps every page with the header and footer.
- Routes are in `src/App.tsx` (`AppRoutes`). Redirects are in both `src/App.tsx` and `vercel.json`. When adding a page, also add it to `scripts/prerender.mjs` and `public/sitemap.xml`.
- Colours and type are set in `tailwind.config.ts` and `src/index.css`.
- Each page sets its title, description, canonical URL and Open Graph tags with `<Seo>` (`src/components/Seo.tsx`). `index.html` holds the defaults, which the prerender step replaces per page.

## Stack

|           |                                                                  |
| --------- | ---------------------------------------------------------------- |
| Build     | Vite 7                                                           |
| Language  | TypeScript 5.9, `strict` enabled                                 |
| UI        | React 18, Tailwind CSS 3.4                                       |
| Routing   | react-router-dom 7 (`BrowserRouter`)                             |
| Head tags | react-helmet-async 3                                             |
| Icons     | lucide-react                                                     |
| Lint      | ESLint 9 flat config, typescript-eslint, react-hooks, jsx-a11y   |
| Format    | Prettier 3                                                       |
| Hosting   | Vercel, static prerendered pages (plus an unused `api/` handler) |

The site uses the system font stack and Lucide icons (ISC licence).

## Running locally

Node 22 is required; the version is pinned in both `.nvmrc` and `engines`.

```sh
nvm use            # reads .nvmrc
npm ci
npm run dev        # http://localhost:8080
```

## Scripts

| Script                 | What it does                    |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Vite dev server on port 8080    |
| `npm run build`        | Production build to `dist/`     |
| `npm run preview`      | Serve the built output          |
| `npm run typecheck`    | `tsc -b --noEmit`               |
| `npm run lint`         | ESLint over the repo            |
| `npm run format`       | Rewrite files with Prettier     |
| `npm run format:check` | Fail if anything is unformatted |

## Environment variables

`api/contact.ts` and `.env.example` (`RESEND_API_KEY`, `CONTACT_TO`) are kept
from earlier work, but no page on the site currently sends a form to the
endpoint. Contact is by email (info@nasken.ai) or the Calendly link.

## Routes

| Route      | Page             |
| ---------- | ---------------- |
| `/`        | Home             |
| `/about`   | About            |
| `/contact` | Contact          |
| `/privacy` | Privacy Policy   |
| `/terms`   | Terms of Service |

Permanent (308) redirects in `vercel.json`, mirrored in `src/App.tsx`:
`/team`, `/careers` and `/news/nvidia-inception` go to `/about`;
`/fellowships` goes to `/`. Any other URL returns HTTP 404 with the site's
404 page (`noindex`).

## CI

`.github/workflows/ci.yml` runs on every pull request to `main` and on pushes
to `main`: `npm ci`, then typecheck, lint, format check and build. It uses the
Node version from `.nvmrc`.

## Deployment

Vercel builds from `main` and deploys to `www.naskenhealth.com`.

`vercel.json` holds the redirects above and the security headers: HSTS,
`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
`Permissions-Policy`, and a Content-Security-Policy in **report-only** mode.
There is no SPA rewrite: every route is a prerendered file, and Vercel serves
`dist/404.html` with status 404 for anything else.

## Prerendering

`npm run build` builds the client bundle, builds an SSR bundle from
`src/entry-server.tsx`, then runs `scripts/prerender.mjs`. That renders each
route to `dist/<route>/index.html` and the 404 page to `dist/404.html`, so
crawlers and link previews (LinkedIn, WhatsApp, Slack) see each page's own
content and head tags without running JavaScript.

The prerender drops the `<title>` and every `data-rh="true"` tag from the
`index.html` defaults and inserts the route's own tags from
`src/components/Seo.tsx`, so each page has exactly one of each.

The route list in `scripts/prerender.mjs` must be kept in sync with
`AppRoutes` in `src/App.tsx` and with `public/sitemap.xml`.

## Licence

See [LICENSE](./LICENSE).
