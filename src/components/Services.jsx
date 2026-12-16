import { ArrowUpRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import { services } from '../data/site';

function EngineeringArt() {
  return (
    <div className="service-art service-art-engineering">
      <div className="sa-browser">
        <span className="sa-browser-bar">
          <i />
          <i />
          <i />
        </span>
        <div className="sa-chart">
          <span style={{ height: '42%' }} />
          <span style={{ height: '64%' }} />
          <span style={{ height: '52%' }} />
          <span style={{ height: '82%' }} />
          <span style={{ height: '70%' }} />
        </div>
        <div className="sa-code">
          <i />
          <i />
          <i />
        </div>
      </div>
      <span className="sa-float">React · Next.js</span>
    </div>
  );
}

function DesignArt() {
  return (
    <div className="service-art service-art-design">
      <div className="sa-phone">
        <span className="sa-phone-notch" />
        <i className="is-wide" />
        <i />
        <i className="is-short" />
        <div className="sa-phone-tiles">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="sa-swatches" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function WorkflowArt() {
  return (
    <div className="service-art service-art-flow">
      <div className="sa-flow-row">
        <span className="sa-node">API</span>
        <i className="sa-connector" />
        <span className="sa-node is-accent">AI</span>
        <i className="sa-connector" />
        <span className="sa-node">App</span>
      </div>
      <div className="sa-flow-note">
        <i />
        Automate the repetitive work
      </div>
    </div>
  );
}

const ART = [EngineeringArt, DesignArt, WorkflowArt];

/**
 * Services — a dark editorial panel with three clearly separated offers.
 * The middle card is highlighted in the brand orange. Each illustration is
 * a CSS sketch, not a screenshot.
 */
export default function Services() {
  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal>
          <div className="services-panel">
            <div className="services-head">
              <div>
                <p className="eyebrow eyebrow-on-dark">Services</p>
                <h2 id="services-title" className="section-title">
                  What I can <span>build for you.</span>
                </h2>
              </div>
              <p className="services-intro">
                One accountable builder from first sketch to production — product thinking,
                interface design, and engineering under one roof.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => {
                const Art = ART[index] ?? EngineeringArt;
                return (
                  <article
                    className={`service-card${index === 1 ? ' is-featured' : ''}`}
                    key={service.title}
                  >
                    <div className="service-art-wrap" aria-hidden="true">
                      <Art />
                    </div>
                    <div className="service-card-body">
                      <span className="service-index">0{index + 1}</span>
                      <div className="service-title-row">
                        <h3>{service.title}</h3>
                        <a
                          className="service-arrow"
                          href="#contact"
                          aria-label={`Talk about ${service.title}`}
                        >
                          <ArrowUpRight aria-hidden="true" size={18} />
                        </a>
                      </div>
                      <p>{service.description}</p>
                      <ul className="service-tags" aria-label="Typical tools and focus">
                        {service.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
