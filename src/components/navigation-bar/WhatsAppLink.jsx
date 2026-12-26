import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "../../siteConfig";

export default function WhatsAppLink() {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp, the fastest way to reach us"
      className="group fixed bottom-4 right-3 z-40 hidden items-center rounded-full lg:flex xl:right-5">
      <span aria-hidden="true" className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-2xl border border-emerald-100 bg-white px-4 py-2 text-xs text-gray-700 opacity-0 shadow-md group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity">
        <strong className="block text-sm text-emerald-900">WhatsApp</strong>
        Fastest way to reach us
      </span>
      <span className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg motion-safe:transition-transform group-hover:scale-105">
        <FaWhatsapp className="size-8" aria-hidden="true" />
      </span>
    </a>
  );
}
