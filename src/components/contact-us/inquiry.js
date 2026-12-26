export function validateField(field) {
  const value = field.value.trim();
  if (field.required && !value) return "Please fill in this field.";
  if (field.validity.typeMismatch) return "Enter a valid email address.";
  // The SEO check also accepts a firm name in this field.
  if (field.name === "Website" && field.required) {
    const hint = "Enter a website address such as yourfirm.com.";
    if (value.includes("://") && !/^https?:\/\//i.test(value)) return hint;
    try {
      const url = new URL(/^https?:\/\//i.test(value) ? value : "https://" + value);
      if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]+$/i.test(url.hostname) || url.username || url.password) return hint;
    } catch {
      return hint;
    }
  }
  return "";
}

// Static previews have no submission handler. Never count a fallback HTML page as a lead.
export function deliveryError(request) {
  if (["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)) {
    return "This local preview couldn’t confirm delivery. Test the form on Netlify after deployment.";
  }
  return "We couldn’t confirm " + request + ".";
}

export async function sendInquiry(data) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data).toString(),
      redirect: "manual",
      signal: controller.signal,
    });
    if (!response.ok || /Page Not Found|id=["']root["']/i.test(await response.text())) {
      throw new Error("Unexpected form response");
    }
  } finally {
    clearTimeout(timer);
  }
}
