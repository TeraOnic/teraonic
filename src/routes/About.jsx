import {
  LuUser,
  LuClipboardCheck,
  LuEye,
  LuKeyRound,
  LuClock,
  LuStar,
  LuCheck,
} from "react-icons/lu";
import builtWithYou from "../assets/about-built-with-you.webp";
import {
  TrustChips,
  CtaButton,
  SectionHeading,
  ProcessJourney,
} from "../components/services/ServicePageBits";

const values = [
  {
    icon: LuUser,
    title: "Talk to the founder",
    text: "You deal directly with the engineer building your product.",
  },
  {
    icon: LuClipboardCheck,
    title: "Fixed quote first",
    text: "Scope and price agreed in writing before work starts. No hourly surprises.",
  },
  {
    icon: LuEye,
    title: "You approve each step",
    text: "Design first, then build. Nothing moves ahead without your sign-off.",
  },
  {
    icon: LuKeyRound,
    title: "You own everything",
    text: "Code, domain and accounts in your name, handed over at launch.",
  },
];

const proof = [
  {
    icon: LuUser,
    title: "Talk to the founder directly",
    text: "No account managers between you and the work.",
  },
  {
    icon: LuClipboardCheck,
    title: "Fixed quote",
    text: "Agreed in writing before anything is built.",
  },
  {
    icon: LuClock,
    title: "Reply within one business day",
    text: "Send a message and we will reply with next steps.",
  },
  {
    icon: LuKeyRound,
    title: "You own it",
    text: "Code, domain and accounts, all in your name.",
  },
];

const process = [
  { step: "Message", text: "Tell us the goal. Reply within one business day." },
  { step: "Scope & quote", text: "Written scope and a fixed quote to approve." },
  { step: "Build", text: "Preview links as it comes together." },
  { step: "Launch", text: "Go live, with support after launch." },
];

export default function About() {
  return (
    <main className="relative overflow-hidden bg-white">
      {/* Header — split: copy left, visual proof panel right. No illustration. */}
      <section className="relative bg-[#f3f6fa] px-6 md:px-10 lg:px-12">

        <div className="relative max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center pt-32 md:pt-40 pb-20 md:pb-24">
          <header className="text-left">
            <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase">
              About TeraOnic
            </p>
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] text-primary mt-4">
              A small studio that works on your project directly.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mt-5 max-w-xl">
              We design and build websites, apps and software for businesses
              in different countries. You talk directly to the founder doing
              the work.
            </p>
            <div className="mt-7">
              <TrustChips
                align="left"
                chips={["Websites", "Mobile apps", "AI services", "Consultation"]}
              />
            </div>
            <div className="mt-8">
              <CtaButton align="left" />
            </div>
          </header>

          {/* Proof panel */}
          <aside className="relative rounded-[2rem] bg-[#0b2a4a] text-white p-8 md:p-10 shadow-2xl shadow-secondary/20 overflow-hidden">
            <div className="relative">
              <div className="flex items-end gap-4">
                <span className="text-6xl font-bold leading-none tracking-tight">5.0</span>
                <span className="pb-1">
                  <span className="flex gap-0.5" aria-label="Rated 5 out of 5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <LuStar key={i} size={20} className="text-amber-400" fill="currentColor" aria-hidden="true" />
                    ))}
                  </span>
                  <span className="block text-sm text-white/70 mt-1.5">Google rating · 3 reviews</span>
                </span>
              </div>

              <ul className="mt-8 divide-y divide-white/10">
                {proof.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 ring-1 ring-white/15 shrink-0">
                        <ItemIcon size={20} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-semibold">{item.title}</span>
                        <span className="block text-sm text-white/70 mt-0.5 leading-relaxed">{item.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* What working with us means */}
      <section className="bg-[#eef4fa] px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeading variant="index" eyebrow="Why TeraOnic" sub="Written scope, a fixed price, and direct contact.">
            Why work with us
          </SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group relative bg-white rounded-3xl border border-gray-200 shadow-sm p-6 text-center overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-secondary/10 hover:border-secondary/40"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span aria-hidden="true" className="absolute top-4 right-5 text-4xl font-bold text-secondary/10 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative inline-flex bg-secondary p-3.5 rounded-2xl shadow-md shadow-secondary/25 transition-transform duration-300 group-hover:scale-110">
                    <ItemIcon size={24} className="text-white" aria-hidden="true" />
                  </span>
                  <h3 className="font-bold text-primary mt-4">{item.title}</h3>
                  <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we work — visual journey, arrows + line vertically centred */}
      <section className="relative overflow-hidden bg-white px-6 md:px-10 lg:px-12 py-20 md:py-24">
        <div className="relative max-w-[1280px] mx-auto">
          <SectionHeading variant="index" eyebrow="Process" sub="Four steps, with your approval before anything is built.">
            How we work
          </SectionHeading>
          <ProcessJourney process={process} />
        </div>
      </section>

      {/* Built with you — bottom split: illustration + copy/CTA.
          mix-blend-multiply drops the illustration's white background
          into the page tint, so there is no white box edge. */}
      <section className="relative overflow-hidden bg-[#eef4fa] px-6 md:px-10 lg:px-12 pt-16 md:pt-20 pb-24 md:pb-32">
        <div className="relative max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <img
            src={builtWithYou}
            alt="Illustration of the founder building a client's website and app at his desk while talking with the client on a video call"
            width="1200"
            height="775" 
            loading="lazy"
            className="w-full h-auto mix-blend-multiply"
          />
          <div className="text-left">
            <p className="text-secondary text-xs font-bold tracking-[0.25em] uppercase">
              Start
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mt-3">
              You see the work as it happens.
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mt-4 max-w-md">
              You see it take shape and approve each step. You talk directly
              to the person building it, from the first message to launch.
            </p>
            <ul className="mt-6 space-y-3 font-medium text-primary">
              {[
                "Preview links as it comes together",
                "Your sign-off before anything moves ahead",
                "Support after launch, from the same person",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary/10 shrink-0">
                    <LuCheck size={14} className="text-secondary" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CtaButton align="left" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
