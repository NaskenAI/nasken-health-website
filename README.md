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
- Home-page sections live in `src/components/`, pages in `src/pages/`, and routes and redirects in `src/App.tsx` and `vercel.json`.
- Page-level meta tags are in `index.html` and each page's `<Helmet>` block. Update `public/sitemap.xml` when adding or removing a page.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev     # http://localhost:8080
npm run build   # production build in dist/
npm run lint
```

Built with Vite, React, TypeScript and Tailwind CSS. Deployed on Vercel.
