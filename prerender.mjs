// Static prerender for the Vite SPA — no framework migration needed.
//
// `npm run build` now runs:
//   1. vite build                              -> dist/ (client bundle + shell)
//   2. vite build --ssr src/entry-server.jsx   -> dist-ssr/ (server bundle)
//   3. node prerender.mjs                      -> one real HTML file per route
//
// Each generated file contains the full page text and the correct
// title/meta/canonical/OG/JSON-LD for that route, so Google (and any
// no-JS visitor) sees whole pages instead of a JS shell with homepage head.
// Netlify serves these static files before the _redirects SPA fallback;
// unknown URLs fall through to dist/404.html with a real 404 status.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { render } from "./dist-ssr/entry-server.js";
import { PRERENDER_ROUTES, socialImageTags } from "./src/seo.js";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function setAttr(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: head pattern not found: ${pattern}`);
  return html.replace(pattern, `$1${escapeAttr(value)}$2`);
}

async function buildPage(url) {
  const { html, seo } = await render(url);
  let page = template;

  page = page.replace(/<title>.*?<\/title>/, `<title>${escapeText(seo.title)}</title>`);
  page = setAttr(page, /(<meta name="description" content=")[^"]*(")/, seo.description);
  page = setAttr(page, /(<meta name="robots" content=")[^"]*(")/, seo.robots);
  page = setAttr(page, /(<link rel="canonical" href=")[^"]*(")/, seo.canonical);
  page = setAttr(page, /(<meta property="og:title" content=")[^"]*(")/, seo.title);
  page = setAttr(page, /(<meta property="og:description" content=")[^"]*(")/, seo.description);
  page = setAttr(page, /(<meta property="og:url" content=")[^"]*(")/, seo.canonical);
  page = setAttr(page, /(<meta name="twitter:title" content=")[^"]*(")/, seo.title);
  page = setAttr(page, /(<meta name="twitter:description" content=")[^"]*(")/, seo.description);

  for (const [tag, value] of Object.entries(socialImageTags(seo.pathname))) {
    const attr = tag.startsWith("og:") ? "property" : "name";
    page = setAttr(page, new RegExp(`(<meta ${attr}="${tag}" content=")[^"]*(")`), value);
  }

  if (seo.jsonLd.length > 0) {
    const scripts = seo.jsonLd
      .map(
        (data) =>
          `  <script type="application/ld+json" data-route-jsonld="true">${JSON.stringify(data)}</script>`,
      )
      .join("\n");
    page = page.replace("</head>", `${scripts}\n</head>`);
  }

  if (!page.includes('<div id="root"></div>')) {
    throw new Error("prerender: <div id=\"root\"></div> not found in dist/index.html");
  }
  page = page.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return page;
}

for (const route of PRERENDER_ROUTES) {
  const page = await buildPage(route);
  const outFile =
    route === "/" ? join(dist, "index.html") : join(dist, route.slice(1), "index.html");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, page);
  console.log(`prerendered ${route} -> ${outFile.replace(root, ".")}`);
}

// Real 404 page (Netlify serves dist/404.html with HTTP 404 for unknown URLs
// once the catch-all SPA rewrite no longer shadows it — see public/_redirects).
writeFileSync(join(dist, "404.html"), await buildPage("/404"));
console.log("prerendered /404.html");
