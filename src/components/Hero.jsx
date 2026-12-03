import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Palette, Star } from 'lucide-react';
import { FaBehance, FaDribbble, FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { TbBrandAdobePhotoshop } from 'react-icons/tb';
import MagneticButton from './ui/MagneticButton';
import RotatingStamp from './ui/RotatingStamp';

const socials = [
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com/ApdowJr' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { icon: FaBehance, label: 'Behance', href: 'https://www.behance.net/' },
  { icon: FaDribbble, label: 'Dribbble', href: 'https://dribbble.com/' },
  { icon: FaXTwitter, label: 'X (Twitter)', href: 'https://x.com/' },
];

const pills = [
  { label: 'Web Development', icon: Code2, className: '-left-16 top-14', delay: 0 },
  { label: 'UI/UX Design', icon: Palette, className: '-right-14 top-24', delay: 0.6 },
  { label: 'Graphic Design', icon: Palette, className: '-left-14 bottom-20', delay: 1.1 },
  { label: 'Photoshop', icon: TbBrandAdobePhotoshop, className: '-right-12 bottom-10', delay: 0.3 },
  { label: 'Brand Identity', icon: Star, className: '-left-20 top-1/2', delay: 0.9 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute -right-32 top-40 h-96 w-96 rounded-full bg-amber/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/70 backdrop-blur dark:border-white/15 dark:bg-white/5 dark:text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Creative Developer &amp; Graphic Designer
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
        >
          I&apos;m <span className="text-accent">Apdirahman</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-4 text-base font-medium text-ink/60 dark:text-white/60 sm:text-lg"
        >
          Full-Stack Developer &amp; Visual Designer <span className="text-accentDeep dark:text-accent">(ApdowJr)</span>
        </motion.p>

        {/* Centerpiece */}
        <div className="relative mt-16 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr]">
          {/* Left rail */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="order-2 flex flex-col items-center gap-6 lg:order-1 lg:items-end"
          >
            <div className="flex gap-3 lg:flex-col">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink/70 transition-all hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white dark:border-white/15 dark:text-white/70"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>

            <div className="w-60 rounded-3xl border border-ink/10 bg-white/70 p-4 text-left shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                GitHub Active
              </p>
              <p className="mt-1 text-sm text-ink/60 dark:text-white/60">@ApdowJr · Contributor</p>
              <div className="my-3 h-px bg-ink/10 dark:bg-white/10" />
              <p className="text-xs font-bold uppercase tracking-wider">Client Reviews</p>
              <p className="mt-1 flex items-center gap-1 text-amberDeep dark:text-amber">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                ))}
                <span className="ml-1 text-sm font-bold text-ink dark:text-white">5.0</span>
              </p>
            </div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="relative order-1 mx-auto w-full max-w-[340px] lg:order-2"
          >
            <div
              className="absolute -inset-4 -z-10 rotate-3 rounded-[3rem] bg-gradient-to-br from-accent via-accent/70 to-amber opacity-90"
              aria-hidden="true"
            />
            <div className="overflow-hidden rounded-[2.6rem] border-4 border-ink bg-[#e8e2d6] shadow-soft dark:border-white/10">
              <img
                src="/images/portrait.webp"
                alt="Stylized portrait of Apdirahman (ApdowJr)"
                className="h-[420px] w-full object-cover object-top"
              />
            </div>

            <RotatingStamp className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-ink p-2 text-amber shadow-glow dark:bg-[#17171a] sm:-right-14 sm:-top-12 sm:h-32 sm:w-32" />

            {/* Floating skill pills (desktop) */}
            {pills.map(({ label, icon: Icon, className, delay }) => (
              <motion.span
                key={label}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
                className={`absolute hidden items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold shadow-soft dark:border-white/10 dark:bg-[#1c1c20] lg:inline-flex ${className}`}
              >
                <Icon size={13} className="text-accent" />
                {label}
              </motion.span>
            ))}
          </motion.div>

          {/* Right quote */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="order-3 flex flex-col items-center gap-6 lg:items-start"
          >
            <figure className="max-w-xs text-center lg:text-left">
              <span className="font-display text-6xl leading-none text-accent" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="-mt-4 text-xl font-semibold leading-snug text-balance sm:text-2xl">
                Blending clean code with bold visual storytelling.
              </blockquote>
              <figcaption className="mt-3 text-sm font-medium text-ink/50 dark:text-white/50">
                — ApdowJr, Founder of Jr Graphics
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Skill pills (mobile) */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 lg:hidden">
          {pills.map(({ label }) => (
            <span
              key={label}
              className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-semibold dark:border-white/10 dark:bg-white/5"
            >
              {label}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-accentDeep px-8 py-4 text-sm font-bold text-white shadow-glow transition-transform hover:scale-105"
          >
            View Portfolio
            <ArrowUpRight size={17} />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-8 py-4 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white dark:border-white/70 dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-ink"
          >
            Hire Me
          </MagneticButton>
        </motion.div>

        <motion.a
          href="#services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-14 inline-flex flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-ink/40 dark:text-white/40"
        >
          Scroll
          <ArrowDown size={15} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}