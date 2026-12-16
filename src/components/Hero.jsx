import { ArrowUpRight, Download, Quote, Sparkles } from 'lucide-react';
import Reveal from './ui/Reveal';
import SocialLinks from './ui/SocialLinks';
import { heroBio, metrics, site } from '../data/site';

const projectCount = metrics.find((metric) => metric.icon === 'folder')?.value ?? '24+';
const years = metrics.find((metric) => metric.icon === 'briefcase')?.value ?? '3+';

/**
 * Hero — an editorial, centred introduction inspired by bold portfolio
 * layouts: a stacked headline, an orange portrait circle with a bio to the
 * left and quick facts to the right, then the primary calls to action.
 */
export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="wrap">
        <Reveal>
          <div className="hero-top">
            <p className="hero-badge">
              <Sparkles aria-hidden="true" size={14} />
              Hello, I&rsquo;m
            </p>
            <h1 id="hero-title" className="hero-title">
              I&rsquo;m <span>Apdow Jr</span>,<br />
              Founder &amp; Full-Stack Developer
            </h1>
          </div>
        </Reveal>

        <div className="hero-stage">
          <Reveal className="hero-quote" delay={0.06}>
            <Quote aria-hidden="true" size={30} strokeWidth={1.6} />
            <p>{heroBio}</p>
            <div className="hero-quote-stat">
              <strong>{projectCount}</strong>
              <span>projects completed</span>
            </div>
            <SocialLinks className="hero-socials" />
          </Reveal>

          <Reveal className="hero-portrait-stage" delay={0.1}>
            <span className="hero-blob" aria-hidden="true" />
            <span className="hero-dots" aria-hidden="true" />
            <span className="hero-spark hero-spark-top" aria-hidden="true">
              ✦
            </span>
            <span className="hero-spark hero-spark-bottom" aria-hidden="true">
              ✦
            </span>

            <figure className="hero-portrait">
              <img
                src="/images/portrait-800.webp"
                width="800"
                height="1200"
                fetchPriority="high"
                alt="Illustrated portrait of Apdow Jr, founder of Midesync and full-stack developer"
                decoding="async"
                onError={(event) => {
                  if (!event.currentTarget.src.endsWith('/about-portrait.jpg')) {
                    event.currentTarget.src = '/about-portrait.jpg';
                  }
                }}
              />
            </figure>

            <p className="availability-badge">
              <span className="availability-dot" aria-hidden="true" />
              Available for projects
            </p>
          </Reveal>

          <Reveal className="hero-side" delay={0.14}>
            <p className="hero-side-kicker">Founder · Builder</p>
            <p className="hero-side-copy">
              Building{' '}
              <a href={site.midesync} target="_blank" rel="noopener noreferrer">
                Midesync
              </a>{' '}
              — one shared inbox for WhatsApp, Instagram, Messenger, and Telegram.
            </p>
            <div className="hero-side-stat">
              <strong>{years}</strong>
              <span>years building products</span>
            </div>
            <a className="hero-side-link" href="#portfolio">
              Explore my work
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </Reveal>
        </div>

        <Reveal className="hero-bottom" delay={0.18}>
          <div className="hero-actions">
            <a className="button button-primary" href="#portfolio">
              View portfolio
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a className="button button-dark" href="#contact">
              Hire me
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
          <a className="hero-cv" href={site.cv} download>
            <Download aria-hidden="true" size={16} />
            Download CV
          </a>
        </Reveal>
      </div>
    </section>
  );
}
