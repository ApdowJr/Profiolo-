import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import Reveal from './ui/Reveal';

const assurances = [
  'One person, first sketch to launch',
  'Replies within one business day',
  'Remote, working worldwide',
];

function SampleLayout() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-[1.25rem] bg-night">
      <div className="px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[13px] font-extrabold lowercase tracking-tight text-white">
            summit supply
          </span>
          <span className="flex gap-3 text-[10px] font-semibold text-white/60">
            <span>Shop</span>
            <span>Story</span>
            <span>Cart · 2</span>
          </span>
        </div>

        <div className="mt-4 grid grid-cols-[1fr_0.8fr] items-stretch gap-3">
          <div className="flex min-w-0 flex-col justify-between py-1">
            <p className="font-display text-[1.2rem] font-extrabold leading-[1.15] text-white sm:text-[1.6rem]">
              Gear for the long way up.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <span className="w-fit rounded-full bg-brand-500 px-3 py-1.5 text-[10px] font-bold text-white">
                Shop the drop
              </span>
              <span className="h-1.5 w-16 rounded-full bg-white/20" />
              <span className="h-1.5 w-10 rounded-full bg-white/10" />
            </div>
          </div>
          <img
            src="/images/poster-summit-800.webp"
            alt=""
            width="800"
            height="1200"
            className="h-[158px] w-full min-w-0 rounded-xl object-cover sm:h-[225px]"
          />
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {['Print', 'Web', 'Brand'].map((label) => (
            <span
              key={label}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-center text-[10px] font-semibold uppercase tracking-wider text-white/60"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-wash relative overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32"
      aria-labelledby="hero-title"
    >
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-[13px] font-semibold text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
              Independent design &amp; development studio
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 id="hero-title" className="display-1 mt-5 max-w-[34rem]">
              Websites that look sharp, load fast, and turn visitors into{' '}
              <span className="text-brand-600">enquiries.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="lead mt-5 max-w-[34rem]">
              Qimeee is the studio of Apdirahman (ApdowJr). I design the interface, build it in React or
              Next.js, and create the brand visuals — one person, start to launch, for founders and small
              teams.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#contact" className="btn btn-primary w-full sm:w-auto">
              Start a project
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#work" className="btn btn-secondary w-full sm:w-auto">
              See selected work
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-5">
              {assurances.map((item) => (
                <li key={item} className="flex items-start gap-2 text-base font-medium text-ink-soft">
                  <Check size={17} strokeWidth={3} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mx-auto w-full max-w-[520px]">
          <div className="rounded-[1.75rem] border border-ink/10 bg-white p-2.5 shadow-lift">
            <div className="flex items-center gap-1.5 px-1.5 pb-2.5 pt-0.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-ink/15" />
                <span className="h-2 w-2 rounded-full bg-ink/15" />
                <span className="h-2 w-2 rounded-full bg-ink/15" />
              </span>
              <span className="mx-2 min-w-0 flex-1 truncate rounded-full bg-cream px-3 py-1.5 text-center text-[12px] font-semibold text-ink-soft">
                Sample layout — not a client site
              </span>
            </div>
            <SampleLayout />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-3">
              <img
                src="/images/portrait-800.webp"
                alt=""
                width="800"
                height="1200"
                className="h-11 w-11 rounded-full bg-brand-100 object-cover object-top ring-2 ring-white"
              />
              <div>
                <p className="text-sm font-bold leading-tight">Apdirahman (ApdowJr)</p>
                <p className="text-[13px] leading-tight text-ink-muted">Designer &amp; developer</p>
              </div>
            </div>
            <span className="chip">Founder, Jr Graphics</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
