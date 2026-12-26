import { MOCKUP_URL, REVIEW_URL, SEO_URL, SOFTWARE_URL } from "./siteConfig.js";
import {
  LuRefreshCw,
  LuMonitor,
  LuBriefcase,
  LuFolderOpen,
  LuMessageSquare,
  LuSearch,
  LuMessagesSquare,
  LuClipboardList,
  LuCompass,
} from "react-icons/lu";

// Only these service detail pages generate routes and metadata.
export const services = [
  {
    slug: "law-firm-website-redesign",
    number: "02",
    title: "Law firm website redesign",
    icon: LuRefreshCw,
    description: "Find out what to fix and what to keep before you rebuild.",
    hero: "Find out how much of your website you can keep",
    heroSub: "Send us your website for a free review. We’ll check how easily a visitor can get from a practice area page to a call or consultation request.",
    seoTitle: "Website Redesign Services for Law Firms | TeraOnic",
    seoDescription: "Request a free law firm website review. Compare small fixes with a full redesign and see how to keep useful content and redirect old links.",
    serviceType: "Law firm website redesign",
    chips: ["No commitment", "No login required"],
    included: [
      { icon: LuSearch, label: "First impressions", text: "We check how clearly the homepage describes your practice and location." },
      { icon: LuMonitor, label: "Mobile experience", text: "We look at text size, menu links and how easily visitors can tap your number." },
      { icon: LuMessageSquare, label: "Missed inquiries", text: "We flag broken links, hard-to-find phone numbers and confusing form fields." },
      { icon: LuFolderOpen, label: "What to keep", text: "We flag pages and features worth carrying over to the new site." },
    ],
    process: [
      { step: "Share your website", text: "Send your public website address for a free review." },
      { step: "Choose what to keep", text: "Decide which pages still work and which need changes." },
      { step: "Approve the work", text: "Agree on the changes and a fixed price in writing." },
      { step: "Test before launch", text: "We test the forms and links. You approve the site before it goes live." },
    ],
    faqs: [
      { question: "Do I need a complete website redesign?", answer: "If your site works well overall, updating a few pages or simplifying the contact form may be enough. We’ll explain which changes we’d make first and why." },
      { question: "Will a redesign affect my Google rankings?", answer: "Rankings can fluctuate when content or page addresses change. We check which pages bring in search traffic when data is available and plan redirects for pages that move." },
      { question: "Can I keep my domain and business email?", answer: "Usually, yes. We’ll check who manages your domain, website and email before making changes." },
      { question: "Will my current website stay online during the redesign?", answer: "Where your setup allows, we build the replacement separately so you can review it while your current site stays live." },
      { question: "Can you reuse my content?", answer: "Yes. We can keep accurate practice pages, attorney profiles and articles. You decide which sections need rewriting." },
      { question: "How much does a law firm website redesign cost?", answer: "It depends on what needs changing and what we can reuse. You’ll get a fixed price in writing before paid work begins.", href: "/law-firm-website-cost/", link: "Read the website cost guide" },
      { question: "What if my developer controls the site?", answer: "We’ll help you identify the accounts and permissions you’ll need. Please don’t send passwords or client information." },
      { question: "Can I preview the redesign?", answer: "Yes. Request a free homepage mockup, compare it with your current site and decide whether to continue. You can decline without paying." },
      { question: "What if I need SEO instead of a redesign?", answer: "If people rarely find your site, start with search visibility. If you get visits but few inquiries, we’ll look at the pages people land on and how they can reach you.", href: "/services/law-firm-seo/", link: "Explore local SEO for lawyers" },
    ],
  },
  {
    slug: "law-firm-seo",
    number: "03",
    title: "Local SEO for law firms",
    icon: LuSearch,
    description: "Check how local clients find your firm on Google and Maps.",
    hero: "How your firm appears on Google Search and Maps",
    heroSub: "Local SEO helps people find your practice when they search for a lawyer nearby. Our free check covers your practice area and city. You get three suggestions you can use yourself.",
    seoTitle: "Local SEO for Lawyers | Google Search & Maps | TeraOnic",
    seoDescription: "Find out how your law firm appears on Google and Maps. Get three free recommendations to improve your local visibility. No login or commitment required.",
    serviceType: "Local search engine optimization for law firms",
    chips: ["No commitment", "No login required"],
    included: [
      { icon: LuCompass, label: "Google Business Profile", text: "Update your details, categories and services." },
      { icon: LuFolderOpen, label: "Practice area pages", text: "Describe your work in the words clients search for." },
      { icon: LuSearch, label: "Local keywords", text: "Find terms that match your cases and location." },
      { icon: LuMonitor, label: "Website fixes", text: "Fix broken links and pages Google can’t reach." },
      { icon: LuClipboardList, label: "Business listings", text: "Check directories for old addresses and numbers." },
      { icon: LuMessagesSquare, label: "Reporting", text: "See what changed and what to work on next." },
    ],
    process: [
      { step: "Tell us where you practice", text: "Share your practice area and city. A website or Maps link helps." },
      { step: "Get your free check", text: "See three changes we’d prioritize and why." },
      { step: "Choose what to fix", text: "Make the changes yourself or ask for a fixed price in writing." },
      { step: "Review progress", text: "If we work together, we’ll agree on what to track and review it with you." },
    ],
    faqs: [
      { question: "What is local SEO for lawyers?", answer: "Local SEO helps people find your firm on Google Search and Maps when they look for legal help nearby. It covers your website, Google Business Profile and other listings that describe your practice." },
      { question: "Do I need a new website?", answer: "No. We can work with your existing site where your platform and permissions allow. We’ll explain any limits before you decide." },
      { question: "How do you choose searches for different practice areas?", answer: "We ask which cases you want and how callers describe them. For personal injury, that might be “car accident lawyer near me.” For family law, a parent might search for a custody lawyer in their county. We check whether the page they find covers that type of case and names the areas you serve." },
      { question: "Why do people only find me by name?", answer: "A name search tells Google which firm someone wants. For a search like “divorce lawyer near me,” Google weighs several firms. We’ll check how clearly your pages and listing describe your services and location." },
      { question: "Do I need a Google Business Profile?", answer: "You can request a free check without one. If your firm is eligible, a profile lets you manage how your office details appear on Google Search and Maps." },
      { question: "How soon can we judge the results?", answer: "You can verify a corrected phone number as soon as it appears. Changes in search traffic take longer to judge. We compare similar periods and look at inquiries alongside visits. Competition and location affect the results." },
      { question: "What does it cost to make the changes?", answer: "The initial check is free. If you’d like help with the changes, we’ll list the work and a fixed price in writing. There are no extra charges for the agreed work." },
      { question: "Do I need to pay every month?", answer: "No. You can choose a one-time project. For ongoing work, we’ll agree on fees, reporting and cancellation terms separately." },
      { question: "Can you guarantee the top spot on Google?", answer: "No. Results vary with the search, the person’s location and nearby competition. We’ll explain what we can change and how we’ll measure progress." },
      { question: "Who controls my Google accounts?", answer: "Your firm stays in control. If you hire us, we’ll explain which permissions we need. Please don’t send passwords." },
      { question: "Can you help with multiple offices?", answer: "Yes. We can review each office’s public details, local search results and eligibility for a separate profile." },
      { question: "Do I need SEO or a website redesign?", answer: "If few people discover your site, start with search visibility. If you already get visits but few inquiries, check how easily people can find the right service and contact you.", href: "/services/law-firm-website-redesign/", link: "See when a redesign makes sense" },
    ],
  },
  {
    slug: "legal-practice-management",
    number: "04",
    title: "Legal Practice Management",
    icon: LuBriefcase,
    description: "Custom software for case files, deadlines and payment follow-ups.",
    hero: "Custom practice management software for law firms",
    heroSub: "We build custom software for client intake, case management and payment tracking. You decide who can open documents, update balances and assign deadlines.",
    seoTitle: "Custom Software Development for Law Firms | TeraOnic",
    seoDescription: "We build custom software for client intake, case management and payment tracking. See how a small firm could assign follow-ups and check balances from a phone.",
    serviceType: "Custom legal practice management software",
    process: [
      { step: "Tell us what slows you down", text: "Walk us through one task using a fictional case. The first consultation is free." },
      { step: "Review the proposal", text: "Check the proposed screens, scope and fixed price before development starts." },
      { step: "Try it with sample records", text: "Test the screens on your phone and computer. Tell us what needs adjusting." },
      { step: "Get your team ready", text: "Check staff access with us. We’ll hand over the agreed code and accounts and provide any training in your proposal." },
    ],
    faqs: [
      {
        question: "Is this an existing product or will you build it for my firm?",
        answer: "We build custom software for your firm. You choose the tasks it should handle and who needs access. We can match your case numbers, folders and search fields.",
      },
      {
        question: "Would a legal CRM be enough for our firm?",
        answer: "It may be enough if you mainly track inquiries and schedule consultations. Try turning a sample inquiry into an open case. If staff have to retype the client’s details, check whether your CRM can share them with your case management system before paying for a custom build.",
      },
      {
        question: "Can we start with payment follow-ups alone?",
        answer: "Yes. The first version can show balances, due dates and the last reminder. Assign each follow-up to a staff member and add other features later if needed.",
      },
      {
        question: "Do I need to replace my current software?",
        answer: "No. We can start with one task your current tools don’t cover. If you enter the same details in several places, we’ll check what can be connected and compare the cost of keeping those tools with building something new.",
      },
      {
        question: "What happens to paper files and spreadsheets?",
        answer: "Start with the records you need most often. Paper documents need scanning first. We can plan how to label files and test a spreadsheet import with fictional rows. Scanning, migration and integrations need their own agreed scope.",
      },
      {
        question: "Can I access my cases from my phone?",
        answer: "Yes. We can build a system that runs in your phone or desktop browser wherever you have an internet connection. You won’t need to install an app.",
      },
      {
        question: "Will the system collect payments or contact clients?",
        answer: "The starting point is tracking balances and reminding you or your staff. Client messages, payment links and accounting integrations require a separate review before we can include them.",
      },
      {
        question: "How would we handle confidential records?",
        answer: "Use fictional cases while we plan. Before using real records, agree in writing on hosting location, access for staff and developers, login protection, encryption, backups, recovery and incident handling. These choices depend on your firm’s requirements.",
      },
      {
        question: "Who owns the software and our records?",
        answer: "Your firm keeps its records. We’ll spell out ownership of the code, any third-party licenses and control of hosting in the proposal. We’ll also cover exporting or deleting data and handing the work to another developer.",
      },
      {
        question: "Will there be ongoing costs?",
        answer: "There are no extra charges for the agreed work. Hosting, maintenance and third-party services may cost extra over time. We’ll list expected expenses separately before you decide.",
      },
      {
        question: "What do you need for the first conversation?",
        answer: "Describe the task you want to simplify using a fictional case. Please leave out client names, documents and payment records.",
      },
    ],
  },
];

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);


