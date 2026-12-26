import { Navigate, useParams, useLocation } from "react-router-dom";
import { serviceBySlug } from "../servicesData";
import NotFound from "./NotFound";
import Redesign from "./Redesign";
import LocalSeo from "./LocalSeo";
import PracticeManagement from "./PracticeManagement";

const pages = new Map([
  ["law-firm-website-redesign", Redesign],
  ["law-firm-seo", LocalSeo],
  ["legal-practice-management", PracticeManagement],
]);
const redirects = new Map([
  ["web-development", "/law-firm-website-design/"],
  ["consultation", "/contact/"],
  ["app-development", "/services/"],
  ["ai-services", "/services/"],
]);

export default function ServiceDetail() {
  const { slug } = useParams();
  const { search } = useLocation();
  if (redirects.has(slug)) return <Navigate replace to={redirects.get(slug) + search} />;
  const Page = pages.get(slug);
  return Page ? <Page service={serviceBySlug(slug)} /> : <NotFound />;
}
