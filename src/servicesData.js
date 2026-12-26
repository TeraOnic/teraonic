import {
  LuMonitor,
  LuBriefcase,
  LuFolderOpen,
  LuMessageSquare,
  LuLayoutDashboard,
  LuSearch,
  LuShieldCheck,
  LuMessagesSquare,
  LuClipboardList,
  LuCompass,
  LuWallet,
  LuCode,
} from "react-icons/lu";

// Only these service detail pages generate routes and metadata.
export const services = [
  {
    slug: "web-development",
    number: "01",
    title: "Web Development & Design",
    shortTitle: "Web Development",
    icon: LuMonitor,
    description: "Custom websites that make it easy to contact you.",
    hero: "Websites that turn visitors into enquiries.",
    heroSub:
      "Designed and built around one job: making it easy to understand what you do and contact you.",
    seoTitle: "Web Development & Design Services | TeraOnic",
    seoDescription:
      "Websites for law firms, built around practice areas and consultation requests. Free homepage mockup and fixed quote before you commit.",
    serviceType: "Web development and design",
    chips: ["Responsive", "SEO-ready", "Fast loading", "You own it"],
    whoFor: ["A new law firm website", "A redesign of a site that gets few enquiries", "A custom client intake form"],
    problems: [
      { problem: "Visitors leave without contacting you", response: "Clear offer, proof and one obvious next step." },
      { problem: "Your site looks dated on mobile", response: "Mobile-first design, tested at real sizes." },
      { problem: "Google can't read your pages properly", response: "Clean structure, titles and meta per page." },
    ],
    included: [
      { icon: LuLayoutDashboard, label: "Custom design", text: "Designed for your brand." },
      { icon: LuCode, label: "Clean build", text: "Modern React, easy to maintain." },
      { icon: LuSearch, label: "SEO-ready", text: "Titles, meta and structure per page." },
      { icon: LuShieldCheck, label: "Launch + handover", text: "Domain, hosting and code in your name." },
    ],
    examples: ["Business websites", "Landing pages", "Client portals", "Dashboards", "Enquiry systems", "Redesigns"],
    process: [
      { step: "Message", text: "Tell us what you want your website to do." },
      { step: "Design", text: "You approve the homepage direction first." },
      { step: "Build", text: "Regular preview links as pages come together." },
      { step: "Launch", text: "Go live, with everything handed over." },
    ],
    costDrivers: ["Pages & features", "Design complexity", "Integrations", "Content readiness"],
    relatedCategories: ["Web Development", "UI/UX Design", "Re-Design"],
    faqs: [
      {
        question: "Do I need a redesign or a rebuild?",
        answer: "We review what you have first and recommend the smaller job that fixes the problem.",
      },
      {
        question: "Who owns the website and domain?",
        answer: "You do. We hand over the code, domain and accounts at launch.",
      },
      {
        question: "How is the price decided?",
        answer: "Written scope first, then an agreed quote before work starts. The price does not change by the hour.",
      },
    ],
  },
  {
    slug: "legal-practice-management",
    number: "02",
    title: "Legal Practice Management",
    icon: LuBriefcase,
    description: "Custom software for case files, deadlines and payment follow-ups.",
    hero: "Your practice, wherever you are.",
    heroSub: "We build legal practice management software around your firm. Check a case from court, find the latest document or see which payments need a follow-up, all from your phone’s browser.",
    seoTitle: "Custom Legal Practice Management Software | TeraOnic",
    seoDescription: "Manage cases, digital files and overdue payments on your phone or computer with custom legal practice management software tailored to your firm.",
    serviceType: "Custom legal practice management software",
    chips: ["Built for your firm", "Phone and desktop", "Your workflow"],
    whoFor: ["Keep up with cases between hearings", "Find files by client or matter", "See overdue payments at a glance"],
    included: [
      { icon: LuClipboardList, label: "Case history", text: "Bring notes, dates and assignments together. Open a matter to see what happened last and what needs attention." },
      { icon: LuFolderOpen, label: "Digital files", text: "Organize drafts and signed copies by case. Decide which team members should have access to each file." },
      { icon: LuWallet, label: "Payment tracking", text: "Record payment plans, partial payments and due dates. See what’s outstanding without going through old messages." },
      { icon: LuMessagesSquare, label: "Follow-up reminders", text: "Give each overdue payment an owner. Log calls, note promises to pay and set a date to check back." },
    ],
    process: [
      { step: "Your routine", text: "Walk us through a typical matter using fictional examples." },
      { step: "Your screens", text: "Choose the fields, reminders and permissions your team needs." },
      { step: "Build and test", text: "Try the workflow on your phone and computer using sample data." },
      { step: "Handover", text: "Review the finished system with us and receive your code and accounts." },
    ],
    faqs: [
      {
        question: "Can we start with payment follow-ups alone?",
        answer: "Yes. We can start with a list of balances and due dates, plus a record of the last reminder and who should follow up next. Add case management when you need it.",
      },
      {
        question: "Can the system match how we already organize files?",
        answer: "Yes. We’ll plan the case numbers, folders and search fields around your existing process. We can review any migration needs separately.",
      },
      {
        question: "Do I need to install anything on my phone?",
        answer: "We can build a browser-based system that works on your phone and computer. You can check updates wherever you have an internet connection.",
      },
      {
        question: "What do you need for the first conversation?",
        answer: "Describe the task you want to simplify using a fictional case. Please leave out client names, documents and payment records.",
      },
    ],
  },
  {
    slug: "consultation",
    number: "03",
    title: "Consultation",
    shortTitle: "Consultation",
    icon: LuMessageSquare,
    description: "Talk through what to build, before you commit.",
    hero: "Start with a message, not a sales call.",
    heroSub:
      "Talk through your website or software needs with us for free. No commitment.",
    seoTitle: "Free Software Consultation | TeraOnic",
    seoDescription:
      "Not sure what to build or what it should cost? Message TeraOnic for a free consultation. Get a fixed price in writing before you commit.",
    serviceType: "Software consultation",
    chips: ["Free", "No booking", "No obligation"],
    whoFor: ["An idea you're not sure how to scope", "A website or practice system to review", "A quote you want checked"],
    problems: [
      { problem: "Quotes that don't match each other", response: "We explain what drives the difference." },
      { problem: "Not sure what to build first", response: "A smallest-useful-first-version plan." },
      { problem: "Worried about committing too early", response: "Written scope and quote before any commitment." },
    ],
    included: [
      { icon: LuCompass, label: "Scope advice", text: "What to build, and what to skip." },
      { icon: LuCode, label: "Tech choices", text: "Plain-language options, with trade-offs." },
      { icon: LuWallet, label: "Cost drivers", text: "What makes it cost more or less." },
      { icon: LuMessagesSquare, label: "Fit check", text: "If we're not right for it, we'll say so." },
    ],
    examples: ["Idea review", "Existing site review", "Case tracking", "Quote review", "Redesign advice", "Payment follow-ups"],
    process: [
      { step: "Message", text: "Goal, audience, must-haves, timeline." },
      { step: "Reply", text: "We suggest what to build first." },
      { step: "Scope", text: "Written scope if it's a fit." },
      { step: "Decide", text: "Agreed quote. You decide, no pressure." },
    ],
    costDrivers: ["Scope size", "Features", "Integrations", "Timeline"],
    relatedCategories: [],
    faqs: [
      {
        question: "Is the consultation really free?",
        answer: "Yes. Message us and we will reply with the next steps. You do not have to continue.",
      },
      {
        question: "Do we need a call?",
        answer: "No booking needed. We start by message and agree a call time only if useful.",
      },
      {
        question: "What if you're not the right fit?",
        answer: "We'll tell you, and point you in a better direction where we can.",
      },
    ],
  },
];

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);

