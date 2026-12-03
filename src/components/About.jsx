import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { Download, GitBranch, Layers, Sparkles } from 'lucide-react';
import Reveal from './ui/Reveal';

const stats = [
  { value: 24, suffix: '+', label: 'Projects Completed' },
  { value: 3, suffix: '+', label: 'Years of Experience' },
  { value: 6, suffix: '', label: 'GitHub Repos' },
];

const skillPills = [
  { label: 'React', className: '-left-6 top-8 -rotate-12', color: 'bg-accent text-white' },
  { label: 'Photoshop', className: '-right-5 top-16 rotate-6', color: 'bg-amber text-ink' },
  { label: 'UI/UX', className: '-left-8 bottom-24 rotate-6', color: 'bg-white text-ink' },
  { label: 'GitHub', className: '-right-7 bottom-12 -rotate-6', color: 'bg-accent text-white' },
  { label: 'Branding', className: 'left-1/2 -bottom-6 -translate-x-1/2 rotate-3', color: 'bg-white text-ink' },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="noise relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-accent/20 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amber/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-2">
        {/* Portrait composition */}
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rotate-3 rounded-[3rem] bg-accent" aria-hidden="true" />
          <div className="absolute -inset-3 -rotate-3 rounded-[3rem] border-2 border-amber/70" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2.6rem] border-4 border-ink bg-[#1c1c20]">
            <img
              src="/images/portrait.webp"
              alt="Apdirahman — developer and designer"
              className="h-[460px] w-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 font-display text-lg font-bold">
              Apdirahman <span className="text-accent">/ ApdowJr</span>
            </p>
          </div>

          {skillPills.map((pill) => (
            <span
              key={pill.label}
              className={`absolute rounded-full px-4 py-2 text-xs font-extrabold shadow-soft ${pill.color} ${pill.className}`}
            >
              {pill.label}
            </span>
          ))}
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber">About Me</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Who is <span className="text-accent">Apdirahman?</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              I&apos;m a <strong className="text-white">full-stack developer</strong> and{' '}
              <strong className="text-white">visual designer</strong> who lives at the intersection of logic
              and art. I write clean, scalable code by day and push pixels into bold poster art by night —
              founder of <span className="font-semibold text-amber">Jr Graphics</span>, where brands come to
              look fearless.
            </p>
            <p className="mt-4 leading-relaxed text-white/60">
              From React and Next.js apps to Photoshop manipulations and identity systems, I bring one
              obsession to every project: make it work beautifully, and make it impossible to ignore.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur"
              >
                <p className="font-display text-3xl font-extrabold text-accent sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/50 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-8">
            <a
              href="/Apdirahman-ApdowJr-CV.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-accentDeep px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-transform hover:scale-105"
            >
              <Download size={17} />
              Download CV
            </a>
            <div className="flex items-center gap-3 text-white/50">
              <GitBranch size={18} className="text-amber" />
              <Layers size={18} className="text-accent" />
              <Sparkles size={18} className="text-amber" />
              <span className="text-xs font-semibold uppercase tracking-widest">Code · Design · Repeat</span>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-8">
            <p className="-rotate-3 font-signature text-5xl font-bold text-white">
              Apdow<span className="text-accent">Jr</span>
            </p>
            <svg viewBox="0 0 220 18" className="mt-1 h-4 w-52 text-accent" aria-hidden="true">
              <path
                d="M3 12 C 60 2, 150 2, 217 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </Reveal>
        </div>
      </div>
    </section>
  );
}