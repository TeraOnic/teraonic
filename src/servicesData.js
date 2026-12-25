import {
  LuMonitor,
  LuSmartphone,
  LuBot,
  LuMessageSquare,
  LuLayoutDashboard,
  LuSearch,
  LuShieldCheck,
  LuDatabase,
  LuWorkflow,
  LuMessagesSquare,
  LuClipboardList,
  LuCompass,
  LuWallet,
  LuCode,
} from "react-icons/lu";

// Single source of truth for services: home cards, /services index,
// /services/:slug detail pages, SEO meta and JSON-LD all read from here.
// Exactly the four services already offered on the homepage.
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
      "Custom business websites and web apps, designed around enquiries and built to load fast. Free homepage mockup and fixed quote before you commit.",
    serviceType: "Web development and design",
    chips: ["Responsive", "SEO-ready", "Fast loading", "You own it"],
    whoFor: ["A new business website", "A redesign of a site that gets few enquiries", "A web app, portal or dashboard"],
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
      { step: "Message", text: "Tell us the goal. Reply within one business day." },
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
    slug: "app-development",
    number: "02",
    title: "App Development",
    shortTitle: "App Development",
    icon: LuSmartphone,
    description: "Cross-platform apps built around your core workflow.",
    hero: "One app for iOS and Android, built around your workflow.",
    heroSub:
      "From first version to store launch. We keep the scope tight, so you ship the core features before the extras.",
    seoTitle: "Mobile App Development Services | TeraOnic",
    seoDescription:
      "iOS and Android apps from one codebase, scoped to the core workflow first. Free consultation, written scope and a fixed quote before building starts.",
    serviceType: "Mobile app development",
    chips: ["iOS + Android", "One codebase", "Store-ready", "You own it"],
    whoFor: ["A first app or MVP", "A companion app for your business", "A rebuild of a slow, dated app"],
    problems: [
      { problem: "An idea, but no clear scope", response: "We cut it to the smallest useful first version." },
      { problem: "Two platforms, double the cost", response: "One cross-platform build for iOS and Android." },
      { problem: "App built, but no backend", response: "Accounts, data and APIs are planned before building starts." },
    ],
    included: [
      { icon: LuSmartphone, label: "App design", text: "Screens you approve before building." },
      { icon: LuCode, label: "App build", text: "One codebase, both platforms." },
      { icon: LuDatabase, label: "Backend & APIs", text: "Accounts, data and integrations." },
      { icon: LuShieldCheck, label: "Store launch", text: "Submission support, accounts in your name." },
    ],
    examples: ["Booking apps", "Ordering apps", "Membership apps", "Field-team tools", "Customer portals", "MVPs"],
    process: [
      { step: "Message", text: "Tell us the idea. Reply within one business day." },
      { step: "Scope", text: "Core features agreed in writing." },
      { step: "Build", text: "Test builds you can tap through." },
      { step: "Launch", text: "Store submission and handover." },
    ],
    costDrivers: ["Features", "Integrations", "Design", "Backend complexity"],
    relatedCategories: ["Mobile App"],
    faqs: [
      {
        question: "Can one build cover iOS and Android?",
        answer: "Yes. One cross-platform codebase serves both stores.",
      },
      {
        question: "Do I need a backend?",
        answer: "Only if the app needs accounts or shared data. We'll tell you honestly either way.",
      },
      {
        question: "Who owns the app and store accounts?",
        answer: "You do. The code and store accounts stay in your name.",
      },
    ],
  },
  {
    slug: "ai-services",
    number: "03",
    title: "AI Services",
    shortTitle: "AI Services",
    icon: LuBot,
    description: "Practical AI to cut repetitive manual work.",
    hero: "AI that does a real job, with human checks.",
    heroSub:
      "We pick one narrow, useful job and test it on your real examples before it goes live.",
    seoTitle: "AI Services & Automation | TeraOnic",
    seoDescription:
      "Practical AI for repeat enquiries, document search and data entry, tested on your examples with human checks. Free consultation, reply in one business day.",
    serviceType: "AI services and automation",
    chips: ["Human review", "Your data", "Narrow scope", "Tested first"],
    whoFor: ["Too many repeat enquiries", "Documents nobody can search", "Manual data entry eating hours"],
    problems: [
      { problem: "A chatbot that invents answers", response: "Grounded in your content, with human handoff." },
      { problem: "Copy-pasting data all day", response: "Extraction with a human check before saving." },
      { problem: "Answers buried in documents", response: "Search over your own files, cited back to you." },
    ],
    included: [
      { icon: LuCompass, label: "Use-case scoping", text: "The smallest job AI can do reliably." },
      { icon: LuWorkflow, label: "Integration", text: "Into your site, app or internal tools." },
      { icon: LuShieldCheck, label: "Guardrails", text: "Human review where mistakes matter." },
      { icon: LuClipboardList, label: "Handover", text: "How it works, in plain language." },
    ],
    examples: ["Support assistant", "Document search", "Data extraction", "Workflow automation", "Internal copilot", "Enquiry triage"],
    process: [
      { step: "Message", text: "Describe the repetitive task. Reply in one business day." },
      { step: "Prototype", text: "Tested on your real examples." },
      { step: "Integrate", text: "Wired into your site, app or tools." },
      { step: "Review", text: "Human checks stay where they matter." },
    ],
    costDrivers: ["Data readiness", "Integrations", "Accuracy needs", "Usage volume"],
    relatedCategories: [],
    faqs: [
      {
        question: "Will it make mistakes?",
        answer: "AI can. That's why we test on your examples and keep human review where it matters.",
      },
      {
        question: "What happens to my data?",
        answer: "Your data stays yours. We agree how it's used before building anything.",
      },
      {
        question: "What does AI usage cost after launch?",
        answer: "Usage costs are explained up front, so there are no surprise bills.",
      },
    ],
  },
  {
    slug: "consultation",
    number: "04",
    title: "Consultation",
    shortTitle: "Consultation",
    icon: LuMessageSquare,
    description: "Talk through what to build, before you commit.",
    hero: "Start with a message, not a sales call.",
    heroSub:
      "Tell us what you are trying to build. We reply within one business day with the next steps.",
    seoTitle: "Free Software Consultation | TeraOnic",
    seoDescription:
      "Not sure what to build or what it should cost? Message TeraOnic for a free consultation. Written next steps within one business day, no booking needed.",
    serviceType: "Software consultation",
    chips: ["Free", "No booking", "Reply in 1 business day", "No obligation"],
    whoFor: ["An idea you're not sure how to scope", "A site or app that needs a second opinion", "A quote you want checked"],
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
    examples: ["Idea review", "Existing site review", "App scope check", "Quote review", "Redesign advice", "AI use-case check"],
    process: [
      { step: "Message", text: "Goal, audience, must-haves, timeline." },
      { step: "Reply", text: "Within one business day, with next steps." },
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
    question: "Do you work with clients outside Pakistan?",
    answer: "Yes. We work with US and international clients, send written updates, and reply within one business day.",
  },
  {
    question: "How does pricing work?",
    answer: "Free consultation, written scope, then an agreed quote before work starts.",
  },
  {
    question: "Who owns the code and accounts?",
    answer: "You do. We hand over the code, domain and accounts at launch.",
  },
];
