import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../../utils/motion";
import { LuMail, LuMessageCircle, LuLinkedin } from "react-icons/lu";


const mockupTypes = new Map([
  ["homepage", "Free homepage mockup"],
  ["redesign", "Free redesign mockup"],
  ["bilingual", "Free bilingual homepage mockup"],
]);

const projectTypes = new Map([["seo", "SEO"], ["software", "Custom software"]]);

const ContactUs = () => {
  const { search } = useLocation();
  const [params, setParams] = useState(() => new URLSearchParams());
  const mockup = params.get("mockup");
  const request = mockupTypes.get(mockup);
  const project = mockup === "redesign" ? "Website redesign" : request ? "Website" : projectTypes.get(params.get("project")) || "";
  // The prerendered contact page has no query string. Personalize after hydration.
  useEffect(() => {
    setParams(new URLSearchParams(search));
  }, [search]);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackHref, setFallbackHref] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setStatus("");
    setStatusType("");
    setFallbackHref("");
    const formData = new FormData(form);
    formData.set("form-name", "contact");

    const subject = encodeURIComponent(request || "Project enquiry via teraonic.com");
    const body = encodeURIComponent(`Name: ${formData.get("First Name") || ""} ${formData.get("Last Name") || ""}\nEmail: ${formData.get("Email") || ""}\nProject type: ${formData.get("projectType") || "-"}\nBudget: ${formData.get("budget") || "-"}\n\n${formData.get("Message") || ""}`);
    const mailto = `mailto:info@teraonic.com?subject=${subject}&body=${body}`;

    try {
      const host = window.location.hostname;
      if (host === "localhost" || host === "127.0.0.1" || host === "") {
        throw new Error("Form submissions only work on the live site.");
      }
      const postForm = () => fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
        redirect: "manual",
      });
      let response;
      try {
        response = await postForm();
      } catch {
        // One retry: a dropped QUIC/HTTP3 connection can kill the first
        // POST before it reaches Netlify (seen live as Failed to fetch).
        await new Promise((resolve) => setTimeout(resolve, 800));
        response = await postForm();
      }

      // Strict checks: redirect/error/404 body = not captured. The browser
      // cannot verify Netlify stored it; that is the deploy live-test check.
      if (response.type === "opaqueredirect" || response.status >= 300) {
        throw new Error(`Unexpected form response: ${response.status}`);
      }
      const text = await response.text().catch(() => "");
      if (/Page Not Found/i.test(text)) {
        throw new Error("Form endpoint returned a 404 page.");
      }

      setStatus("Thanks. We’ve received your message.");
      setStatusType("success");
      form.reset();
    } catch (error) {
      console.error(error);
      setFallbackHref(mailto);
      setStatus("Your message could not be sent through the form, so nothing was submitted. Your text is still here. Please send it by email instead:");
      setStatusType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="pt-32 md:pt-36 pb-24 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeIn("up", 0.2)}
          className="glass-panel rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl"
        >
          {/* Left Col: Contact Info (Dark Theme) */}
          <div className="w-full md:w-2/5 bg-primary p-6 sm:p-12 text-white relative flex flex-col justify-between overflow-hidden">
            {/* Decorative Circles */}
            <div className="absolute top-10 right-10 w-20 h-20 bg-white/5 rounded-full blur-xl"></div>
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <h1 className="text-2xl md:text-3xl font-nura mb-4 uppercase tracking-wide leading-tight">{request || <>Let's Discuss Your <br /> Project</>}</h1>
              <p className="text-gray-400 mb-8 text-xs md:text-sm leading-relaxed max-w-sm">
                Tell us what you want to build. We will reply with the next steps.
              </p>

              <div className="flex flex-col gap-6">
                {/* Email Item */}
                <a href="mailto:info@teraonic.com" className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-all duration-300 border border-white/5 group-hover:border-secondary/50">
                    <LuMail className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold mb-1 group-hover:text-secondary transition-colors">Email Us</p>
                    <p className="font-semibold text-sm md:text-base text-white group-hover:text-secondary transition-colors">info@teraonic.com</p>
                  </div>
                </a>

                {/* WhatsApp Item */}
                <a href="https://wa.me/923219747270" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-all duration-300 border border-white/5 group-hover:border-secondary/50">
                    <LuMessageCircle className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold mb-1 group-hover:text-secondary transition-colors">WhatsApp</p>
                    <p className="font-semibold text-sm md:text-base text-white group-hover:text-secondary transition-colors">Chat with us</p>
                  </div>
                </a>

                {/* LinkedIn Item */}
                <a href="https://www.linkedin.com/company/teraonic-software-solutions/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-all duration-300 border border-white/5 group-hover:border-secondary/50">
                    <LuLinkedin className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold mb-1 group-hover:text-secondary transition-colors">LinkedIn</p>
                    <p className="font-semibold text-sm md:text-base text-white group-hover:text-secondary transition-colors">Connect with us</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-12 md:mt-auto">
              <p className="text-xs text-center md:text-left text-gray-600">© 2026 TeraOnic. All rights reserved.</p>
            </div>
          </div>

          {/* Right Col: Form */}
          <div className="w-full md:w-3/5 p-8 md:p-12 bg-white/50 backdrop-blur-sm">
            <p className="mb-6 text-sm text-gray-600 leading-relaxed">
              <span className="font-bold text-gray-800">Free consultation. No commitment.</span>{" "}
              {request
                ? "Tell us what your firm handles and where you practice. Include your website if you have one. Please leave out client names and case details."
                : "Tell us about your website, SEO or practice management needs. Please leave out client names, case details and payment records. No booking required."}
            </p>
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="Type" value={request || "Contact Us"} />
              <p className="hidden">
                <label>
                  Do not fill this out if you are human:{" "}
                  <input name="bot-field" />
                </label>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">First Name</label>
                  <input
                    className="bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    name="First Name"
                    placeholder="John"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Last Name</label>
                  <input
                    className="bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    name="Last Name"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <input
                  className="bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                  name="Email"
                  type="email"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="projectType" className="text-sm font-bold text-gray-700 ml-1">Project Type <span className="font-normal text-gray-500">(optional)</span></label>
                  <select
                    key={project}
                    id="projectType"
                    className="appearance-none bg-white bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2216%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%236b7280%22%20stroke-width=%222.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[position:right_1rem_center] bg-no-repeat border border-gray-200 rounded-xl pl-4 pr-11 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    name="projectType"
                    defaultValue={project}
                  >
                    <option value="">Select one (optional)</option>
                    <option value="Website">Website</option>
                    <option value="Website redesign">Website redesign</option>
                    <option value="SEO">Law firm SEO</option>
                    <option value="Custom software">Custom practice management software</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="budget" className="text-sm font-bold text-gray-700 ml-1">Budget Range <span className="font-normal text-gray-500">(optional)</span></label>
                  <select
                    id="budget"
                    className="appearance-none bg-white bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2216%22%20height=%2216%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%236b7280%22%20stroke-width=%222.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[position:right_1rem_center] bg-no-repeat border border-gray-200 rounded-xl pl-4 pr-11 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                    name="budget"
                    defaultValue=""
                  >
                    <option value="">Select one (optional)</option>
                    <option value="Under $1,000">Under $1,000</option>
                    <option value="$1,000–$3,000">$1,000–$3,000</option>
                    <option value="$3,000–$5,000">$3,000–$5,000</option>
                    <option value="$5,000+">$5,000+</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                <textarea
                  className="bg-white border border-gray-200 rounded-xl px-4 py-3 h-32 resize-none focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                  name="Message"
                  placeholder="How can we help you?"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-secondary text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-primary hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 mt-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? "Sending…" : request ? "Request Free Mockup" : "Send Message"}
              </button>
            </form>

            {status && (
              <p className={`mt-6 text-center text-sm font-medium py-2 rounded-lg ${statusType === "error" ? "text-red-700 bg-red-50" : "text-green-700 bg-green-50"}`}>
                {status}{" "}
                {fallbackHref && (
                  <a href={fallbackHref} className="font-bold underline">Email info@teraonic.com</a>
                )}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;
