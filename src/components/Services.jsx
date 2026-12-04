import { ArrowRight, Check, Code2, Database, Palette } from 'lucide-react';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const services = [
  {
    icon: Code2,
    title: 'UI/UX & Web Builds',
    summary:
      'Custom responsive web applications and conversion-focused sites, engineered to load fast and read clearly.',
    includes: [
      'Custom web apps in Next.js, React, TypeScript, and Tailwind CSS',
      'Performance optimisation, clean architecture, and mobile-first layouts',
      'Conversion-focused landing pages and business websites',
    ],
    bestFor: 'founders and small teams who need a site live, not a slide deck.',
    link: { label: 'See web builds', href: '#web-work' },
  },
  {
    icon: Palette,
    title: 'Brand Identity & Visual Systems',
    summary:
      'Logo systems, type hierarchies, and campaign visuals that keep every touchpoint recognisably on-brand.',
    includes: [
      'Logo systems, typography hierarchies, and colour guidelines',
      'Campaign posters, social media visuals, and digital brand assets',
      'One consistent visual direction from concept to final export',
    ],
    bestFor: 'launches, events, and brands that want to look fearless.',
    link: { label: 'See design work', href: '#design' },
  },
  {
    icon: Database,
    title: 'Interactive & Full-Stack Workflows',
    summary:
      'The real functionality behind the interface — authentication, data, APIs, and the flows your business runs on.',
    includes: [
      'Back-end integration, authentication, and database-backed features',
      'Automated communication flows, APIs, and custom client tools',
      'A scalable foundation ready for future product growth',
    ],
    bestFor: 'products that need real functionality, not just a mockup.',
    link: { label: 'See live builds', href: '#web-work' },
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="What I do"
            titleId="services-title"
            title="Solutions built to grow your brand"
            intro="Clean engineering and intentional design, tailored to your goals."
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
