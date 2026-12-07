/**
 * Post-build prerender.
 *
 * The site is client-rendered, so crawlers and link unfurlers that do not run
 * JavaScript (LinkedIn, WhatsApp, Slack) would otherwise see only the static
 * fallback in index.html for every URL. This renders each route to HTML at
 * build time and writes it to dist/<route>/index.html, so the served HTML for
 * each route carries that route's own content and its own head tags.
 *
 * Run automatically by `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url)) + "/..";
const dist = path.join(root, "dist");

const { render } = await import(path.join(root, "dist-ssr/entry-server.js"));

// Kept in sync with the route table in src/App.tsx. Each route is written to
// dist/<route>/index.html. The 404 page is rendered once more to dist/404.html,
// which Vercel serves with HTTP 404 for any URL that matches no file.
const routes = ["/", "/about", "/contact", "/privacy", "/terms"];
const notFoundRoute = "/__not-found__";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// Route-level tags replace the index.html defaults: drop the <title> and every
// tag marked data-rh="true" (the set Seo.tsx manages), then add the route's own.
const withHead = (page, head) =>
  page
    .replace(/\n\s*<title>[\s\S]*?<\/title>/, "")
    .replace(/\n\s*<(?:meta|link)\b[^>]*\bdata-rh="true"[^>]*>/g, "")
    .replace("</head>", `  ${head}\n  </head>`);

for (const route of routes) {
  const { html, head } = await render(route);

  let page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  page = withHead(page, head);

  const outDir = route === "/" ? dist : path.join(dist, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), page);
  console.log(
    `  prerendered ${route.padEnd(26)} -> ${path.relative(root, path.join(outDir, "index.html"))}`
  );
}

{
  const { html, head } = await render(notFoundRoute);
  const page = withHead(
    template.replace('<div id="root"></div>', `<div id="root">${html}</div>`),
    head
  );
  fs.writeFileSync(path.join(dist, "404.html"), page);
  console.log(`  prerendered ${"(404)".padEnd(26)} -> dist/404.html`);
}

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerendered ${routes.length} routes and the 404 page`);
