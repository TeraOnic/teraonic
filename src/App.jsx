import "./App.css";
import AppRouter from "./AppRouter";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import ScrollToTop from "./components/ScrollToTop";
import { getSeo } from "./seo.js";

function setMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

function App() {
  const location = useLocation();

  useEffect(() => {
    NProgress.start();
    const timer = setTimeout(() => {
      NProgress.done();
    }, 500);

    return () => {
      clearTimeout(timer);
      NProgress.done();
    };
  }, [location]);

  // Keep head in sync on client-side navigation. Prerendered HTML already
  // carries the correct head per route (see prerender.mjs + seo.js).
  useEffect(() => {
    const seo = getSeo(location.pathname);
    document.title = seo.title;
    setMeta('meta[name="robots"]', "content", seo.robots);
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('link[rel="canonical"]', "href", seo.canonical);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[property="og:url"]', "content", seo.canonical);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="twitter:description"]', "content", seo.description);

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
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <AppRouter />
    </>
  );
}

export default App;
