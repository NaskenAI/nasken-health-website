import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import SectionLink from "@/components/SectionLink";
import { BOOKING_URL, external } from "@/lib/links";

const linkClass = "text-ink hover:text-accent transition-colors";
const activeClass = "text-accent underline underline-offset-8 decoration-2";

export default function Header() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  // The menu is open only for the location it was opened on, so any navigation
  // (a menu link, back/forward, a hash change) closes it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === location.key;
  const toggle = () => setOpenAt(open ? null : location.key);
  const close = () => setOpenAt(null);

  // Escape closes the menu and returns focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenAt(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const items = (onNavigate?: () => void, itemClass = linkClass) => (
    <>
      <SectionLink id="services" className={itemClass} onNavigate={onNavigate}>
        Services
      </SectionLink>
      <SectionLink id="work" className={itemClass} onNavigate={onNavigate}>
        Work
      </SectionLink>
      <NavLink
        to="/about"
        className={({ isActive }) => `${itemClass} ${isActive ? activeClass : ""}`}
        onClick={onNavigate}
      >
        About
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) => `${itemClass} ${isActive ? activeClass : ""}`}
        onClick={onNavigate}
      >
        Contact
      </NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="section flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="text-lg font-semibold tracking-tight text-ink"
          aria-label="Nasken Health, home"
        >
          Nasken Health
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-8">
          {items()}
        </nav>

        <div className="flex items-center gap-2">
          <a href={BOOKING_URL} {...external} className="btn-primary btn-sm">
            Book a call
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-ink/5"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={toggle}
          >
            {open ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="md:hidden border-t border-line bg-paper"
      >
        <div className="section flex flex-col py-2">
          {items(close, `${linkClass} block py-3 text-lg`)}
        </div>
      </nav>
    </header>
  );
}
