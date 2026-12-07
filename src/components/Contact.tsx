import { Mail } from "lucide-react";
import { BOOKING_URL, CONTACT_EMAIL, CONTACT_MAILTO, external } from "@/lib/links";

// Contact band at the end of the home page.
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-accent-tint"
    >
      <div className="section flex flex-col gap-6 py-10 sm:py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="contact-heading">Contact</h2>
          <p className="mt-2 text-ink-muted">
            Email us or book a 30-minute call to talk about your project. We work
            remotely with healthcare teams worldwide.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={CONTACT_MAILTO} className="btn-secondary">
            <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          <a href={BOOKING_URL} {...external} className="btn-primary">
            Book a 30-minute call
          </a>
        </div>
      </div>
    </section>
  );
}
