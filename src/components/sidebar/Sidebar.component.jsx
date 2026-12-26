import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { LuX } from "react-icons/lu";
import { RxHamburgerMenu } from "react-icons/rx";
import { serviceLinks } from "../../siteConfig";

export default function Sidebar({ contact }) {
  const { pathname, state } = useLocation();
  const dialog = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => dialog.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <>
      <button ref={trigger} aria-label="Open menu" aria-haspopup="dialog" aria-controls="site-menu"
        className="lg:hidden p-2 text-secondary" onClick={() => dialog.current.showModal()}>
        <RxHamburgerMenu size={28} />
      </button>
      <dialog ref={dialog} id="site-menu" aria-label="Main menu"
        className="ml-auto mr-0 overscroll-contain h-dvh max-h-none w-[90%] max-w-sm backdrop:bg-primary/40 backdrop:backdrop-blur-sm text-primary"
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        onClose={() => { if (document.activeElement === document.body) trigger.current.focus({ preventScroll: true }); }}>
        <div className="min-h-full pl-5 pr-3 min-[380px]:pr-6 md:pr-10 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3 md:pt-4">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-2">
            <p className="font-bold">Menu</p>
            <button aria-label="Close menu" onClick={() => dialog.current.close()} className="grid size-11 place-items-center rounded-xl hover:bg-blue-50"><LuX size={26} /></button>
          </div>
          {[["Home", "/"], ["All services", "/services/"], ...serviceLinks, ["About Us", "/about/"], ["Contact Us", contact]].map(([label, path]) =>
            <Link key={path} to={path} state={path === contact ? state : null} aria-current={pathname.replace(/\/$/, "") === path.split("?")[0].replace(/\/$/, "") ? "page" : undefined} onClick={() => dialog.current.close()}
              className={`block min-h-11 py-3 hover:text-secondary aria-[current=page]:text-secondary aria-[current=page]:underline underline-offset-4 ${serviceLinks.some(([, url]) => url === path) ? "pl-4 text-sm text-gray-600 border-l border-blue-200" : "font-semibold"}`}>
              {label}
            </Link>
          )}
          <Link to={contact + "#inquiry"} state={contact !== "/contact/" ? state : null} onClick={() => dialog.current.close()} className="action whitespace-nowrap mt-4 w-full">Free Consultation</Link>
        </div>
      </dialog>
    </>
  );
}
