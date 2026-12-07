import { Mail } from "lucide-react";
import Seo from "@/components/Seo";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  ADDRESS_LINES,
  external,
} from "@/lib/links";

export default function ContactPage() {
  return (
    <>
      <Seo
        path="/contact"
        title="Contact — Nasken Health"
        description="Contact Nasken Health by email or book a 30-minute call."
      />
      <section className="section section-y">
        <h1>Contact</h1>
        <p className="lead mt-3">
          Email us or book a 30-minute call to talk about your project. We work remotely
          with healthcare teams worldwide.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="card">
            <h2 className="text-[1.125rem] sm:text-[1.25rem]">Book a call</h2>
            <p className="mt-2 text-ink-muted">
              A 30-minute call, booked through Calendly.
            </p>
            <p className="mt-5">
              <a href={BOOKING_URL} {...external} className="btn-primary">
                Book a 30-minute call
              </a>
            </p>
          </div>
          <div className="card">
            <h2 className="text-[1.125rem] sm:text-[1.25rem]">Email</h2>
            <p className="mt-2">
              <a
                href={CONTACT_MAILTO}
                className="link inline-flex items-center gap-2 font-medium"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </p>
            <address className="mt-4 not-italic text-ink-muted">
              Nasken Inc.
              <br />
              {ADDRESS_LINES[0]}
              <br />
              {ADDRESS_LINES[1]}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
