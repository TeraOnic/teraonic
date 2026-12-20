import { Link, Outlet } from "react-router-dom";
import { LuMessageCircle } from "react-icons/lu";
import NavigationBar from "../components/navigation-bar/NavigationBar.component";
import PlaceOrderCard from "../components/PlaceOrderCard/PlaceOrderCard.component";
import Footer from "../components/footer/Footer.component";
import { BOOKING_URL, WHATSAPP_URL } from "../siteConfig";

export default function Layout() {
  return (
    <>
      <NavigationBar />
      <Outlet />
      <PlaceOrderCard />
      <Footer />
      {/* Bottom padding on mobile so the sticky CTA bar does not obscure the footer */}
      <div aria-hidden="true" className="h-[76px] md:hidden bg-[#f3f4f6]" />

      {/* Mobile sticky CTA bar (hidden on md and up) */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur border-t border-gray-200 px-3 py-3 flex gap-3">
        <Link
          to={BOOKING_URL}
          className="flex-1 text-center bg-secondary text-white py-3 rounded-xl font-bold text-[13px] leading-tight"
        >
          Free Consultation
        </Link>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with TeraOnic on WhatsApp"
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-300 text-sm font-bold text-gray-700"
        >
          <LuMessageCircle className="w-5 h-5" />
          WhatsApp
        </a>
      </div>

      {/* Desktop WhatsApp float (hidden on mobile; the sticky bar covers WhatsApp there) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with TeraOnic on WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white items-center justify-center shadow-lg hover:scale-105 transition-transform"
      >
        <LuMessageCircle className="w-7 h-7" />
      </a>
    </>
  );
}
