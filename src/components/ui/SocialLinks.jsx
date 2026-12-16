import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn as Linkedin } from 'react-icons/fa6';
import { site } from '../../data/site';
import MidesyncMark from './MidesyncMark';

/**
 * Circular social buttons. Only verified public destinations are linked:
 * GitHub, LinkedIn, Midesync, and the published contact email.
 * No X/Twitter handle is published on the GitHub profile, so none is linked.
 */
export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`social-links ${className}`.trim()}>
      <li>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Apdow Jr on GitHub (opens in a new tab)"
        >
          <FaGithub aria-hidden="true" size={18} />
        </a>
      </li>
      <li>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Apdow Jr on LinkedIn (opens in a new tab)"
        >
          <Linkedin aria-hidden="true" size={17} />
        </a>
      </li>
      <li>
        <a
          href={site.midesync}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Midesync — founded by Apdow Jr (opens in a new tab)"
        >
          <MidesyncMark className="social-midesync" />
        </a>
      </li>
      <li>
        <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}>
          <Mail aria-hidden="true" size={18} />
        </a>
      </li>
    </ul>
  );
}
