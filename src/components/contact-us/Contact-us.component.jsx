import { trackInquiry, requestEvents } from "../../inquiryEvents";
import { useLocation, useOutletContext } from "react-router-dom";
import { useLayoutEffect, useRef, useState } from "react";
import { LuCircleCheck } from "react-icons/lu";
import { CONTACT_EMAIL, PRERENDER_ROUTES } from "../../siteConfig";
import { useContactSearch } from "../../useContactSearch";
import DirectContact from "./DirectContact";
import { deliveryError, sendInquiry, validateField } from "./inquiry";

const homepage = {
  title: "Free homepage mockup", project: "Website",
  intro: "Tell us where you practice and which cases you take. We’ll design a sample homepage for your firm at no charge, with no commitment.",
  fields: ["Practice areas", "Location"], action: "Request my free mockup",
  confirmation: "Thanks. We received your mockup request.",
};
const offers = {
  homepage,
  bilingual: { ...homepage, intro: "See how visitors could switch between English and Spanish on your homepage. There’s no commitment.", title: "Free bilingual homepage mockup" },
  redesign: { ...homepage, intro: "Share your current site so you can compare it with a new homepage design. There’s no commitment.", title: "Free redesign mockup", project: "Website redesign", fields: ["Website", ...homepage.fields] },
  review: {
    title: "Free website review", project: "Website redesign",
    intro: "Send your homepage link. We’ll explain what to keep, where visitors might hesitate and whether you need a redesign.",
    fields: ["Website"], action: "Request my website review",
    confirmation: "Thanks. We received your website review request.",
  },
  seo: {
    title: "Free local SEO check", project: "SEO",
    intro: "Tell us your practice area and location. We’ll use public information to suggest three improvements. No account access needed.",
    fields: ["Practice areas", "Location", "Website"], action: "Request my free SEO check",
    confirmation: "Thanks. We received your local SEO request.",
  },
  software: {
    title: "What takes too much time at your firm?", project: "Custom software",
    intro: "Describe one task, such as finding a case file or following up on an unpaid installment. A fictional example is enough.",
    fields: ["Message"], action: "Discuss my software needs",
    confirmation: "Thanks. We received your software inquiry.",
  },
  general: {
    title: "Get a free consultation", project: "",
    intro: "Tell us what you’d like to change. Muhammad Taqi, our founder, is your direct contact. There’s no commitment.",
    fields: ["Message"], action: "Request a free consultation",
    confirmation: "Thanks for getting in touch.",
  },
};

const inputClass = "block w-full mt-2 rounded-xl bg-gray-50 border border-slate-500 aria-invalid:border-red-700 px-4 py-3 text-base font-normal focus:outline-secondary";
const labels = { Website: "Website address", Location: "City or area you serve", "Practice areas": "Practice areas" };

export default function ContactUs() {
  const { state } = useLocation();
  const search = useContactSearch();
  const origin = useOutletContext();
  const drafts = useRef({});
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => { setReady(true); }, []);
  useLayoutEffect(() => {
    if (ready) document.documentElement.classList.remove("loading-offer");
  }, [ready]);
  const params = new URLSearchParams(search);
  const selection = params.get("mockup") || params.get("project");
  const key = Object.hasOwn(offers, selection) ? selection : "general";
  const path = origin || (state?.fromSeoPage ? "/services/law-firm-seo/" : state?.fromPracticePage ? "/services/legal-practice-management/" : "");
  const page = ready && path && PRERENDER_ROUTES.includes(path.replace(/\/$/, "") || "/") ? path : "/contact/";
  return <Inquiry ready={ready} key={key} kind={key} offer={offers[key]} source={state} page={page} drafts={drafts} />;
}

