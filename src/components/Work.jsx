import { useCallback, useState } from 'react';
import { ArrowUpRight, Expand } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import Lightbox from './ui/Lightbox';
import { site } from '../data/site';

const builds = [
  {
    name: 'MideSync',
    initial: 'M',
    kind: 'Product UI',
    platform: 'SaaS · Messaging',
    role: 'Product UI/UX & front-end architecture',
    description:
      'An all-in-one customer support and messaging SaaS interface, built around fast workflows and clean multi-channel UX.',
    repo: null,
    demo: null,
  },
  {
    name: 'Muke E',
    initial: 'M',
    kind: 'Web experience',
    platform: 'Dark mode · Responsive',
    role: 'Web design & build',
    description:
      'A dark-mode web experience engineered for high contrast, smooth navigation, and responsive performance.',
    repo: 'https://github.com/ApdowJr/Muke-E',
    demo: 'https://muke-e.vercel.app',
  },
  {
    name: 'tflash-pro',
    initial: 'T',
    kind: 'Studio site',
    platform: 'TypeScript · React · Vercel',
    role: 'Design & development',
    description:
      'A creative studio and portfolio system focused on speed, visual hierarchy, and lead capture — designed, built, and deployed.',
    repo: 'https://github.com/ApdowJr/tflash-pro',
    demo: 'https://tfalsh-pro.vercel.app',
  },
];

const designs = [
  {
    src: '/images/poster-summit-1200.webp',
    srcSet: '/images/poster-summit-800.webp 800w, /images/poster-summit-1200.webp 933w',
    width: 933,
    height: 1400,
    title: 'Summit Supply — Campaign Poster',
    category: 'Poster art · Brand collab',
    alt: 'Streetwear poster for Summit Supply in purple and orange, showing a model in a technical shell jacket.',
  },
  {
    src: '/images/poster-mogadishu-1200.webp',
    srcSet: '/images/poster-mogadishu-800.webp 800w, /images/poster-mogadishu-1200.webp 933w',
    width: 933,
    height: 1400,
    title: 'Mogadishu Nights',
    category: 'Screen print · Event poster',
    alt: 'Event poster titled Mogadishu Nights with a large moon over a silhouetted city skyline in orange and navy.',
  },
  {
    src: '/images/poster-xasuus-1200.webp',
    srcSet: '/images/poster-xasuus-800.webp 800w, /images/poster-xasuus-1200.webp 1200w',
    width: 1200,
    height: 800,
    title: 'Xaasuus — Typographic Print',
    category: 'Typography · Editorial',
    alt: 'Typographic print with the word XAASUUS in bold condensed letters over a textured light background.',
  },
  {
    src: '/images/poster-neon-souk-1200.webp',
    srcSet: '/images/poster-neon-souk-800.webp 800w, /images/poster-neon-souk-1200.webp 933w',
    width: 933,
    height: 1400,
    title: 'Neon Souk — Night Market',
    category: 'Poster art · Photo manipulation',
    alt: 'Neon poster for a night market with glowing pink and blue signage and layered photography.',
  },
  {
    src: '/images/poster-apex-1200.webp',
    srcSet: '/images/poster-apex-800.webp 800w, /images/poster-apex-1200.webp 933w',
    width: 933,
    height: 1400,
    title: 'Apex Trail — Sports Campaign',
    category: 'Campaign · Art direction',
    alt: 'Sports campaign poster of a trail runner mid-stride, with orange type and motion lines.',
  },
  {
    src: '/images/brand-jrgraphics-1200.webp',
    srcSet: '/images/brand-jrgraphics-800.webp 800w, /images/brand-jrgraphics-1200.webp 1200w',
    width: 1200,
    height: 800,
    title: 'Jr Graphics — Brand Identity',
    category: 'Branding · Visual identity',
    alt: 'Jr Graphics identity mockup showing the JR monogram on a tote bag alongside purple brand cards.',
  },
];

function BuildCover({ build }) {
  return (
    <div className="relative flex aspect-[16/10] flex-col overflow-hidden rounded-2xl bg-night p-5">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_120%_at_12%_0%,rgba(139,92,246,0.4),transparent_58%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-8 font-display text-[7.5rem] font-extrabold leading-none text-white/[0.07]"
      >
        {build.initial}
      </span>

      <div className="relative flex items-start justify-between gap-3">
        <span className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1.5 text-[12px] font-semibold text-white/85">
          {build.kind}
        </span>
      </div>

      <div className="relative mt-auto">
        <p className="font-display text-[1.7rem] font-extrabold lowercase leading-none text-white">
          {build.name}
        </p>
        <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/75">
          {build.platform}
        </p>
      </div>
    </div>
  );
}

