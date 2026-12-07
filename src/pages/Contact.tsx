import { Helmet } from "react-helmet-async";
import { Mail } from "lucide-react";
import Footer from "@/components/Footer";
import { BOOKING_URL, CONTACT_EMAIL, CONTACT_MAILTO, external } from "@/lib/links";

export default function Contact() {
  return (
    <main className="bg-white text-ink-900">
      <Helmet>
        <meta
          name="description"
          content="Contact Nasken Health by email or book a 30-minute call."
        />
      </Helmet>

      <section className="section py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">Contact</h1>
        <p className="text-ink-900/70 max-w-2xl mx-auto mb-10">
          Email us or book a 30-minute call to talk about your project.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={CONTACT_MAILTO}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-300 px-5 py-3 text-ink-900 hover:border-ink-900 transition"
          >
            <Mail className="w-5 h-5 text-leaf-700" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          <a
            href={BOOKING_URL}
            {...external}
            className="inline-flex items-center justify-center rounded-lg border-2 border-ink-900 px-5 py-3 text-ink-900 hover:bg-ink-900 hover:text-white transition"
          >
            Book a 30-minute call
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
