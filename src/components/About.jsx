import { ArrowUpRight, Download, Quote } from 'lucide-react';
import MidesyncMark from './ui/MidesyncMark';
import Reveal from './ui/Reveal';
import { aboutCopy, founderQuote, metrics, site } from '../data/site';

/**
 * About — the "why work with me" section: a circular portrait with an
 * orange shape behind it, a founder statement, the verified metrics, and a
 * direct route into the contact form or the CV.
 */
export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-grid">
          <Reveal className="about-visual">
            <span className="about-blob" aria-hidden="true" />
            <span className="about-dots" aria-hidden="true" />
            <span className="about-star" aria-hidden="true">
              ✦
            </span>
            <figure className="about-portrait">
              <img
                src="/images/portrait-800.webp"
                width="800"
                height="1200"
                loading="lazy"
                decoding="async"
                alt="Illustrated portrait of Apdow Jr"
                onError={(event) => {
                  if (!event.currentTarget.src.endsWith('/about-portrait.jpg')) {
                    event.currentTarget.src = '/about-portrait.jpg';
                  }
                }}
              />
            </figure>
            <div className="about-tag">
              <MidesyncMark className="about-tag-mark" />
              <span>
                <strong>Founder</strong>
                <small>Midesync</small>
              </span>
            </div>
          </Reveal>

          <div className="about-copy">
            <Reveal>
              <p className="eyebrow">Why work with me</p>
              <h2 id="about-title" className="section-title">
                A founder&rsquo;s eye.
                <br />
                <span>An engineer&rsquo;s hands.</span>
              </h2>
              <p className="section-intro">{aboutCopy}</p>
            </Reveal>

            <Reveal delay={0.05}>
              <blockquote className="about-quote">
                <Quote aria-hidden="true" size={22} strokeWidth={1.8} />
                <p>{founderQuote}</p>
                <cite>Apdow Jr — Founder of Midesync</cite>
              </blockquote>
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="about-metrics">
                {metrics.map((metric) => (
                  <li key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </li>
                ))}
              </ul>

              <div className="about-actions">
                <a className="button button-primary" href="#contact">
                  Let&rsquo;s work together
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
                <a className="about-cv" href={site.cv} download>
                  <Download aria-hidden="true" size={16} />
                  Download CV
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
