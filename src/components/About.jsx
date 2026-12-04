import { ArrowRight, Download, Mail } from 'lucide-react';
import Reveal from './ui/Reveal';
import { site } from '../data/site';

const facts = [
  { value: '24+', label: 'Projects delivered' },
  { value: '3+', label: 'Years designing & building' },
  { value: '1', label: 'Person you talk to' },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="on-dark noise relative overflow-hidden py-16 sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45rem_30rem_at_8%_10%,rgba(139,92,246,0.16),transparent_60%)]"
      />

      <div className="shell relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 rounded-[2.4rem] bg-gradient-to-br from-brand-500 via-brand-500/40 to-amber opacity-40 blur-lg"
            />
            <img
              src="/images/portrait-800.webp"
              alt="Portrait of Apdirahman, designer and developer behind Qimeee"
              width="800"
              height="1200"
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/5] w-full rounded-[2rem] border border-white/15 object-cover object-top"
            />
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 px-1">
            <div>
              <p className="font-heading text-base font-bold text-[#F6F4EE]">Apdirahman</p>
              <p className="text-[13px] text-[#C9C5BC]">ApdowJr · Designer &amp; developer</p>
            </div>
            <span className="font-signature -rotate-2 text-3xl font-bold text-brand-300" aria-hidden="true">
              ApdowJr
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">Who you are working with</p>
            <h2 id="about-title" className="display-2 mt-3 break-words">
              One designer, one developer, one accountable person.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-[#E7E3DA]">
              I&apos;m Apdirahman — a full-stack developer and visual designer, and the founder of{' '}
              <span className="font-semibold text-amber">Jr Graphics</span>, the print and identity side of the
              studio. I design in the browser, write the front-end code, and make the posters myself, so the
              brand and the website don&apos;t drift apart.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#C9C5BC]">
              I care about the unglamorous parts: readable type, fast pages, obvious buttons, and a site you can
              update without calling me. If a visual gets in the way of the message, it goes — however good it
              looks on its own.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                <p className="font-display text-2xl font-extrabold text-brand-300">{fact.value}</p>
                <p className="mt-1 text-[13px] font-medium leading-snug text-[#C9C5BC]">{fact.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.16} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-light">
              Work with me
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={site.cv} download className="btn btn-outline-light">
              <Download size={17} aria-hidden="true" />
              Download CV
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 text-base font-semibold text-brand-300 underline-offset-4 hover:text-brand-200 hover:underline"
            >
              <Mail size={17} aria-hidden="true" />
              {site.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
