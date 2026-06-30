import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Phone, MapPin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)]">
      <div className="container-x py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="font-display text-3xl">
              45<span className="text-accent">°</span>Angels
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              An interior design studio in Polokwane crafting quiet, considered spaces
              for residences, hospitality and commercial environments across South Africa.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="grid size-10 place-items-center rounded-full border border-white/15 hover:border-accent hover:text-accent transition-colors"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-white/15 hover:border-accent hover:text-accent transition-colors"
              >
                <Linkedin className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <div className="eyebrow text-accent">Studio</div>
            <ul className="mt-6 space-y-3 text-sm text-white/75">
              <li><Link to="/about" className="hover:text-accent">About</Link></li>
              <li><Link to="/process" className="hover:text-accent">Process</Link></li>
              <li><Link to="/portfolio" className="hover:text-accent">Portfolio</Link></li>
              <li><Link to="/journal" className="hover:text-accent">Journal</Link></li>
              <li><Link to="/faq" className="hover:text-accent">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <div className="eyebrow text-accent">Services</div>
            <ul className="mt-6 space-y-3 text-sm text-white/75">
              <li><Link to="/services" className="hover:text-accent">Residential</Link></li>
              <li><Link to="/services" className="hover:text-accent">Commercial</Link></li>
              <li><Link to="/services" className="hover:text-accent">Hospitality</Link></li>
              <li><Link to="/services" className="hover:text-accent">3D Visualization</Link></li>
              <li><Link to="/services" className="hover:text-accent">Renovation</Link></li>
            </ul>
          </div>

          <div>
            <div className="eyebrow text-accent">Visit</div>
            <ul className="mt-6 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="size-4 mt-0.5 text-accent shrink-0" />
                <span>94 Schoeman St, Polokwane Central, Polokwane 0700, South Africa</span>
              </li>
              <li className="flex gap-3">
                <Phone className="size-4 mt-0.5 text-accent shrink-0" />
                <a href="tel:+27622397970" className="hover:text-accent">+27 62 239 7970</a>
              </li>
              <li className="flex gap-3">
                <Mail className="size-4 mt-0.5 text-accent shrink-0" />
                <a href="mailto:hello@45angels.co.za" className="hover:text-accent">hello@45angels.co.za</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-white/50">
          <div>© {new Date().getFullYear()} 45 Angels Interior Design. All rights reserved.</div>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-accent">Privacy</Link>
            <Link to="/terms" className="hover:text-accent">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
