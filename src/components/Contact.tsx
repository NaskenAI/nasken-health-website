import { Mail } from "lucide-react";
import { BOOKING_URL, CONTACT_EMAIL, CONTACT_MAILTO, external } from "@/lib/links";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-ink-900 text-white">
      <div className="text-center px-4">
        <h2 className="text-4xl font-semibold text-white mb-4">Contact</h2>
        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
          Email us or book a 30-minute call to talk about your project.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={CONTACT_MAILTO}
            className="inline-flex items-center gap-2 rounded-lg px-5 py-3 font-medium border border-white/30 text-white hover:bg-white/10"
          >
            <Mail className="w-5 h-5 text-leaf-400" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          <a
            href={BOOKING_URL}
            {...external}
            className="rounded-lg px-5 py-3 font-medium text-white shadow-soft"
            style={{ background: "var(--btn)" }}
          >
            Book a 30-minute call
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
