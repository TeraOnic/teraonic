import EmailRequest from "../EmailRequest";

const consultation = <>Get a free consultation <span className="lg:block">by email.</span></>;
const closingCopy = {
  "/about": {
    title: "Talk with Muhammad about your practice",
    intro: "Leave your email and tell us about your project when we write back.",
    note: "Free consultation. No commitment.",
  },
  "/services/legal-practice-management": {
    title: "Walk us through one task",
    intro: "Leave your email. We’ll help you weigh a change to your current tools against building custom software.",
    note: "Free consultation. No commitment. Keep client details private.",
  },
  "/services/law-firm-seo": {
    title: "Check your firm’s local visibility",
    intro: "Leave your email. We’ll ask where you practice and send you three ways to improve your local visibility.",
    note: "Free SEO check. No call required. No commitment.",
  },
  "/services/law-firm-website-redesign": {
    title: "Get a second opinion on your site",
    intro: "Leave your email. We’ll ask for your website address, then explain what we’d change and what we’d keep.",
    note: "Free website review. No call required. No commitment.",
  },
  "/law-firm-website-design": {
    title: "Preview your firm’s homepage",
    intro: "Leave your email. We’ll get in touch to learn about your practice and discuss your free homepage mockup.",
    note: "No payment. No commitment.",
  },
  "/law-firm-website-cost": {
    title: "Get a fixed quote for your website",
    intro: "Leave your email. We’ll ask about the pages and features your firm needs before preparing a fixed quote.",
    note: "Free consultation. No commitment.",
  },
  "/services": {
    intro: "Leave your email. When we reach out, tell us what you need and we’ll help you choose where to start.",
  },
};

export default function PlaceOrderCard({ path }) {
  const { title = consultation, intro, note = "No call required. No commitment." } = closingCopy[path] ?? {
    intro: "We’ll help you decide what to improve first, from your website to the way you track payments.",
  };
  return (
    <section id="consultation" tabIndex={-1} className="bg-[#f3f4f6]" aria-labelledby="consultation-heading">
      <div
        className="rounded-b-[36px] lg:rounded-b-[50px] bg-primary text-white px-4 py-9 lg:py-16"
      >
        <div className="relative isolate overflow-hidden rounded-3xl sm:rounded-4xl bg-secondary max-w-5xl mx-auto px-5 py-8 sm:p-12 lg:p-16">
          <span aria-hidden="true" className="consultation-rings" />
          <h2 id="consultation-heading" className="font-nura text-3xl sm:text-4xl lg:text-5xl max-w-2xl leading-tight">
            {title}
          </h2>
          <p className="mt-4 mb-7 max-w-lg leading-relaxed sm:text-lg">{intro}</p>
          <EmailRequest source="closing" />
          <p className="mt-4 text-sm">{note}</p>
        </div>
      </div>
    </section>
  );
}
