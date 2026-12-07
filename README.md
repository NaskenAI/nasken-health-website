# naskenhealth.com

Source for [naskenhealth.com](https://www.naskenhealth.com), the website of **Nasken Health**, the healthcare practice of Nasken Inc., Boston. For Nasken's work outside healthcare, see [nasken.ai](https://www.nasken.ai) (a separate site, not in this repo).

## What the site covers

- **Services:** technical assessment for digital health teams; healthcare data and FHIR engineering; clinical AI evaluation.
- **Work:** [scribecheck](https://github.com/NaskenAI/scribecheck), an open-source, pre-alpha tool that checks AI-written clinical notes against the consultation transcript.
- **In development:** a between-session journaling app (not yet available).
- **About:** the founder, Sandesh GV.
- **Contact:** info@nasken.ai, or book a 30-minute call through Calendly.

## Editing

- Links, the contact email, the address and the Calendly URL are defined once in `src/lib/links.ts`. Keep `utm_source=naskenhealth` on the Calendly URL.
- Home-page sections live in `src/components/`, pages in `src/pages/`. `Layout.tsx` wraps every page with the header and footer.
- Routes and redirects are in `src/App.tsx` and, for the server, `vercel.json`. `vercel.json` lists the app's routes explicitly so unknown URLs return HTTP 404 (rendered by the app's 404 page); add new routes to both files.
- Colours and type are set in `tailwind.config.ts` and `src/index.css`.
- Each page sets its title, description, canonical URL and Open Graph tags with `<Seo>` (`src/components/Seo.tsx`). `index.html` holds the defaults for crawlers that don't run JavaScript. Update `public/sitemap.xml` when adding or removing a page.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev     # http://localhost:8080
npm run build   # production build in dist/
npm run lint
```

Built with Vite, React, TypeScript and Tailwind CSS, using the system font stack and Lucide icons (ISC licence). Deployed on Vercel.
