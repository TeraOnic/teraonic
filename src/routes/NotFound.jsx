import { Link } from "react-router-dom";
import notFoundIllustration from "../assets/not-found-illustration.webp";

export default function NotFound() {
  return (
    <section className="relative z-0 min-h-[calc(100svh-5rem)] px-4 md:px-12 lg:px-20 py-6 md:py-8 overflow-hidden bg-[#f3f6fa] flex items-center justify-center">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-secondary font-bold tracking-widest uppercase mb-1 text-5xl md:text-7xl leading-none">404</p>
        <h1 className="text-2xl md:text-4xl font-nura text-primary mb-2">Page Not Found</h1>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-4">
          The page you are looking for does not exist or may have moved.
        </p>
        <img
          src={notFoundIllustration}
          alt="Illustration of a person with a map and compass finding the path back home"
          width="1200"
          height="735"
          className="w-full max-w-md md:max-w-lg max-h-[34svh] md:max-h-[40svh] object-contain h-auto mx-auto mix-blend-multiply mb-5"
        />
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="relative z-10 pointer-events-auto cursor-pointer bg-secondary text-white px-8 py-3 rounded-xl font-bold uppercase tracking-wider hover:bg-primary transition-all duration-300"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="relative z-10 pointer-events-auto cursor-pointer border border-primary text-primary px-8 py-3 rounded-xl font-bold uppercase tracking-wider hover:bg-primary hover:text-white transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
