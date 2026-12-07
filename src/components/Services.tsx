import { SERVICES } from "@/lib/services";
import { BOOKING_URL, CONTACT_MAILTO, external } from "@/lib/links";

// Five equal rows: name | description | what the client receives + links.
// Rows stack on small screens.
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

        <ol className="mt-8 grid gap-4">
          {SERVICES.map(({ Icon, title, text, receives }) => (
            <li
              key={title}
              className="card grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.1fr)] md:gap-8"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-tint">
                  <Icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="pt-1.5">{title}</h3>
              </div>

              <p className="text-ink-muted">{text}</p>

              <div className="flex flex-col border-t border-line pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="text-sm font-semibold text-ink">You receive</p>
                <p className="mt-1 flex-1 text-ink-muted">{receives}</p>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  <a href={BOOKING_URL} {...external} className="link font-medium">
                    Book a call
                  </a>
                  <a href={CONTACT_MAILTO} className="link">
                    Email us
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
