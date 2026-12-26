import { useContactSearch } from "../../useContactSearch";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LuChevronDown, LuMail } from "react-icons/lu";
import { serviceLinks } from "../../siteConfig";
import Sidebar from "../sidebar/Sidebar.component";

export default function NavigationBar() {
  const search = useContactSearch();
  const { pathname, state } = useLocation();
  const contact = /^\/contact\/?$/.test(pathname) ? "/contact/" + search : "/contact/";
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (!menu.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50 bg-white/98 backdrop-blur-sm border-b border-gray-100">
      <div className="mx-auto flex justify-between items-center gap-1 py-3 md:py-4 px-3 min-[380px]:px-6 md:px-10 lg:px-8 xl:px-12 max-w-[1280px]">
        <Link to="/" aria-label="TeraOnic home">
          <img src="/teraonic-logo.svg" alt="TeraOnic" width="838" height="296" className="w-24 min-[380px]:w-28 sm:w-32 md:w-36 xl:w-40" />
        </Link>
        <div className="hidden lg:flex gap-8 items-center text-sm font-medium text-gray-600">
          <NavLink className="nav-item" to="/">Home</NavLink>
          <div ref={menu} className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
            onKeyDown={e => { if (e.key === "Escape") { setOpen(false); toggle.current.focus(); } }}>
            <button ref={toggle} aria-expanded={open} aria-controls="service-links" onClick={() => setOpen(!open)}
              className={`nav-item flex gap-1 items-center ${/^\/(services|law-firm-)/.test(pathname) ? "text-secondary" : ""}`}>
              Services <LuChevronDown className={open ? "rotate-180" : ""} />
            </button>
            <div id="service-links" hidden={!open} className="absolute top-full -left-5 w-72 rounded-2xl p-2 bg-white shadow-xl border border-gray-100">
              {[["All services", "/services/"], ...serviceLinks].map(([label, url]) =>
                <NavLink key={url} end to={url} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 hover:bg-blue-50 hover:text-secondary aria-[current=page]:text-secondary">{label}</NavLink>
              )}
            </div>
          </div>
          <Link className="nav-item" to="/about/" aria-current={/^\/about\/?$/.test(pathname) ? "page" : undefined}>About Us</Link>
          <NavLink className="nav-item" to={contact} state={state}>Contact Us</NavLink>
        </div>
        <div className="hidden lg:block">
          <Link className="action whitespace-nowrap" to={contact + "#inquiry"} state={contact !== "/contact/" ? state : null}><LuMail size={17} /> Free Consultation</Link>
        </div>
        <Sidebar contact={contact} />
      </div>
    </nav>
  );
}
