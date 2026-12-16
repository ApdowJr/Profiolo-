import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import FeaturedProject from './FeaturedProject';
import ProjectVisual from './ProjectVisual';
import Reveal from './ui/Reveal';
import { projects, projectFilters, site } from '../data/site';

const DEFAULT_VISIBLE = 3;
const FEATURED = projects.find((project) => project.featured);
const SUPPORTING = projects.filter((project) => !project.featured);

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectVisual visual={project.visual} />
      <div className="project-card-body">
        <p className="project-category">{project.category}</p>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-link" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
        {project.role ? <p className="project-role">{project.role}</p> : null}
        <p className="project-desc">{project.description}</p>
        <a
          className="project-open"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.linkLabel} for ${project.name} (opens in a new tab)`}
        >
          {project.linkLabel}
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </article>
  );
}

/**
 * Selected works — the flagship Midesync product gets a full-width spotlight
 * above a filterable grid of supporting open-source builds. The featured
 * panel is always visible; the pills filter only the "More work" grid.
 */
export default function Work() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);

  const filtered =
    filter === 'all' ? SUPPORTING : SUPPORTING.filter((project) => project.filter === filter);

  const visible = filter === 'all' && !expanded ? filtered.slice(0, DEFAULT_VISIBLE) : filtered;

  const selectFilter = (key) => {
    setFilter(key);
    setExpanded(false);
  };

  const countFor = (key) =>
    key === 'all' ? SUPPORTING.length : SUPPORTING.filter((project) => project.filter === key).length;

  return (
    <section className="section work-section" id="portfolio" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal>
          <div className="section-head work-head">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 id="work-title" className="section-title">
                Selected works <span aria-hidden="true">✦</span>
              </h2>
              <p className="section-intro">
                A flagship SaaS product plus the web apps and tools I build in public.
              </p>
            </div>
            <a
              className="button button-primary work-more"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              See more on GitHub
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </Reveal>

        {FEATURED ? (
          <Reveal delay={0.04}>
            <FeaturedProject project={FEATURED} />
          </Reveal>
        ) : null}

        <Reveal>
          <div className="work-toolbar">
            <p className="work-subhead">
              More work <span>{SUPPORTING.length}</span>
            </p>
            <div className="filter-tabs" role="group" aria-label="Filter more work">
              {projectFilters.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`filter-tab${filter === tab.key ? ' is-active' : ''}`}
                  aria-pressed={filter === tab.key}
                  onClick={() => selectFilter(tab.key)}
                >
                  {tab.label}
                  <span className="filter-count">{countFor(tab.key)}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="project-grid" aria-live="polite">
          {visible.map((project, index) => (
            <Reveal key={project.name} delay={Math.min(index * 0.05, 0.15)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {filter === 'all' ? (
          <Reveal>
            <div className="works-actions">
              <button
                type="button"
                className="button button-secondary"
                aria-expanded={expanded}
                onClick={() => setExpanded((value) => !value)}
              >
                {expanded ? 'Show fewer projects' : `View all ${SUPPORTING.length} projects`}
                <ChevronDown
                  aria-hidden="true"
                  size={17}
                  className={expanded ? 'is-flipped' : undefined}
                />
              </button>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
