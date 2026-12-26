import { trackDirectClick } from "../inquiryEvents";
import { useEffect, useState } from "react";
import ScrollToTop from "../components/ScrollToTop";
import { Link, Outlet, useLocation } from "react-router-dom";
import { EmailRequestProvider } from "../components/EmailRequest";
import NavigationBar from "../components/navigation-bar/NavigationBar.component";
import PlaceOrderCard from "../components/PlaceOrderCard/PlaceOrderCard.component";
import Footer from "../components/footer/Footer.component";
import WhatsAppLink from "../components/navigation-bar/WhatsAppLink";
import { FaWhatsapp } from "react-icons/fa";
import { BOOKING_URL, WHATSAPP_URL, PRERENDER_ROUTES } from "../siteConfig";
import { useContactSearch } from "../useContactSearch";

function MobileContactBar() {
  const { pathname, state } = useLocation();
  const search = useContactSearch();
  const onContactPage = /^\/contact\/?$/.test(pathname);
  return (
    <div className="mobile-contact-bar fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-xl gap-2 px-3 py-2.5 sm:gap-3">
        <Link to={BOOKING_URL + (onContactPage ? search : "") + "#inquiry"} state={onContactPage ? state : null}
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-secondary px-2 text-center text-[13px] font-bold text-white hover:bg-primary min-[360px]:text-sm">
          Free Consultation
        </Link>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp, the fastest way to reach us"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-gray-300 px-3 text-[13px] font-bold text-gray-700 hover:bg-gray-50 min-[360px]:px-4 min-[360px]:text-sm">
          <FaWhatsapp className="size-5 shrink-0" aria-hidden="true" />WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const [origin, setOrigin] = useState("");
  useEffect(() => {
    if (!/^\/contact\/?$/.test(pathname)) setOrigin(pathname);
  }, [pathname]);
  const path = pathname.replace(/\/$/, "") || "/";
  useEffect(() => {
    const page = PRERENDER_ROUTES.includes(path) ? pathname : "/404/";
    const follow = event => trackDirectClick(event, page);
    document.addEventListener("click", follow);
    return () => document.removeEventListener("click", follow);
  }, [path, pathname]);
  const showRequest = path !== "/contact" && PRERENDER_ROUTES.includes(path);
  return (
    <>
      <ScrollToTop />
      <a href="#content" className="fixed z-[60] -top-32 focus:top-2 left-2 action">Skip to content</a>
      <NavigationBar />
      <EmailRequestProvider>
        <div id="content" tabIndex={-1} className="outline-none"><Outlet context={origin} /></div>
        {showRequest && <PlaceOrderCard key={path} path={path} />}
      </EmailRequestProvider>
      <Footer />
      <MobileContactBar />
      <WhatsAppLink />
    </>
  );
}