export const serviceDirectory = [
  {
    id: "design", short: "New website", icon: LuMonitor,
    name: "Law firm website design", url: "/law-firm-website-design/",
    title: "You’re opening a practice",
    benefits: [
      "Preview your homepage before committing.",
      "Plan attorney profiles and practice area pages.",
      "Let visitors call or request a consultation.",
    ],
    offer: "Free homepage mockup", contact: MOCKUP_URL, details: "Website design details",
  },
  {
    id: "redesign", short: "Redesign", icon: LuRefreshCw,
    name: "Law firm website redesign", url: "/services/law-firm-website-redesign/",
    title: "Visitors leave without contacting you",
    benefits: [
      "Start with a review of your current site.",
      "Keep the pages that already bring people to your firm.",
      "See what you can fix without a full rebuild.",
    ],
    offer: "Free website review", contact: REVIEW_URL, details: "What we review",
  },
  {
    id: "seo", short: "Local SEO", icon: LuSearch,
    name: "Local SEO for law firms", url: "/services/law-firm-seo/",
    title: "People only find you by name",
    benefits: [
      "Compare your Google listing with your website.",
      "See what comes up when you search by practice area and city.",
      "Get three specific changes you can make yourself.",
    ],
    offer: "Free SEO check", contact: SEO_URL, details: "Local SEO services",
  },
  {
    id: "software", short: "Practice management", icon: LuBriefcase,
    name: "Custom legal practice management software", url: "/services/legal-practice-management/",
    title: "Your staff enters the same details twice",
    benefits: [
      "Map how an inquiry becomes a case.",
      "Check whether your current tools can share data.",
      "Choose who can view files or update a matter.",
    ],
    offer: "Discuss my software needs", contact: SOFTWARE_URL, details: "Practice management details",
  },
];

