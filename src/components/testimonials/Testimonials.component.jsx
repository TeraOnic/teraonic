import { useEffect, useRef, useState } from "react";

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [widgetReady, setWidgetReady] = useState(false);

  // Load Elfsight only when the section approaches the viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const scriptId = "elfsight-platform-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
    // Detect rendered reviews; until then the fallback stays visible.
    // Also restore the pre-existing widget styling, including hiding the
    // "Review us on Google" button inside Elfsight's shadow DOM.
    const check = () => {
      const widget = document.querySelector(".elfsight-app-9ffcdd95-6d23-4c5a-8dfa-53cbeed9adcb");
      if (!widget) return;
      if (widget.children.length > 0) setWidgetReady(true);
      const shadowRoots = [];
      const collect = (node) => {
        if (!node) return;
        if (node.shadowRoot) {
          shadowRoots.push(node.shadowRoot);
          collect(node.shadowRoot);
        }
        if (node.children) Array.from(node.children).forEach(collect);
      };
      collect(widget);
      widget
        .querySelectorAll('[class*="write-review"], [class*="WriteReview"], a[href*="writereview"]')
        .forEach((el) => el.style.setProperty("display", "none", "important"));
      shadowRoots.forEach((root) => {
        let style = root.getElementById("custom-card-contrast-styles");
        if (!style) {
          style = document.createElement("style");
          style.id = "custom-card-contrast-styles";
          root.appendChild(style);
        }
        style.textContent = `
          .es-review-container,
          [class*="Review__ReviewContainer"],
          [class*="ReviewContainer"] {
            background-color: #ffffff !important;
            border: 1px solid rgba(0, 0, 0, 0.08) !important;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.03) !important;
            border-radius: 20px !important;
            transition: transform 0.25s ease, box-shadow 0.25s ease !important;
          }
          .es-review-container:hover,
          [class*="Review__ReviewContainer"]:hover {
            transform: translateY(-4px) !important;
            box-shadow: 0 20px 30px -5px rgba(0, 0, 0, 0.12), 0 10px 15px -5px rgba(0, 0, 0, 0.04) !important;
          }
          /* Hide "Review us on Google" button */
          [class*="write-review"],
          [class*="WriteReview"],
          [class*="header-write-review"],
          [class*="HeaderWriteReview"],
          a[href*="writereview"] {
            display: none !important;
          }
        `;
        root
          .querySelectorAll('[class*="write-review"], [class*="WriteReview"], a[href*="writereview"]')
          .forEach((el) => el.style.setProperty("display", "none", "important"));
      });
    };
    const interval = setInterval(check, 250);
    const timeout = setTimeout(() => clearInterval(interval), 7000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [shouldLoad]);

  return (
    <section ref={sectionRef} className="mb-32 overflow-hidden py-16 relative">
      <div className="text-center mb-16 px-4">
        <p className="text-gray-500 uppercase tracking-[0.2em] mb-2 font-medium">Testimonials</p>
        <h2 className="text-4xl md:text-5xl font-nura text-primary">Client reviews</h2>
        <p className="text-gray-500 mt-4 max-w-lg mx-auto">
          Reviews from clients on Google.
        </p>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        {/* Reserved height prevents layout shift while Elfsight loads. */}
        <div className="min-h-[340px] md:min-h-[300px]">
          {shouldLoad && (
            <div
              className="elfsight-app-9ffcdd95-6d23-4c5a-8dfa-53cbeed9adcb"
              data-elfsight-app-lazy
            ></div>
          )}
          {!widgetReady && (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
              <p className="text-amber-400 text-2xl" aria-hidden="true">★★★★★</p>
              <p className="text-gray-500">5.0 · Google (3 reviews)</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
