import { LinkedinIcon, MapPin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import {
  ADDRESS_LINES,
  COMPANY_LINKEDIN_URL,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  FACEBOOK_URL,
  NASKEN_URL,
  external,
} from "@/lib/links";

const linkClass = "hover:text-white";

// Shared footer for every page. Links to home-page sections use "/#id"; the
// home page scrolls to the hash after it renders.
const Footer = () => {
  return (
    <footer className="bg-ink-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* top grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company / Address */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Nasken Health</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Nasken Health is the healthcare practice of Nasken Inc., Boston. For work outside
              healthcare, see{" "}
              <a
                href={NASKEN_URL}
                {...external}
                className="hover:text-leaf-300 underline underline-offset-4"
              >
                nasken.ai
              </a>
            </p>
            <div className="space-y-2 text-sm text-white/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-leaf-400" aria-hidden="true" />
                <span>
                  {ADDRESS_LINES[0]}
                  <br />
                  {ADDRESS_LINES[1]}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-leaf-400" aria-hidden="true" />
                <a href={CONTACT_MAILTO} className="hover:text-leaf-300 underline underline-offset-4">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav aria-label="Footer" className="flex flex-col space-y-2 text-white/80">
              <Link to="/#services" className={linkClass}>
                Services
              </Link>
              <Link to="/#work" className={linkClass}>
                Work
              </Link>
              <Link to="/about" className={linkClass}>
                About
              </Link>
              <Link to="/careers" className={linkClass}>
                Careers
              </Link>
              <Link to="/contact" className={linkClass}>
                Contact
              </Link>
              <a href={NASKEN_URL} {...external} className={linkClass}>
                Nasken
              </a>
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4">Social</h4>
            <div className="flex items-center space-x-5">
              <a
                href={COMPANY_LINKEDIN_URL}
                {...external}
                className="flex items-center text-white/80 hover:text-white transition-colors"
              >
                <LinkedinIcon className="w-5 h-5 mr-2 text-leaf-400" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={FACEBOOK_URL}
                {...external}
                className="flex items-center text-white/80 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-5 h-5 mr-2 text-leaf-400"
                >
                  <path d="M22.676 0H1.324C.593 0 0 .593 0 1.324v21.352C0 23.407.593 24 1.324 24h11.495v-9.294H9.692v-3.622h3.127V8.413c0-3.1 1.893-4.788 4.657-4.788 1.324 0 2.463.098 2.795.142v3.24l-1.92.001c-1.504 0-1.796.715-1.796 1.763v2.313h3.588l-.467 3.622h-3.121V24h6.117C23.407 24 24 23.407 24 22.676V1.324C24 .593 23.407 0 22.676 0" />
                </svg>
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* divider */}
        <div className="h-px w-full bg-white/10 mb-6" />

        {/* bottom bar */}
        <div className="text-center text-white/70 text-sm">
          <p>© 2026 Nasken Inc.</p>
          <p className="mt-2">
            <Link to="/privacy" className="hover:text-white underline underline-offset-4">
              Privacy Policy
            </Link>{" "}
            ·{" "}
            <Link to="/terms" className="hover:text-white underline underline-offset-4">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
