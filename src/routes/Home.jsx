import Services from "../components/services/Services.component";
import Banner from "../components/Banner/Banner.component";
import ToolsAndTechnology from "../components/tools-and-technology/Tools-and-tech.component";
import Testimonials from "../components/testimonials/Testimonials.component";
import Stats from "../components/stats/Stats.component";
import Process from "../components/process/Process.component";
import WhyUs from "../components/why-us/Why-Us.component";
import FreeMockup from "../components/free-mockup/FreeMockup.component";
import Faq from "../components/faq/Faq.component";
import Showcase from "../components/why-us/Showcase.component";

export default function Home() {
  return (
    <>
      <Banner />
      <Stats />
      <Services />
      <Showcase />
      <Process />
      <FreeMockup />
      <WhyUs />
      <Testimonials />
      <Faq />
      <ToolsAndTechnology />
    </>
  );
}
