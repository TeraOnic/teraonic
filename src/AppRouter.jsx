import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./routes/Layout";
import Home from "./routes/Home";
import NotFound from "./routes/NotFound";

const About = lazy(() => import("./routes/About"));
const Contact = lazy(() => import("./routes/Contact"));
const Services = lazy(() => import("./routes/Services"));
const ServiceDetail = lazy(() => import("./routes/ServiceDetail"));
const LawFirmWebsiteDesign = lazy(() => import("./routes/LawFirmWebsiteDesign"));
const LawFirmWebsiteCost = lazy(() => import("./routes/LawFirm"));

export default function AppRouter() {
  return (
    <Suspense fallback={<p role="status" className="p-8 text-center">Loading…</p>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="law-firm-website-design" element={<LawFirmWebsiteDesign />} />
          <Route path="law-firm-website-cost" element={<LawFirmWebsiteCost />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
