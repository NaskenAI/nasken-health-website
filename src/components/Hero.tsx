import { ArrowRight } from "lucide-react";
import SectionLink from "@/components/SectionLink";
import { SERVICES } from "@/lib/services";
import { BOOKING_URL, external } from "@/lib/links";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-white border-b border-line">
      <div className="section grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <h1 id="hero-heading" className="max-w-[20ch] sm:text-[2.75rem]">
            Healthcare technology consulting for digital health teams.
          </h1>
          <p className="lead mt-4 text-lg">
            Technical assessments, healthcare data and FHIR engineering, and clinical AI
            evaluation. We work remotely with healthcare teams worldwide.
          </p>
          <div className="mt-7">
            <a href={BOOKING_URL} {...external} className="btn-primary">
              Book a 30-minute call
            </a>
          </div>
        </div>

        {/* Summary of the three services, linking to the Services section */}
        <div className="hidden lg:block rounded-lg border border-line bg-paper p-6">
          <p className="eyebrow">Services</p>
          <ul className="mt-3 divide-y divide-line">
            {SERVICES.map(({ Icon, title }) => (
              <li key={title}>
                <SectionLink
                  id="services"
                  className="group flex items-center gap-3 py-3 text-ink hover:text-accent"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-tint">
                    <Icon
                      className="h-5 w-5 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="flex-1 font-medium">{title}</span>
                  <ArrowRight
                    className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
