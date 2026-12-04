import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks, site } from '../data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell pt-3 sm:pt-4">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-white transition-shadow duration-300 ${
            scrolled ? 'shadow-lift' : 'shadow-card'
          }`}
        >
          <a
            href="#home"
            className="flex items-center gap-1.5 rounded-full py-1 font-display text-xl font-extrabold lowercase tracking-tight"
          >
            {site.brand}
            <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
            <span className="sr-only">— {site.tagline}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[40px] items-center rounded-full px-3.5 text-base font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <a
              href="#contact"
              className="btn btn-light btn-sm inline-flex sm:hidden"
              aria-label="Start a project — jump to the contact form"
            >
              Start
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="btn btn-light btn-sm hidden sm:inline-flex"
              aria-label="Start a project — jump to the contact form"
            >
              Start a project
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          hidden={!open}
          className="on-dark mt-2 rounded-3xl border border-white/10 p-3 shadow-lift lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center rounded-2xl px-4 text-base font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-white/10 pt-3">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-light w-full"
            >
              Start a project
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-full text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
