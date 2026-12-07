import { UserRound } from "lucide-react";
import Seo from "@/components/Seo";
import { BOOKING_URL, FOUNDER_LINKEDIN_URL, NASKEN_URL, external } from "@/lib/links";

export default function About() {
  return (
    <>
      <Seo
        path="/about"
        title="About — Nasken Health"
        description="Nasken Health is the healthcare practice of Nasken Inc., founded by Sandesh GV in 2025 and based in Boston."
      />
      <section className="section section-y">
        <h1>About</h1>

        <div className="mt-10 grid gap-8 sm:grid-cols-[160px_1fr] sm:gap-10">
          {/* Headshot placeholder. Replace with:
              <img src="/images/sandesh-gv.jpg" alt="Sandesh GV" width="160" height="160" className="h-40 w-40 rounded-full object-cover" /> */}
          <div
            className="flex h-40 w-40 items-center justify-center rounded-full border border-line bg-white"
            role="img"
            aria-label="Photo of Sandesh GV to be added"
          >
            <UserRound className="h-16 w-16 text-ink-muted/60" strokeWidth={1.5} aria-hidden="true" />
          </div>

          <div className="max-w-prose">
            <h2>Sandesh GV</h2>
            <p className="mt-1 font-medium text-accent">Founder</p>
            <p className="mt-4 text-ink-muted">
              Nasken Health is the healthcare practice of Nasken Inc., founded by Sandesh GV in
              2025. Sandesh has worked as a software engineer for more than 13 years, at Bosch,
              Oracle and Meta. He is a member of the HIMSS Digital Transformation Committee and an
              IEEE Senior Member, and holds an MS in Engineering from the University of
              Massachusetts Amherst. He is based in Boston.
            </p>

            <ul className="mt-6 space-y-2">
              <li>
                <a href={FOUNDER_LINKEDIN_URL} {...external} className="link">
                  Sandesh GV on LinkedIn
                </a>
              </li>
              <li>
                <a href={NASKEN_URL} {...external} className="link">
                  nasken.ai
                </a>{" "}
                <span className="text-ink-muted">
                  — Sandesh's earlier work and Nasken's consultancy outside healthcare
                </span>
              </li>
            </ul>

            <p className="mt-8">
              <a href={BOOKING_URL} {...external} className="btn-primary">
                Book a 30-minute call
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
