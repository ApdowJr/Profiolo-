import { ArrowRight, Check, Download, Mail } from 'lucide-react';
import Reveal from './ui/Reveal';
import { site } from '../data/site';

const highlights = [
  'Direct communication with the person building your product',
  'A balance of visual craft, UX clarity, and clean code',
  'Reliable delivery from first concept to live production',
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="on-dark noise relative overflow-hidden py-16 sm:py-20 lg:py-24">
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
              alt="Portrait of Apdow Jr, designer and developer"
              width="800"
              height="1200"
              loading="lazy"
              decoding="async"
              className="relative aspect-[4/5] w-full rounded-[2rem] border border-white/15 object-cover object-top"
            />
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 px-1">
            <div>
              <p className="font-heading text-base font-bold text-[#F6F4EE]">Apdow Jr</p>
              <p className="text-[13px] text-[#C9C5BC]">Designer &amp; developer</p>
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
              One person, start to finish.
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-[#E7E3DA]">
              I&apos;m Apdow Jr — a designer and developer bridging visual craft with practical software
              engineering. Instead of passing your project between disconnected hands, I handle the visual
              direction, the interface structure, and the technical build directly, so nothing gets lost in
              translation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#C9C5BC]">
              I also run <span className="font-semibold text-amber">Taqib Creative</span>, the print and identity
              side of the studio, and I care about the unglamorous parts: readable type, fast pages, obvious
              buttons, and a site you can update without calling me.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-7 grid gap-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base leading-snug text-[#E7E3DA]"
                >
                  <Check size={17} strokeWidth={3} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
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
              className="inline-flex min-h-[44px] items-center gap-2 break-all rounded-full px-2 text-base font-semibold text-brand-300 underline-offset-4 hover:text-brand-200 hover:underline"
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
