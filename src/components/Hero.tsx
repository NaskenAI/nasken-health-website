import { BOOKING_URL, external } from "@/lib/links";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-line bg-white">
      <div className="section py-20 sm:py-28">
        <h1 id="hero-heading" className="max-w-[22ch] sm:text-[2.75rem]">
          Healthcare technology consulting for digital health teams.
        </h1>
        <p className="lead mt-5 text-lg sm:text-xl">
          Technical assessments, healthcare data and FHIR engineering, and clinical AI
          evaluation, from Boston.
        </p>
        <div className="mt-8">
          <a href={BOOKING_URL} {...external} className="btn-primary">
            Book a 30-minute call
          </a>
        </div>
      </div>
    </section>
  );
}
