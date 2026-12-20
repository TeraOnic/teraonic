import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";
import { getSeo } from "./seo.js";

// Build-time prerender entry (see prerender.mjs). Renders the full page
// HTML for a route so crawlers/no-JS visitors get real content, not a shell.
export function render(url) {
  const html = renderToString(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
  return { html, seo: getSeo(url) };
}
