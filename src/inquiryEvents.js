// Only send known event names and page/placement labels, never field values or link URLs.
export function trackInquiry(event, page, kind, placement) {
  try {
    window.dataLayer?.push({ event, source_page: page, inquiry_type: kind, placement });
  } catch {
    // A tracking failure must not change a submission's delivery status.
  }
}

export const requestEvents = {
  homepage: "mockup_request",
  bilingual: "mockup_request",
  redesign: "mockup_request",
  review: "website_review_request",
  seo: "seo_check_request",
  software: "software_inquiry",
};

export function trackDirectClick(event, page) {
  const anchor = event.target.closest("a");
  if (!anchor) return;
  const href = anchor.getAttribute("href") || "";
  const placement = anchor.closest("footer") ? "footer" : anchor.closest("nav") ? "navigation"
    : anchor.closest("main") ? "page" : "widget";
  if (href.startsWith("mailto:")) trackInquiry("email_click", page, "email", placement);
  if (href.startsWith("tel:")) trackInquiry("phone_click", page, "phone", placement);
  if (href.startsWith("https://wa.me/")) trackInquiry("whatsapp_click", page, "whatsapp", placement);
}
