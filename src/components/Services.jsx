import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import Reveal from './ui/Reveal';

const services = [
  {
    title: 'Web & App Development',
    tags: ['React', 'Next.js', 'Tailwind', 'Full-Stack Solutions'],
    description:
      'Fast, scalable websites and apps engineered with modern stacks. From first commit to production deploy — clean architecture, smooth interactions, and performance baked in.',
  },
  {
    title: 'UI/UX & Website Design',
    tags: ['Landing Pages', 'Responsive Design', 'Prototyping', 'Design Systems'],
    description:
      'Interfaces that feel obvious from the first tap. Wireframes, prototypes, and pixel-perfect responsive layouts built on reusable design systems that convert visitors into customers.',
  },
  {
    title: 'Graphic & Poster Design (Jr Graphics)',
    tags: ['Adobe Photoshop', 'Brand Collabs', 'Social Media Visuals', 'Typography'],
    description:
      'Loud, fearless visuals under the Jr Graphics banner — streetwear posters, photo manipulations, and social campaigns with gritty textures and type that demands attention.',
  },
  {
    title: 'Dashboard & SaaS Design',
    tags: ['Data Visualization', 'Admin Panels', 'User Flows'],
    description:
      'Dense data made digestible. Admin panels, analytics dashboards, and SaaS flows with clear hierarchy, thoughtful charts, and zero clutter.',
  },
  {
    title: 'Branding & Visual Identity',
    tags: ['Logos', 'Style Guides', 'Creative Direction'],
    description:
      'Identities with a pulse — logos, color systems, and style guides that keep every touchpoint consistent, memorable, and unmistakably yours.',
  },
];

export default function Services() {
  const [openSet, setOpenSet] = useState(new Set([1]));
  const allOpen = openSet.size === services.length;

  const toggle = (index) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const toggleAll = () => {
    setOpenSet(allOpen ? new Set([1]) : new Set(services.map((_, i) => i)));
  };

  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accentDeep dark:text-accent">My Services</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              How I Bring Ideas to Life
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleAll}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 text-sm font-bold transition-colors hover:bg-ink hover:text-white dark:border-white/60 dark:hover:bg-white dark:hover:text-ink"
          >
            {allOpen ? 'Show Less' : 'View All Services'}
            <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
          </button>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4">
          {services.map((service, index) => {
            const open = openSet.has(index);
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <motion.div
                  layout
                  className={`overflow-hidden rounded-[2rem] border transition-colors duration-300 ${
                    open
                      ? 'border-ink bg-ink text-white dark:border-white/15 dark:bg-[#17171a]'
                      : 'border-ink/10 bg-white hover:border-accent/60 dark:border-white/10 dark:bg-white/5'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-5 px-6 py-6 text-left sm:px-8"
                  >
                    <span
                      className={`font-display text-sm font-bold ${open ? 'text-accent' : 'text-ink/40 dark:text-white/40'}`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 font-display text-lg font-bold tracking-tight sm:text-2xl">
                      {service.title}
                    </span>
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors ${
                        open ? 'bg-accent text-white' : 'bg-ink/5 dark:bg-white/10'
                      }`}
                    >
                      {open ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-8 sm:px-8 sm:pl-[4.5rem]">
                          <p className="max-w-2xl text-base leading-relaxed text-white/70">
                            {service.description}
                          </p>
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {service.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/90"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}