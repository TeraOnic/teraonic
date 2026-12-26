import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BOOKING_URL } from "../../siteConfig";
import { motion, AnimatePresence } from "framer-motion";
import { RxHamburgerMenu } from "react-icons/rx";
import { LuMail } from "react-icons/lu";
import PrimaryBtn from "../primary-btn/PrimaryBtn.component";
import Sidebar from "../sidebar/Sidebar.component";
import { navLinkHover } from "../../utils/motion";

export default function NavigationBar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isCurrent = (path) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`w-full fixed top-0 left-0 z-50 flex justify-center transition-all duration-300 ${scrolled ? "glass-panel border-b border-gray-100" : "bg-white/50 backdrop-blur-sm border-transparent"
        }`}
    >
      <div className="font-poppins flex justify-between items-center gap-1 min-[380px]:gap-4 py-3 md:py-4 px-3 min-[380px]:px-6 md:px-10 lg:px-8 xl:px-12 w-full max-w-[1280px]">
        {/* Logo */}
        <motion.img
          whileHover={{ scale: 1.05 }}
          src="/teraonic-logo.svg"
          alt="TeraOnic Software Solutions logo"
          width="838"
          height="296"
          className="w-24 min-[380px]:w-28 sm:w-32 md:w-36 xl:w-40 h-auto shrink-0 cursor-pointer"
          onClick={() => navigate("/")}
        />

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-5 xl:gap-9 items-center text-sm font-medium text-gray-600 whitespace-nowrap">
          {[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "About Us", path: "/about" },
            { name: "Contact Us", path: "/contact" }
          ].map((item) => {
            const isActive = isCurrent(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                aria-current={isActive ? "page" : undefined}
                className={`relative group transition-colors duration-300 ${isActive ? "text-secondary font-semibold" : "text-gray-600 hover:text-secondary"}`}
              >
                <motion.span variants={navLinkHover} whileHover="hover" className="inline-block">
                  {item.name}
                </motion.span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-secondary rounded-full"
                  />
                )}
                {!isActive && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 md:gap-4 items-center shrink-0">
          <div className="hidden lg:block shrink-0">
            <PrimaryBtn
              onClick={() => navigate(BOOKING_URL)}
              text="Free Consultation"
              icon={LuMail}
              className="w-auto shrink-0 whitespace-nowrap px-5 py-3"
            />
          </div>

          <Link
            to={BOOKING_URL}
            className="lg:hidden whitespace-nowrap bg-secondary text-white text-xs font-semibold px-2 min-[380px]:px-3.5 py-2 rounded-xl"
          >
            Free Consultation
          </Link>

          <motion.div
            whileTap={{ scale: 0.9 }}
            role="button"
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-full cursor-pointer hover:bg-gray-100/50"
            onClick={() => setSidebarOpen(true)}
          >
            <RxHamburgerMenu size={28} className="text-secondary" />
          </motion.div>

          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
      </div>
    </motion.nav>
  );
}