export const servicesIndexFaqs = [
  {
    question: "Can we start with a review if we’re unsure what’s wrong?",
    answer: "Yes. Send your website and describe what you’ve noticed. If a referral can find your firm but can’t send a message, for example, we’ll look at the form first.",
  },
  {
    question: "Can you improve my existing website without rebuilding it?",
    answer: "Often, yes. A phone number that’s hard to find or a broken contact form may only need a small fix. We’ll check what your current platform allows before recommending a rebuild.",
  },
  {
    question: "Is the homepage mockup really free?",
    answer: "Yes. You get a design for the homepage only, with no commitment. Building and publishing the website would be a separate project.",
  },
  {
    question: "Do I need a new website to improve my Google rankings?",
    answer: "Usually you can start with your current site. We check whether Google can reach your pages, how clearly they describe your practice areas and whether your business listing has the right contact details.",
  },
  {
    question: "Can I start with a website and add software later?",
    answer: "Yes. You can start with a consultation form. Later, we can route requests to a team member and carry the details into a case file once you accept a client.",
  },
  {
    question: "Can I access case files from my phone?",
    answer: "Yes. We can build your system to work in a phone browser. You decide who can open documents, update notes or see payment records.",
  },
  {
    question: "Can the software help me follow up on unpaid fees?",
    answer: "Yes. We can show the balance, the date a client promised to pay and the last reminder your office sent. You can assign the next follow-up to yourself or a colleague.",
  },
  {
    question: "How do you determine the project price?",
    answer: "We agree on the pages, features or SEO work you need and give you a fixed price in writing. There are no extra charges for the agreed work. We flag separate costs such as hosting before you decide.",
  },
  {
    question: "What should I send for a free consultation?",
    answer: "Share your website if you have one and tell us what you’d like to improve. For software, a fictional example is enough. Please leave out client names, case files and payment records.",
  },
];
