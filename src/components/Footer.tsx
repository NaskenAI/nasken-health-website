import { Link } from "react-router-dom";
import {
  ADDRESS_LINES,
  COMPANY_LINKEDIN_URL,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  NASKEN_URL,
  external,
} from "@/lib/links";

const linkClass = "text-ink-muted hover:text-accent underline-offset-4 hover:underline";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="section py-12 grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-semibold text-ink mb-3">Nasken Health</p>
          <p className="text-ink-muted max-w-prose mb-4">
            Nasken Health is the healthcare practice of Nasken Inc., Boston. For work outside
            healthcare, see{" "}
            <a href={NASKEN_URL} {...external} className="link">
              nasken.ai
            </a>
          </p>
          <address className="not-italic text-ink-muted">
            {ADDRESS_LINES[0]}
            <br />
            {ADDRESS_LINES[1]}
            <br />
            <a href={CONTACT_MAILTO} className="link">
              {CONTACT_EMAIL}
            </a>
          </address>
        </div>

        <div>
          <h2 className="text-base sm:text-base font-semibold mb-3">Links</h2>
          <ul className="space-y-2">
            <li>
              <a href={NASKEN_URL} {...external} className={linkClass}>
                Nasken
              </a>
            </li>
            <li>
              <a href={COMPANY_LINKEDIN_URL} {...external} className={linkClass}>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base sm:text-base font-semibold mb-3">Legal</h2>
          <ul className="space-y-2">
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={linkClass}>
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="section py-5 text-sm text-ink-muted">© 2026 Nasken Inc.</p>
      </div>
    </footer>
  );
}
