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

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-y">
      <div className="section">
        <h2 id="services-heading">Services</h2>
        <p className="lead mt-3">Consulting for teams building digital health products.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map(({ Icon, title, text }) => (
            <article key={title} className="card flex flex-col">
              <Icon className="h-7 w-7 text-accent" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4">{title}</h3>
              <p className="mt-3 flex-1 text-ink-muted">{text}</p>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <a href={BOOKING_URL} {...external} className="link font-medium">
                  Book a call
                </a>
                <a href={CONTACT_MAILTO} className="link">
                  Email us
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
