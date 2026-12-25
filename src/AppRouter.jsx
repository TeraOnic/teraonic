import { Routes, Route } from "react-router-dom";
import Home from "./routes/Home";
import Layout from "./routes/Layout";
import About from "./routes/About";
import Contact from "./routes/Contact";
import Services from "./routes/Services";
import ServiceDetail from "./routes/ServiceDetail";
import NotFound from "./routes/NotFound";
import { LawFirmWebsiteDesign, LawFirmWebsiteCost } from "./routes/LawFirm";

export default function AppRouter() {
  return (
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
  );
}
