import { getSeo, socialImageTags } from "./seo.js";

function setMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

export function updateHead(pathname) {
  const seo = getSeo(pathname);
  document.title = seo.title;
  setMeta('meta[name="robots"]', "content", seo.robots);
  setMeta('meta[name="description"]', "content", seo.description);
  setMeta('link[rel="canonical"]', "href", seo.canonical);
  setMeta('meta[property="og:title"]', "content", seo.title);
  setMeta('meta[property="og:description"]', "content", seo.description);
  setMeta('meta[property="og:url"]', "content", seo.canonical);
  setMeta('meta[name="twitter:title"]', "content", seo.title);
  setMeta('meta[name="twitter:description"]', "content", seo.description);

  for (const [tag, value] of Object.entries(socialImageTags(seo.pathname))) {
    const attr = tag.startsWith("og:") ? "property" : "name";
    setMeta(`meta[${attr}="${tag}"]`, "content", value);
  }

  document
    .head
    .querySelectorAll("script[data-route-jsonld]")
    .forEach((node) => node.remove());
  seo.jsonLd.forEach((data) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.routeJsonld = "true";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  });
}
