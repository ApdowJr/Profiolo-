import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { navLinks, site } from '../data/site';
import ApdowMark from './ui/ApdowMark';

export function Wordmark() {
  return (
    <a className="wordmark" href="#home" aria-label="Apdow Jr — back to top">
      <ApdowMark className="wordmark-mark" />
      <span className="wordmark-text">Apdow&nbsp;Jr</span>
    </a>
  );
}

/**
 * Top navigation: a floating charcoal pill with monogram, centre anchor
 * links, and an orange "Hire me" button. The mobile menu is an accessible
 * dark panel (Escape closes, focus returns to the toggle).
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(navLinks[0].href);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  /* Keep the nav in sync with scroll elevation and the section under the sticky header. */
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const update = () => {
      setScrolled(window.scrollY > 12);
      const header = headerRef.current;
      const offset = window.scrollY + (header?.offsetHeight ?? 72) + 120;
      let current = navLinks[0].href;

      for (const section of sections) {
        if (section.offsetTop <= offset) current = `#${section.id}`;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = navLinks[navLinks.length - 1].href;
      }

      setActiveHref(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);
    firstLinkRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="site-nav wrap" aria-label="Main navigation">
        <Wordmark />
        <div className="site-nav-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeHref === link.href ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact">
          <span>Hire me</span>
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </nav>

      <div id="mobile-menu" className="mobile-menu wrap" hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          <ul>
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  aria-current={activeHref === link.href ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu-actions">
          <a
            className="button button-primary"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            <span>Hire me</span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a
            className="button button-secondary"
            href={site.cv}
            download
            onClick={() => setMenuOpen(false)}
          >
            <span>Download CV</span>
            <Download aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
