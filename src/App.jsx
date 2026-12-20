import "./App.css";
import AppRouter from "./AppRouter";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import ScrollToTop from "./components/ScrollToTop";

const SITE_URL = "https://teraonic.com";

const PAGE_META = {
  "/": {
    title:
      "TeraOnic Software Solutions | Custom Software, Web & Mobile Development",
    description:
      "TeraOnic Software Solutions builds custom software, websites, mobile apps and UI/UX design for growing businesses. Based in Islamabad, Pakistan.",
  },
  "/projects": {
    title: "Our Projects | TeraOnic Software Solutions",
    description:
      "Explore recent software, website and mobile app projects built by TeraOnic Software Solutions.",
  },
  "/about": {
    title: "About Us | TeraOnic Software Solutions",
    description:
      "Meet TeraOnic Software Solutions, an Islamabad-based software studio building custom software, websites, mobile apps and UI/UX design.",
  },
  "/contact": {
    title: "Contact Us | TeraOnic Software Solutions",
    description:
      "Get in touch with TeraOnic Software Solutions in Islamabad to discuss your custom software, website or mobile app project.",
  },
};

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

  useEffect(() => {
    const meta = PAGE_META[location.pathname] || PAGE_META["/"];
    const url = `${SITE_URL}${location.pathname}`;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <AppRouter />
    </>
  );
}

export default App;
