import PoBack from "../../assets/PlaceOrder/PoBack.png";
import Group26 from "../../assets/PlaceOrder/Group26.png";
import { Link, useLocation } from "react-router-dom";
import { BOOKING_URL, MOCKUP_URL } from "../../siteConfig";

const closingCopy = {
  "/": {
    heading: "What could your firm’s website look like?",
    message: "Tell us a little about your practice. We’ll prepare a free homepage mockup so you can see our approach before committing.",
    action: "Get My Free Homepage Mockup",
    href: MOCKUP_URL,
  },
  "/services": {
    heading: "Tell us what your practice needs.",
    message: "Speak directly with our founder about your website or software requirements.",
    action: "Free Consultation",
    href: "/contact/",
  },
};

const PlaceOrderCard = () => {
  const { pathname } = useLocation();
  const copy = closingCopy[pathname.replace(/\/$/, "") || "/"];

  return (
    <div className="bg-[#f3f4f6]">
      <div
        className="bg-primary rounded-b-[50px] w-full h-auto min-h-[561px] bg-no-repeat bg-right flex flex-col justify-center items-center px-4 sm:px-6 lg:px-0"
        style={{ backgroundImage: `url(${PoBack})` }}
      >
        <h2 className="text-white font-nura text-[28px] sm:text-[32px] lg:text-[35px] font-bold text-center mt-8 ">
          {copy?.heading ?? "Start a Project"}
        </h2>
        <div className="w-full sm:w-[90%] lg:w-[70%] rounded-4xl h-auto lg:h-[303px] bg-secondary mt-10 mx-auto flex flex-row justify-between items-center overflow-hidden group p-6 lg:p-0 relative">
          <div
            className="mb-6 lg:my-[52px] mx-0 lg:mx-[60px] text-center lg:text-left"
            style={{ zIndex: 1 }}
          >
            {!copy && <p className="text-white text-[24px] sm:text-[28px] lg:text-[35px] font-bold">
              Tell us about your project
            </p>}
            <p className={copy ? "text-lg text-white mb-5 max-w-lg" : "text-sm text-white mt-4 mb-5"}>
              {copy?.message ?? "Leave a message and talk directly with our founder."}
            </p>
            <Link
              to={copy?.href ?? BOOKING_URL}
              className="inline-block bg-white border text-primary px-6 py-4 rounded-xl text-sm font-poppins font-semibold hover:bg-white hover:text-black transition-all duration-300"
            >
              {copy?.action ?? "Free Consultation"}
            </Link>
            <p className="text-xs text-white/90 mt-4">No commitment · Fixed price · No extra charges</p>
          </div>

          <img
            src={Group26}
            alt="" aria-hidden="true" width="600" height="600"
            className="absolute right-[-45%] xl:right-[-35%] 2xl:right-[-25%] max-lg:top-[-85%] max-sm:top-[-200px] opacity-70 lg:opacity-100 z-0 lg:w-auto group-hover:transition-transform duration-300 ease-in-out group-hover:scale-125"
          />
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderCard;