export default function Work() {
  const [activeIndex, setActiveIndex] = useState(null);
  const close = useCallback(() => setActiveIndex(null), []);
  const move = useCallback(
    (direction) =>
      setActiveIndex((current) =>
        current === null ? current : (current + direction + designs.length) % designs.length
      ),
    []
  );

  return (
    <section id="work" aria-labelledby="work-title" className="pb-16 sm:pb-20 lg:pb-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            titleId="work-title"
            title="Work you can open and click"
            intro="Selected web builds, UI systems, and visual identity pieces — each with clear scope and execution."
            action={
              <a href={site.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <FaGithub size={18} aria-hidden="true" />
                All repositories
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            }
          />
        </Reveal>

        <div id="web-work" className="mt-12">
          <Reveal>
            <h3 className="display-3">Web &amp; product builds</h3>
            <p className="mt-2 max-w-2xl text-base text-ink-muted">
              Interfaces and sites taken from concept to production — open the code, or try the live
              deployment where one exists.
            </p>
          </Reveal>

          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {builds.map((build, index) => (
              <Reveal key={build.name} as="li" delay={index * 0.06} className="h-full">
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <div className="p-2">
                    <BuildCover build={build} />
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
                    <h4 className="font-heading text-lg font-extrabold tracking-tight">{build.name}</h4>
                    <p className="mt-2 text-base leading-relaxed text-ink-muted">{build.description}</p>
                    <p className="mt-3 text-[13px] leading-snug text-ink-muted">
                      <span className="font-bold text-ink">Role:</span> {build.role}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {build.demo ? (
                        <a
                          href={build.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          Live preview
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ) : null}
                      {build.repo ? (
                        <a
                          href={build.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-secondary btn-sm"
                        >
                          <FaGithub size={15} aria-hidden="true" />
                          View code
                        </a>
                      ) : null}
                      {!build.demo && !build.repo ? (
                        <a href="#contact" className="btn btn-secondary btn-sm">
                          Ask about this build
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>

        <div id="design" className="mt-14">
          <div className="rounded-[2rem] bg-night p-3 sm:p-6 lg:p-8">
            <Reveal className="flex flex-wrap items-end justify-between gap-4 px-1 pb-6">
              <div className="max-w-xl">
                <p className="eyebrow eyebrow-light">Jr Graphics · print work</p>
                <h3 className="display-3 mt-3 text-[#F6F4EE]">Posters &amp; visual identity</h3>
                <p className="mt-3 text-base leading-relaxed text-[#D8D4CB]">
                  Campaign posters, photo manipulation, and brand systems. Select a piece to see it larger.
                </p>
              </div>
              <p className="hidden text-[13px] font-semibold uppercase tracking-[0.14em] text-white/60 sm:block">
                {designs.length} pieces
              </p>
            </Reveal>

            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {designs.map((design, index) => (
                <Reveal key={design.title} as="li" delay={index * 0.04}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="group block w-full overflow-hidden rounded-2xl bg-white p-1.5 text-left transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-2"
                    aria-label={`Open ${design.title} in the image viewer`}
                  >
                    <span className="relative block overflow-hidden rounded-xl bg-night-soft">
                      <img
                        src={design.src}
                        srcSet={design.srcSet}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 44vw"
                        width={design.width}
                        height={design.height}
                        alt={design.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-white transition-transform duration-200 group-hover:scale-105">
                        <Expand size={16} aria-hidden="true" />
                      </span>
                    </span>
                    <span className="block px-1.5 pb-1 pt-2.5 sm:px-2 sm:pt-3">
                      <span className="block text-[14px] font-bold leading-snug text-ink sm:text-base">
                        {design.title}
                      </span>
                      <span className="mt-0.5 block text-[13px] font-medium text-ink-muted">
                        {design.category}
                      </span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {activeIndex !== null ? (
        <Lightbox items={designs} index={activeIndex} onClose={close} onNavigate={move} />
      ) : null}
    </section>
  );
}
