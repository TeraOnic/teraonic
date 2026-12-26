import { deliveryError, sendInquiry } from "./contact-us/inquiry";
import { trackInquiry, requestEvents } from "../inquiryEvents";
import { createContext, useContext, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LuArrowRight, LuCircleCheck, LuMail } from "react-icons/lu";
import { CONTACT_EMAIL } from "../siteConfig";

const RequestContext = createContext(null);

const intents = {
  "/law-firm-website-design": ["homepage", "your homepage mockup"],
  "/law-firm-website-cost": ["quote", "your website quote"],
  "/services/law-firm-website-redesign": ["review", "your website review"],
  "/services/law-firm-seo": ["seo", "your local SEO check"],
  "/services/legal-practice-management": ["software", "your software needs"],
};

// Match confirmations to the requested service, including when returning via Back.
export function EmailRequestProvider({ children }) {
  const [requests, setRequests] = useState({});
  return <RequestContext.Provider value={{ requests, setRequests }}>{children}</RequestContext.Provider>;
}

export default function EmailRequest({ source }) {
  const { pathname } = useLocation();
  const [kind, subject] = intents[pathname.replace(/\/$/, "")] || ["general", "your free consultation"];
  const { requests, setRequests } = useContext(RequestContext);
  const { status = "idle", address = "", started = false } = requests[kind] || {};
  const update = patch => setRequests(all => ({ ...all, [kind]: { ...all[kind], ...patch } }));
  const track = event => trackInquiry(event, pathname, kind, source);
  function start() {
    if (!started) {
      track("email_request_start");
      update({ started: true });
    }
    setFailed(false);
  }
  const [failed, setFailed] = useState(false);
  const closing = source === "closing";
  const pending = status === "sending";

  async function submit(event) {
    event.preventDefault();
    if (status !== "idle") return;
    const body = new FormData(event.currentTarget);
    start();
    update({ status: "sending" });
    try {
      await sendInquiry(body);
      update({ address: body.get("email"), status: "sent", started: false });
      track("email_request_success");
      if (requestEvents[kind]) track(requestEvents[kind]);
    } catch {
      update({ status: "idle" });
      track("email_request_error");
      setFailed(true);
    }
  }

  return (
    <div data-inquiry="" className={closing ? "w-full max-w-xl" : "w-full max-w-lg lg:w-[47%]"}>
      <div role="status">
        {status === "sent" && (
          <div className="flex items-start gap-3 rounded-xl bg-white p-4 text-primary text-left text-sm">
            <LuCircleCheck className="shrink-0 text-emerald-700" size={24} aria-hidden="true" />
            <div className="min-w-0">
              <p>Thanks. We’ll email <strong className="break-all">{address}</strong> about {subject}.</p>
              <button type="button" className="mt-2 font-semibold text-secondary underline" onClick={event => {
                const container = event.currentTarget.closest("[data-inquiry]");
                setFailed(false);
                update({ status: "idle" });
                requestAnimationFrame(() => container.querySelector("input[type=email]")?.focus());
              }}>Use a different email</button>
            </div>
          </div>
        )}
      </div>
      {status !== "sent" && (
        <form name="email-follow-up" method="post" action="/" onSubmit={submit}
          aria-label={"Request an email about " + subject}>
          <input type="hidden" name="form-name" value="email-follow-up" />
          <input type="hidden" name="source" value={source} />
          <input type="hidden" name="page" value={pathname} />
          <label hidden>Leave blank<input name="bot-field" autoComplete="off" /></label>
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center rounded-2xl bg-white p-2 ring-1 ring-black/10 shadow-md">
            <label className="min-w-0 flex-1 flex items-center gap-2 px-3 rounded-lg border border-slate-500 focus-within:ring-2 focus-within:ring-secondary">
              <LuMail size={19} aria-hidden="true" className="shrink-0 text-gray-500" />
              <span className="sr-only">Your email address</span>
              <input name="email" type="email" required autoComplete="email" placeholder="Your email address"
                maxLength={254} readOnly={pending} onChange={start}
                className="w-full min-w-0 bg-white text-primary py-3 outline-none text-base placeholder:text-gray-500" />
            </label>
            <button type="submit" disabled={pending}
              className={`flex justify-center items-center gap-2 shrink-0 rounded-xl px-5 py-3.5 font-bold text-sm text-white cursor-pointer disabled:opacity-75 transition-colors ${closing ? "bg-primary hover:bg-secondary" : "bg-secondary hover:bg-primary"}`}>
              {pending ? "Sending…" : "Email me"}
              <LuArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-xs"><Link className="underline underline-offset-2" to={pathname + "#privacy"}>How we use your information</Link></p>
          {address && <p className="mt-2 text-sm">This sends a new request. It won’t cancel the first one.</p>}
          {failed && (
            <p role="alert" className="mt-3 text-sm leading-relaxed wrap-anywhere">
              {deliveryError("your request")} Try again or email{" "}
              <a className="underline" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Question about " + subject.replace("your ", "my "))}`}>{CONTACT_EMAIL}</a>.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
