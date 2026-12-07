// src/components/Hero.tsx
import { Link } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";
import { BOOKING_URL, external } from "@/lib/links";

const navLink = "text-white/80 hover:text-leaf-400";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-900 text-white">
      {/* Background image with green-tinted overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 15% 10%, rgba(16,185,129,.18), transparent 60%), radial-gradient(700px 420px at 85% 15%, rgba(5,150,105,.16), transparent 60%)",
        }}
      />

      {/* Top-right nav */}
      <nav
        aria-label="Main"
        className="absolute top-6 left-4 right-4 sm:left-auto sm:right-6 z-20 flex flex-wrap items-center justify-end gap-x-6 gap-y-3 text-sm"
      >
        <a href="#services" className={navLink}>
          Services
        </a>
        <a href="#work" className={navLink}>
          Work
        </a>
        <Link to="/about" className={navLink}>
          About
        </Link>
        <Link to="/careers" className={navLink}>
          Careers
        </Link>
        <Link to="/contact" className={navLink}>
          Contact
        </Link>
        <a
          href={BOOKING_URL}
          {...external}
          className="rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 font-medium text-white shadow-soft"
          style={{ background: "var(--btn)" }}
        >
          Book a call
        </a>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Nasken Health</h1>
        <p className="text-xl md:text-2xl text-white/85 mb-8">
          Technical assessments, healthcare data engineering and clinical AI evaluation for
          digital health teams.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={BOOKING_URL}
            {...external}
            className="rounded-lg px-5 py-3 font-medium text-white shadow-soft"
            style={{ background: "var(--btn)" }}
          >
            Book a 30-minute call
          </a>

          <Link
            to="/contact"
            className="rounded-lg px-5 py-3 font-medium border border-white/30 text-white hover:bg-white/10"
          >
            Contact us
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10" aria-hidden="true">
        <div className="w-6 h-10 border-2 border-leaf-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-leaf-400 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