export const servicesIndexFaqs = [
  {
    question: "Do I need a completely new website?",
    answer: "Sometimes updating existing pages, improving navigation or replacing a difficult contact form is enough. We review the current website before recommending a rebuild.",
  },
  {
    question: "Can you work with my existing website?",
    answer: "Yes, depending on its platform, condition and the access available. We’ll explain what can be changed before work begins.",
  },
  {
    question: "Can I start with a website and add an intake system later?",
    answer: "Yes. We can start with a simple inquiry form and introduce routing, follow-up tools or integrations as your requirements develop.",
  },
  {
    question: "Can I manage cases from my phone?",
    answer: "Yes. We can build your practice management system to work in a phone browser, so you can open case files and check deadlines away from your desk.",
  },
  {
    question: "Can you help with website content?",
    answer: "We can organize your pages and help present your services in clear language. Your firm reviews and approves all legal information before publication.",
  },
  {
    question: "Can the system help us follow up on late payments?",
    answer: "Yes. We can track installments, show the remaining balance and flag missed due dates. Each follow-up can have an assigned person, a reminder date and a record of the last conversation.",
  },
  {
    question: "What should I send for a free consultation?",
    answer: "Your website address, if you have one, a short description of your practice and what you’d like to improve. Please leave out confidential client information.",
  },
];
