import { ArrowUp } from 'lucide-react';
import ApdowMark from './ui/ApdowMark';
import SocialLinks from './ui/SocialLinks';
import { navLinks, site } from '../data/site';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Dark footer: brand + tagline, page links, direct contact details, and
 * socials. The CV stays reachable here even though the header CTA now
 * points at the contact section.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="wordmark wordmark-light" href="#home" aria-label="Apdow Jr — back to top">
              <ApdowMark className="wordmark-mark" />
              <span className="wordmark-text">Apdow&nbsp;Jr</span>
            </a>
            <p>{site.tagline}</p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href={site.cv} download>
                  Download CV
                </a>
              </li>
            </ul>
          </nav>

          <nav className="footer-contact" aria-label="Get in touch">
            <h2>Get in touch</h2>
            <ul>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  github.com/ApdowJr
                </a>
              </li>
              <li>
                <a href={site.midesync} target="_blank" rel="noopener noreferrer">
                  midesync.com
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </nav>

          <div className="footer-socials">
            <h2>Follow along</h2>
            <SocialLinks className="footer-social-links" />
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {CURRENT_YEAR} {site.name}. Founder of Midesync — built with React &amp; TypeScript.
          </p>
          <a className="back-to-top" href="#home" aria-label="Back to top">
            Back to top
            <ArrowUp aria-hidden="true" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
