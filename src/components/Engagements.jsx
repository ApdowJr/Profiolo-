import { ArrowRight, Check } from 'lucide-react';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const options = [
  {
    name: 'Landing page / starter build',
    summary:
      'Ideal for launches, campaigns, and focused service pages that need a clear call to action.',
    includes: [
      'One page, up to six sections',
      'Copy polish on your draft',
      'Responsive build and deploy',
      'Two rounds of revisions',
    ],
    timeline: 'Typical: 1–2 weeks*',
    featured: false,
  },
  {
    name: 'Full website / web app',
    summary:
      'For growing brands and products that need multi-page architecture, custom UI, and integrations.',
    includes: [
      'Multi-page architecture and navigation',
      'Custom UI and a reusable component set',
      'Back-end integration where the project needs it',
      'Performance and accessibility pass',
    ],
    timeline: 'Typical: 3–6 weeks*',
    featured: true,
  },
  {
    name: 'Ongoing design & engineering',
    summary:
      'Flexible collaboration for iterative improvements, new features, and continuous polish.',
    includes: [
      'A weekly or monthly retainer',
      'New pages, features, and fixes',
      'Design and build in the same loop',
      'Direct access to the person doing the work',
    ],
    timeline: 'Typical: ongoing*',
    featured: false,
  },
];

export default function Engagements() {
  return (
    <section id="engagements" aria-labelledby="engagements-title" className="py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Ways to work together"
            titleId="engagements-title"
            title="Pick the shape of the project"
            intro="Every project is quoted individually, because a good quote depends on scope — not on a price list. These three shapes cover most of the work."
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {options.map((option, index) => (
            <Reveal as="li" key={option.name} delay={index * 0.06} className="h-full">
              <article
                className={`flex h-full flex-col rounded-3xl bg-white p-6 sm:p-7 ${
                  option.featured
                    ? 'border-2 border-brand-600 shadow-card'
                    : 'border border-ink/10'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-xl font-extrabold tracking-tight">{option.name}</h3>
                  {option.featured ? (
                    <span className="shrink-0 rounded-full bg-brand-600 px-3 py-1 text-[12px] font-bold text-white">
                      Recommended start
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 text-base leading-relaxed text-ink-muted">{option.summary}</p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {option.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-base leading-snug text-ink-soft">
                      <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-brand-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                    {option.timeline}
                  </p>
                  <a href="#contact" className="arrow-link mt-1">
                    Request a quote
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-8">
          <p className="rounded-2xl border border-dashed border-ink/25 bg-white/50 px-5 py-4 text-[14px] leading-relaxed text-ink-soft">
            <span className="font-bold text-ink">Placeholder note:</span> the timelines above show the shape of
            each option. Every project gets a fixed quote after the intro call; there is no public rate card
            yet, so nothing here is a final price.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
