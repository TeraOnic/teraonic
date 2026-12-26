import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (!target) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (target.id === "inquiry") {
      (target.querySelector("input[autocomplete=name]") || target.querySelector("h1") || target).focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
      return;
    }
    if (target.tagName === "DETAILS") target.open = true;
    const focus = target.matches("details, #consultation")
      ? target.querySelector("summary, input[type=email], button") || target
      : target;
    focus.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }, [pathname, hash, key]);
  return null;
}
