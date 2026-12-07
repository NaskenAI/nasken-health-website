import { SERVICES } from "@/lib/services";
import { BOOKING_URL, CONTACT_MAILTO, external } from "@/lib/links";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-y">
      <div className="section">
        <div className="md:flex md:items-end md:justify-between md:gap-8">
          <h2 id="services-heading">Services</h2>
          <p className="lead mt-2 md:mt-0">
            Consulting for teams building digital health products.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {SERVICES.map(({ Icon, title, text }) => (
            <article key={title} className="card flex flex-col">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-tint">
                <Icon
                  className="h-5 w-5 text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-4">{title}</h3>
              <p className="mt-2 flex-1 text-ink-muted">{text}</p>
              <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4">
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
