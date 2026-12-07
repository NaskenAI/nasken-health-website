import { ClipboardCheck, Database, FileSearch } from "lucide-react";
import { BOOKING_URL, CONTACT_MAILTO, external } from "@/lib/links";

const services = [
  {
    Icon: ClipboardCheck,
    title: "Technical assessment for digital health teams",
    text: "A two-week review of your product's architecture, data handling and engineering practices, for a fixed fee. It ends with a written report and a prioritised roadmap.",
  },
  {
    Icon: Database,
    title: "Healthcare data and FHIR engineering",
    text: "We convert legacy CSV and EHR exports to FHIR, map local codes to standard terminologies and validate the output against the relevant profiles. You receive the converted data and a data-quality report.",
  },
  {
    Icon: FileSearch,
    title: "Clinical AI evaluation",
    text: "We test AI-generated clinical text, such as AI scribe notes, against its source. You receive written test sets and measured results.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-ink-900 text-white">
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-semibold text-white mb-4">Services</h2>
        <p className="text-lg text-white/80 max-w-3xl mx-auto">
          Consulting for teams building digital health products.
        </p>
      </div>

      <div className="section grid md:grid-cols-3 gap-8">
        {services.map(({ Icon, title, text }) => (
          <div
            key={title}
            className="rounded-xl border border-white/10 p-8 flex flex-col hover:shadow-soft transition"
            style={{ background: "var(--card)" }}
          >
            <Icon className="w-7 h-7 text-leaf-400 mb-4" aria-hidden="true" />
            <h3 className="font-semibold text-lg mb-3">{title}</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-6 flex-1">{text}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a
                href={BOOKING_URL}
                {...external}
                className="font-medium text-leaf-400 hover:text-leaf-300 underline underline-offset-4"
              >
                Book a call
              </a>
              <a
                href={CONTACT_MAILTO}
                className="text-white/80 hover:text-white underline underline-offset-4"
              >
                Email us
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
