import { ArrowRight, Check, Code2, LayoutDashboard, Palette } from 'lucide-react';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const services = [
  {
    icon: Code2,
    title: 'Website design & build',
    summary: 'A site that explains what you do and makes the next step easy — designed and built as one job.',
    includes: [
      'Responsive layouts for phone, tablet, and desktop',
      'A production build in React, Next.js, or plain HTML',
      'Keyboard-friendly, screen-reader-ready UI',
      'Launch, handover, and a short walkthrough',
    ],
    bestFor: 'small teams and founders who need a site live, not a slide deck.',
    link: { label: 'See web builds', href: '#web-work' },
  },
  {
    icon: LayoutDashboard,
    title: 'Product & dashboard UI',
    summary: 'Interfaces for apps and admin tools, where people need to find things quickly and trust what they see.',
    includes: [
      'User flows, wireframes, and clickable prototypes',
      'A reusable design system: colour, type, components',
      'Data-heavy tables, filters, and empty states',
      'Developer-ready specs and exported assets',
    ],
    bestFor: 'founders shipping a first version — or fixing a messy one.',
    link: { label: 'See product work', href: '#web-work' },
  },
  {
    icon: Palette,
    title: 'Brand & campaign visuals',
    summary: 'Posters, social campaigns, and identity basics with the same care as the product itself.',
    includes: [
      'Poster and social art direction',
      'Logo, colour, and type foundations',
      'Photoshop retouching and composites',
      'Print- and screen-ready files',
    ],
    bestFor: 'launches, events, and brands that want to look fearless.',
    link: { label: 'See design work', href: '#design' },
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-16 sm:py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="What I do"
            titleId="services-title"
            title="Three ways I can help"
            intro="Most projects start as one of these. If yours needs two, it is scoped as a single job — not two invoices."
            action={
              <a href="#contact" className="btn btn-secondary">
                Start a project
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            }
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} as="li" delay={index * 0.06} className="h-full">
                <article className="card card-hover flex h-full flex-col p-6 sm:p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon size={22} aria-hidden="true" />
                  </span>

                  <h3 className="display-3 mt-5">{service.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">{service.summary}</p>

                  <ul className="mt-5 flex flex-col gap-2.5">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-base leading-snug text-ink-soft">
                        <Check
                          size={16}
                          strokeWidth={3}
                          className="mt-1 shrink-0 text-brand-600"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 rounded-2xl bg-cream px-4 py-3 text-[14px] leading-snug text-ink-soft">
                    <span className="font-bold text-ink">Best for:</span> {service.bestFor}
                  </p>

                  <a href={service.link.href} className="arrow-link mt-auto pt-5">
                    {service.link.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
