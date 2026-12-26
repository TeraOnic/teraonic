import "./App.css";
import AppRouter from "./AppRouter";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";

// Read before React mounts. Static pages already include their complete head.
const initialPath = typeof document !== "undefined" && document.getElementById("root")?.hasChildNodes()
  ? window.location.pathname
  : null;

// Keep the visual loader decorative without NProgress's invalid ARIA roles.
NProgress.configure({
  barSelector: ".bar",
  spinnerSelector: ".spinner",
  template: '<div class="bar" aria-hidden="true"><div class="peg"></div></div><div class="spinner" aria-hidden="true"><div class="spinner-icon"></div></div>',
});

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

  const headPath = useRef(initialPath);
  useEffect(() => {
    if (headPath.current === location.pathname) return;
    let active = true;
    import("./updateHead.js").then(({ updateHead }) => {
      if (!active) return;
      updateHead(location.pathname);
      headPath.current = location.pathname;
    });
    return () => { active = false; };
  }, [location.pathname]);

  return (
    <>
      <AppRouter />
    </>
  );
}

export default App;
