import Services from "../components/services/Services.component";
import Banner from "../components/Banner/Banner.component";
import Testimonials from "../components/testimonials/Testimonials.component";
import Stats from "../components/stats/Stats.component";
import Process from "../components/process/Process.component";
import FreeMockup from "../components/free-mockup/FreeMockup.component";
import Faq from "../components/faq/Faq.component";
import Showcase from "../components/why-us/Showcase.component";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Banner />
      <Stats />
      <Services />
      <Process />
      <FreeMockup />
      <Showcase />
      <Testimonials />
      <Faq />
    </main>
  );
}
