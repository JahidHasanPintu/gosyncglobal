import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

import { company, industries, services } from "@/content/site";

import { Logo } from "./Logo";

const linkClass = "text-sm text-navy-muted transition-colors hover:text-navy-foreground";
const headingClass =
  "font-display text-xs font-bold tracking-[0.18em] text-navy-foreground uppercase";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-navy-muted">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo tone="dark" />
          <p className="mt-5 max-w-xs font-display text-lg font-semibold text-navy-foreground">
            {company.tagline}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Reservation, dispatch and customer support for ground transportation companies.
          </p>
          <ul className="mt-6 space-y-3">
            <li>
              <a href={`mailto:${company.email}`} className={`${linkClass} inline-flex items-center gap-2.5`}>
                <Mail className="size-4 text-brand-light" /> {company.email}
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className={`${linkClass} inline-flex items-center gap-2.5`}>
                <Phone className="size-4 text-brand-light" /> {company.phone}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className={headingClass}>Company</p>
          <ul className="mt-5 space-y-3">
            <li><Link to="/about" className={linkClass}>About Us</Link></li>
            <li><Link to="/how-it-works" className={linkClass}>How It Works</Link></li>
            <li><Link to="/why-gosync" className={linkClass}>Why GoSync</Link></li>
            <li><Link to="/contact" className={linkClass}>Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <p className={headingClass}>Services</p>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={headingClass}>Industries</p>
          <ul className="mt-5 space-y-3">
            {industries.map((i) => (
              <li key={i.slug}>
                <Link to="/industries/$slug" params={{ slug: i.slug }} className={linkClass}>
                  {i.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-line">
        <div className="shell flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GoSync Global. All rights reserved.</p>
          <p>gosyncglobal.com</p>
        </div>
      </div>
    </footer>
  );
}
