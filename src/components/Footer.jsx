import { ArrowUp, Download, Mail } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { navLinks, site } from '../data/site';

const CURRENT_YEAR = new Date().getFullYear();

const serviceLinks = [
  { label: 'UI/UX & web builds', href: '#services' },
  { label: 'Brand identity & visual systems', href: '#services' },
  { label: 'Interactive & full-stack workflows', href: '#services' },
];

export default function Footer() {
  return (
    <footer className="on-dark border-t border-white/10">
      <div className="shell py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-1.5 font-display text-2xl font-extrabold lowercase tracking-tight text-[#F6F4EE]">
              {site.brand}
              <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
            </a>
            <p className="mt-3 max-w-xs text-base leading-relaxed text-[#C9C5BC]">
              Web builds, UI/UX design, and visual identity — crafted with clarity and precision.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-brand-300 underline-offset-4 hover:text-brand-200 hover:underline"
            >
              <Mail size={16} aria-hidden="true" />
              {site.email}
            </a>
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/60">
              Explore
            </h2>
            <ul className="mt-3 flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center text-base font-medium text-[#E7E3DA] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/60">
              Services
            </h2>
            <ul className="mt-3 flex flex-col">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center text-base font-medium text-[#E7E3DA] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-contact">
            <h2 id="footer-contact" className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/60">
              Contact
            </h2>
            <ul className="mt-3 flex flex-col">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-base font-medium text-[#E7E3DA] transition-colors hover:text-white"
                >
                  <FaGithub size={15} aria-hidden="true" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.cv}
                  download
                  className="inline-flex min-h-[40px] items-center gap-2 text-base font-medium text-[#E7E3DA] transition-colors hover:text-white"
                >
                  <Download size={15} aria-hidden="true" />
                  Download CV
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="inline-flex min-h-[40px] items-center text-base font-bold text-brand-300 underline-offset-4 hover:text-brand-200 hover:underline"
                >
                  Start a project
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-[#C9C5BC]">
            © {CURRENT_YEAR} {site.studio}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 text-[14px] font-semibold
              text-[#E7E3DA] transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