function Inquiry({ ready, offer, kind, source, page, drafts }) {
  const seo = offer === offers.seo;
  const software = offer === offers.software;
  const topics = ["Payments", "Case files", "Deadlines", "Other"];
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const started = useRef(false);
  const panel = useRef(null);
  const errorPanel = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackHref, setFallbackHref] = useState("");

  function track(event) {
    trackInquiry(event, page, kind, "contact");
  }

  function remember({ target }) {
    if (!started.current) {
      track("contact_form_start");
      started.current = true;
    }
    drafts.current[target.name] = target.value;
    if (errors[target.name]) setErrors({ ...errors, [target.name]: validateField(target) });
    if (fallbackHref) setFallbackHref("");
  }

  function fieldProps(name) {
    const id = name.replaceAll(" ", "-");
    return {
      name, defaultValue: drafts.current[name] || "",
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? id + "-error" : undefined,
    };
  }
  function errorFor(name) {
    return errors[name] && <span className="block mt-1 text-red-800" id={name.replaceAll(" ", "-") + "-error"}>{errors[name]}</span>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    const form = e.currentTarget;
    const invalid = {};
    for (const field of form.querySelectorAll("[required]")) {
      const error = validateField(field);
      if (error) invalid[field.name] = error;
    }
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      requestAnimationFrame(() => form.elements.namedItem(first)?.focus());
      return;
    }
    if (!started.current) {
      track("contact_form_start");
      started.current = true;
    }
    setIsSubmitting(true);
    setFallbackHref("");
    const formData = new FormData(form);
    for (const [name, value] of formData) formData.set(name, value.trim());
    formData.set("form-name", "contact");
    if (software) {
      const topic = formData.get("topic");
      if (topic) formData.set("Message", [topic, formData.get("Message")].join("\n"));
      formData.delete("topic");
    }

    const subject = encodeURIComponent(offer.title);
    const body = encodeURIComponent(`Name: ${formData.get("First Name") || ""} ${formData.get("Last Name") || ""}\nEmail: ${formData.get("Email") || ""}\nProject type: ${formData.get("projectType") || "-"}\n${seo ? "Website, Maps link or firm" : "Website"}: ${formData.get("Website") || "-"}\nPractice areas: ${formData.get("Practice areas") || "-"}\nLocation: ${formData.get("Location") || "-"}\n\n${formData.get("Message") || ""}`);
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    try {
      await sendInquiry(formData);
      track("contact_form_success");
      if (requestEvents[kind]) track(requestEvents[kind]);
      drafts.current = {};
      started.current = false;
      setSuccess(true);
      requestAnimationFrame(() => panel.current?.querySelector("h1")?.focus());
    } catch {
      track("contact_form_error");
      setFallbackHref(mailto);
      requestAnimationFrame(() => errorPanel.current?.focus());
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="grid md:grid-cols-[40%_60%] rounded-3xl border border-gray-200 overflow-hidden shadow-lg">
      <div id="inquiry" ref={panel} className="min-w-0 p-5 sm:p-8 lg:p-10 md:col-start-2 md:row-start-1">
        {success ? <div role="status" className="py-8">
          <LuCircleCheck aria-hidden="true" className="text-secondary size-12 mb-5" />
          <h1 tabIndex={-1} className="font-nura text-3xl">{offer.confirmation}</h1>
          <p className="my-5">We’ll follow up by email.</p>
          <button className="action" onClick={() => {
            setSuccess(false);
            requestAnimationFrame(() => panel.current?.querySelector("input[autocomplete=name]")?.focus());
          }}>Send another message</button>
        </div> : <>
          <h1 className="section-title">{offer.title}</h1>
          <p className="mt-3 mb-6 text-gray-600 leading-relaxed">{offer.intro}</p>
          <noscript>
            <p className="mb-4 text-gray-600">For a free homepage mockup, include your practice areas and location in the message. For a website review, include your website address. For a free SEO check, choose Local SEO and include your practice area, city and firm name or link. For custom software, choose Practice management software and use a fictional example. Leave out client details.</p>
          </noscript>
          <form name="contact" method="POST" action="/" onSubmit={handleSubmit} onChange={remember} noValidate={ready} className="min-w-0 space-y-4 text-sm font-semibold wrap-anywhere">
            <p className="text-xs font-normal text-gray-600">Fields are required unless marked optional.</p>
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="page" value={page} />
            <input type="hidden" name="Type" value={offer.title} />
            <input type="hidden" name="Last Name" value="" />
            <label hidden>Leave blank<input name="bot-field" autoComplete="off" /></label>
            <label className="block">Name<input className={inputClass} {...fieldProps("First Name")} autoComplete="name" required />{errorFor("First Name")}</label>
            <label className="block">Email<input className={inputClass} type="email" {...fieldProps("Email")} autoComplete="email" required />{errorFor("Email")}</label>
            {offer.project ? (
              <input type="hidden" id="projectType" name="projectType" value={offer.project} />
            ) : (
              <label className="block">Project type (optional)
                <select className={inputClass + " truncate"} id="projectType" {...fieldProps("projectType")}>
                  <option value="">Select a service</option>
                  <option value="Website">New law firm website</option>
                  <option value="Website redesign">Website redesign</option>
                  <option value="SEO">Local SEO</option>
                  <option value="Custom software">Practice management software</option>
                  <option>Not sure yet</option>
                </select>
              </label>
            )}
            {software && <label className="block">Topic (optional)
              <select className={inputClass} name="topic" defaultValue={drafts.current.topic || (topics.includes(source?.topic) ? source.topic : "")}>
                <option value="">Choose a topic</option>
                {topics.map(topic => <option key={topic}>{topic}</option>)}
              </select>
            </label>}
            {offer.fields.map(field => seo && field === "Website" ? (
              <label key={field} className="block">Website, Google Maps link or firm name (optional)
                <input className={inputClass} {...fieldProps("Website")} placeholder="yourfirm.com" />
              </label>
            ) : field === "Message" ? (
              <label key={field} className="block">{software ? "Message" : "What would you like help with?"}
                {software && <span className="block font-normal text-gray-600 my-2">Use a fictional example. Leave out client names, documents and financial records.</span>}
                <textarea {...fieldProps("Message")} rows={4} className={inputClass} required placeholder={software ? "We need to see which installments are overdue and who’s following up." : "We need a new website for our family law practice in Dallas."} />{errorFor("Message")}
              </label>
            ) : (
              <label className="block" key={field}>{labels[field]}
                <input {...fieldProps(field)} className={inputClass} inputMode={field === "Website" ? "url" : "text"} placeholder={field === "Website" ? "yourfirm.com" : undefined} required />{errorFor(field)}
              </label>
            ))}
            <div className="font-normal text-gray-600 leading-relaxed">
              {!software && <p>Please leave out client names, case details and payment records.</p>}
              <details className="mt-1">
                <summary className="text-secondary underline underline-offset-4">How we use your information</summary>
                <p className="mt-2">We use Netlify Forms to collect your answers and the page you came from so we can respond to your inquiry. For corrections or deletion, email <a className="underline" href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>.</p>
              </details>
            </div>
            <button type="submit" disabled={isSubmitting} className="action w-full sm:w-auto disabled:opacity-60">
              {isSubmitting ? "Sending…" : fallbackHref ? "Try again" : offer.action}
            </button>
            {fallbackHref && <div role="alert" tabIndex={-1} ref={errorPanel} className="text-red-800 rounded-xl bg-red-50 p-4">
              <p>{deliveryError("delivery")} Your message is still here. Try again or email <a className="underline" href={fallbackHref}>{CONTACT_EMAIL}</a>.</p>
            </div>}
          </form>
        </>}
      </div>
      <DirectContact />
    </section>
  );
}
