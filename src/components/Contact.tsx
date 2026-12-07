import { Mail } from "lucide-react";
import { BOOKING_URL, CONTACT_EMAIL, CONTACT_MAILTO, external } from "@/lib/links";

type Props = {
  /** Heading level: h2 inside the home page, h1 on the /contact page. */
  as?: "h1" | "h2";
};

export default function Contact({ as: Heading = "h2" }: Props) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-y border-t border-line bg-white">
      <div className="section">
        <Heading id="contact-heading">Contact</Heading>
        <p className="lead mt-3">Email us or book a 30-minute call to talk about your project.</p>
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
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
