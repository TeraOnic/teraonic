import { Link } from "react-router-dom";
import { LuMail, LuPhone, LuLinkedin } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, WHATSAPP_URL, serviceLinks } from "../../siteConfig";

const company = [
  ["About us", "/about/"], ["Website cost guide", "/law-firm-website-cost/"], ["How we work", "/#process"], ["Client reviews", "/#reviews"], ["Contact us", "/contact/"],
];
const linkStyle = "flex gap-2 items-center min-h-11 py-1.5 [overflow-wrap:anywhere] [&>svg]:shrink-0 hover:underline hover:text-secondary underline-offset-4";

export default function Footer() {
  return (
    <footer className="bg-[#f3f4f6] text-gray-600 text-sm">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.8fr_1fr] gap-x-5 gap-y-6 py-9 lg:py-12">
          <div className="col-span-2 sm:col-span-1">
            <Link to="/"><img src="/teraonic-logo.svg" alt="TeraOnic home" width="838" height="296" className="w-40 mb-2" /></Link>
            <p className="max-w-xs leading-relaxed">Websites, local SEO and custom software for law firms.</p>
            <p className="mt-2 text-xs">AUBIC, Air University, Sector E-9<br />Islamabad, Pakistan</p>
          </div>
          {[["Services", serviceLinks], ["Company", company]].map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-base font-bold text-primary mb-2">{title}</h2>
              {links.map(([name, path]) => <Link key={name} className={linkStyle} to={path}>{name}</Link>)}
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-base font-bold text-primary mb-2">Contact</h2>
            <a className={linkStyle} href={"mailto:" + CONTACT_EMAIL}><LuMail />{CONTACT_EMAIL}</a>
            <a className={linkStyle} href={CONTACT_PHONE_HREF}><LuPhone />{CONTACT_PHONE_DISPLAY}</a>
            <a className={linkStyle} href={WHATSAPP_URL} target="_blank" rel="noreferrer"><FaWhatsapp />WhatsApp</a>
            <a className={linkStyle} href="https://www.linkedin.com/company/teraonic-software-solutions/" target="_blank" rel="noreferrer"><LuLinkedin />LinkedIn</a>
          </div>
        </div>
        <details id="privacy" className="border-y border-gray-200">
          <summary className="py-4 font-semibold text-primary">Privacy and contact requests</summary>
          <div className="max-w-3xl space-y-3 leading-relaxed pb-5">
            <p>When you request an email, we send your email address and the page and section you used to Netlify Forms. Our contact forms also send the details you enter, such as your name, website and message. We use these details to respond to your inquiry.</p>
            <p>Please leave client information and case records out of your message. To ask about your information or request a correction or deletion, email <a className="underline" href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>.</p>
            <p>This site loads Google Tag Manager, fonts and reviewer images from Google. Your browser may share technical information such as your IP address with these services. WhatsApp and LinkedIn handle visits to their sites under their own privacy policies.</p>
          </div>
        </details>
        <p className="py-6 text-xs">© 2026 TeraOnic Software Solutions</p>
      </div>
    </footer>
  );
}
