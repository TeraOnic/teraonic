import EmailRequest from "../components/EmailRequest";
import Services from "../components/services/Services.component";
import Banner from "../components/Banner/Banner.component";
import Testimonials from "../components/testimonials/Testimonials.component";
import Stats from "../components/stats/Stats.component";
import Process from "../components/process/Process.component";
import Faq from "../components/faq/Faq.component";
import Showcase from "../components/why-us/Showcase.component";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Banner />
      <Stats />
      <Services />
      <section className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12 mb-10 md:mb-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-4 py-5 sm:p-9 rounded-3xl bg-[#eff6fc] border border-blue-100">
          <div>
            <h2 className="font-nura text-xl sm:text-3xl text-balance">Prefer to talk by email?</h2>
            <p className="mt-2 text-gray-600">Leave your email and our founder will contact you personally.</p>
          </div>
          <EmailRequest source="services" />
        </div>
      </section>
      <Testimonials />
      <Process />
      <Showcase />
      <Faq />
    </main>
  );
}
