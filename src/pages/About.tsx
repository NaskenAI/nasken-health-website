import { Helmet } from "react-helmet-async";
import { LinkedinIcon, ExternalLink, UserRound } from "lucide-react";
import Footer from "@/components/Footer";
import { BOOKING_URL, FOUNDER_LINKEDIN_URL, NASKEN_URL, external } from "@/lib/links";

export default function About() {
  return (
    <main className="bg-white text-ink-900">
      <Helmet>
        <meta
          name="description"
          content="Nasken Health is the healthcare practice of Nasken Inc., founded by Sandesh GV in 2025 and based in Boston."
        />
      </Helmet>

      <section className="section py-16">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-10 text-center">
          About
        </h1>

        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-8 items-center sm:items-start">
          {/* Headshot placeholder: replace with <img src="/images/sandesh-gv.jpg" alt="Sandesh GV" ... /> */}
          <div
            className="w-40 h-40 shrink-0 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center"
            role="img"
            aria-label="Photo of Sandesh GV to be added"
          >
            <UserRound className="w-16 h-16 text-slate-400" aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Sandesh GV</h2>
            <p className="text-leaf-700 font-medium mb-4">Founder</p>
            <p className="text-ink-900/80 leading-relaxed mb-6">
              Nasken Health is the healthcare practice of Nasken Inc., founded by Sandesh GV in
              2025. Sandesh has worked as a software engineer for more than 13 years, at Bosch,
              Oracle and Meta. He is a member of the HIMSS Digital Transformation Committee and an
              IEEE Senior Member, and holds an MS in Engineering from the University of
              Massachusetts Amherst. He is based in Boston.
            </p>

            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={FOUNDER_LINKEDIN_URL}
                  {...external}
                  className="inline-flex items-center gap-2 text-leaf-700 hover:text-leaf-800 underline underline-offset-4"
                >
                  <LinkedinIcon className="w-4 h-4" aria-hidden="true" />
                  Sandesh GV on LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={NASKEN_URL}
                  {...external}
                  className="inline-flex items-center gap-2 text-leaf-700 hover:text-leaf-800 underline underline-offset-4"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  nasken.ai: Sandesh's earlier work and Nasken's consultancy outside healthcare
                </a>
              </li>
            </ul>

            <a
              href={BOOKING_URL}
              {...external}
              className="inline-flex mt-8 items-center justify-center rounded-lg border-2 border-ink-900 px-5 py-3 text-ink-900 hover:bg-ink-900 hover:text-white transition"
            >
              Book a 30-minute call
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
