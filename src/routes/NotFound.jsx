import { Link } from "react-router-dom";
import illustration from "../assets/not-found-illustration.webp";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-5 sm:px-8 pt-28 lg:pt-36 pb-14 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <p className="text-secondary font-bold tracking-widest mb-3">404</p>
        <h1 className="page-title">We couldn’t find that page.</h1>
        <p className="mt-4 text-gray-600">The link may be outdated, or the page may have moved.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link to="/" className="action">Back to homepage</Link>
          <Link to="/services/" className="inline-link">Explore services</Link>
          <Link to="/contact/" className="inline-link">Contact us</Link>
        </div>
      </div>
      <img src={illustration} width="1200" height="735" className="mx-auto max-w-full w-72 md:w-full" alt="" />
    </main>
  );
}
