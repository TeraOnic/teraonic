import { LuLinkedin, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, WHATSAPP_URL } from "../../siteConfig";

const link = "flex items-center gap-3 py-3 hover:underline underline-offset-4 [&>svg]:shrink-0 [&>svg]:text-sky-200";

export default function DirectContact() {
  return <aside className="bg-primary text-white p-6 sm:p-9 lg:p-10">
    <div className="relative overflow-hidden rounded-2xl aspect-square w-24 md:w-36">
      <img src="/muhammad-taqi-360.webp" width="360" height="480" alt="Muhammad Taqi, founder of TeraOnic"
        className="absolute max-w-none w-[160%] left-1/2 -translate-x-1/2 top-[-32%]" />
    </div>
    <h2 className="font-nura text-2xl mt-5">Contact Muhammad Taqi</h2>
    <p className="text-slate-300 mt-2">Founder &amp; software engineer</p>
    <div className="my-6 border-y border-white/20 py-3">
      <a className={link} href={"mailto:" + CONTACT_EMAIL}><LuMail aria-hidden="true" />{CONTACT_EMAIL}</a>
      <a className={link} href={CONTACT_PHONE_HREF}><LuPhone aria-hidden="true" />{CONTACT_PHONE_DISPLAY}</a>
      <a className={link} href={WHATSAPP_URL}><FaWhatsapp aria-hidden="true" />Message on WhatsApp</a>
      <a className={link} href="https://www.linkedin.com/company/teraonic-software-solutions/"><LuLinkedin aria-hidden="true" />TeraOnic on LinkedIn</a>
    </div>
    <p className="text-sm leading-relaxed text-slate-300">AUBIC, Air University, Sector E-9<br />Islamabad, Pakistan</p>
    <a className={link + " text-sm"} href="https://www.google.com/maps/search/?api=1&query=TeraOnic+Software+Solutions+Islamabad+Pakistan"><LuMapPin aria-hidden="true" />View on Google Maps ↗</a>
  </aside>;
}
