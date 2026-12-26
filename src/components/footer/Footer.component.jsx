import { Link } from "react-router-dom";
import { LuPhone, LuMail, LuLinkedin } from "react-icons/lu";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, WHATSAPP_URL } from "../../siteConfig";

export default function Footer() {
  return (
    <footer className="bg-[#f3f4f6] border-t border-gray-200 text-primary">
      <div className="mx-auto max-w-[1280px] py-12 px-6 md:px-10 lg:px-12 flex flex-col md:flex-row items-center font-poppins justify-between gap-10 md:gap-8">
        <div className="max-w-sm text-center md:text-left">
          <img src="/teraonic-logo.svg" alt="TeraOnic Software Solutions logo" width="838" height="296" className="w-40 h-auto mx-auto md:mx-0" />
          <p className="text-sm mt-2 text-gray-600">Law firm websites, redesigns, SEO and custom practice management software.</p>
          <div className="mt-4 flex flex-col gap-1 text-sm text-gray-700">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-secondary transition-colors">{CONTACT_EMAIL}</a>
            <a href={CONTACT_PHONE_HREF} className="hover:text-secondary transition-colors">{CONTACT_PHONE_DISPLAY}</a>
            <p>AUBIC, Air University, Sector E-9</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-9 gap-y-4 text-sm font-medium">
          <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
          <Link to="/services" className="hover:text-secondary transition-colors">Services</Link>
          <Link to="/law-firm-website-design" className="hover:text-secondary transition-colors">Law Firm Websites</Link>
          <Link to="/about" className="hover:text-secondary transition-colors">About Us</Link>
          <Link to="/contact" className="hover:text-secondary transition-colors">Contact Us</Link>
        </div>
        <div className="flex gap-6">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with TeraOnic on WhatsApp" className="text-2xl hover:text-secondary transition-colors">
            <LuPhone />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email TeraOnic at info@teraonic.com" className="text-2xl hover:text-secondary transition-colors">
            <LuMail />
          </a>
          <a href="https://www.linkedin.com/company/teraonic-software-solutions/" target="_blank" rel="noopener noreferrer" aria-label="TeraOnic on LinkedIn" className="text-2xl hover:text-secondary transition-colors">
            <LuLinkedin />
          </a>
        </div>
      </div>
      <p className="mx-auto max-w-[1280px] border-t border-gray-200 px-6 md:px-10 lg:px-12 pt-6 pb-8 text-gray-600 text-center text-xs">
        Copyright © 2026 TeraOnic. All Rights Reserved.
      </p>
    </footer>
  );
}
