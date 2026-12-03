import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Star, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Reveal from './ui/Reveal';
import TiltCard from './ui/TiltCard';

const ENRICH = {
  Xasuus: {
    description: 'A clean Android notes app — “Xasuus” means memory in Somali. Capture thoughts fast with a focused, offline-first experience.',
    tags: ['Kotlin', 'Android', 'Material Design'],
  },
  Flowtop: {
    description: 'Cross-platform productivity app built with Flutter — organize tasks and keep your flow on any screen.',
    tags: ['Dart', 'Flutter', 'Mobile'],
  },
  'tflash-pro': {
    description: 'Feature-rich web app deployed on Vercel — a polished TypeScript build with a live production demo.',
    tags: ['TypeScript', 'React', 'Vercel'],
  },
  'Muke-E': {
    description: '“Luqad is bar” — an interactive language-learning experience crafted with TypeScript and a playful UI.',
    tags: ['TypeScript', 'Next.js', 'Education'],
  },
  'Babelish-': {
    description: 'A modern language platform with a bold, friendly interface. Live and shipping on Vercel.',
    tags: ['TypeScript', 'React', 'Tailwind'],
  },
};

const FALLBACK_REPOS = [
  {
    name: 'Flowtop',
    language: 'Dart',
    stargazers_count: 2,
    html_url: 'https://github.com/ApdowJr/Flowtop',
    homepage: null,
  },
  {
    name: 'Xasuus',
    language: 'Kotlin',
    stargazers_count: 1,
    html_url: 'https://github.com/ApdowJr/Xasuus',
    homepage: null,
  },
  {
    name: 'tflash-pro',
    language: 'TypeScript',
    stargazers_count: 1,
    html_url: 'https://github.com/ApdowJr/tflash-pro',
    homepage: 'https://tfalsh-pro.vercel.app',
  },
  {
    name: 'Muke-E',
    language: 'TypeScript',
    stargazers_count: 1,
    html_url: 'https://github.com/ApdowJr/Muke-E',
    homepage: 'https://muke-e.vercel.app',
  },
  {
    name: 'Babelish-',
    language: 'TypeScript',
    stargazers_count: 1,
    html_url: 'https://github.com/ApdowJr/Babelish-',
    homepage: 'https://babelish.vercel.app/',
  },
];

const LANGUAGE_COLORS = {
  TypeScript: 'bg-sky-500',
  JavaScript: 'bg-amber',
  Kotlin: 'bg-accent',
  Dart: 'bg-cyan-500',
};

const designs = [
  {
    src: '/images/poster-summit.jpg',
    title: 'Summit Supply — Campaign Poster',
    category: 'Poster Art · Brand Collab',
    span: 'col-span-2 row-span-2',
  },
  {
    src: '/images/poster-mogadishu.jpg',
    title: 'Mogadishu Nights',
    category: 'Screen Print · Event Poster',
    span: 'col-span-1 row-span-2',
  },
  {
    src: '/images/poster-xasuus.jpg',
    title: 'Xaasuus — Typographic Print',
    category: 'Typography · Editorial',
    span: 'col-span-1 row-span-1',
  },
  {
    src: '/images/poster-neon-souk.jpg',
    title: 'Neon Souk — Night Market',
    category: 'Poster Art · Photo Manipulation',
    span: 'col-span-1 row-span-1',
  },
  {
    src: '/images/poster-apex.jpg',
    title: 'Apex Trail — Sports Campaign',
    category: 'Campaign · Art Direction',
    span: 'col-span-1 row-span-1 md:col-span-2',
  },
  {
    src: '/images/brand-jrgraphics.jpg',
    title: 'Jr Graphics — Brand Identity',
    category: 'Branding · Visual Identity',
    span: 'col-span-1 row-span-1 md:col-span-2',
  },
];

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'code', label: 'Code & Web (GitHub)' },
  { id: 'design', label: 'Graphic Design (Jr Graphics)' },
];

function Lightbox({ index, onClose, onNavigate }) {
  const design = designs[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onNavigate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={design.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X size={20} />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(-1);
        }}
        aria-label="Previous design"
        className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-8"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(1);
        }}
        aria-label="Next design"
        className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8"
      >
        <ChevronRight size={22} />
      </button>

      <motion.figure
        key={design.src}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-h-[90vh] max-w-4xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={design.src}
          alt={design.title}
          className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center">
          <p className="font-display text-lg font-bold text-white">{design.title}</p>
          <p className="text-sm text-white/60">
            {design.category} · {index + 1}/{designs.length}
          </p>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}

function RepoCard({ repo, index }) {
  const enrich = ENRICH[repo.name] || {};
  const tags = enrich.tags || [repo.language, 'Open Source'].filter(Boolean);
  const description =
    enrich.description ||
    repo.description ||
    'Open-source project by Apdirahman — explore the code on GitHub.';

  return (
    <Reveal delay={index * 0.07} className="h-full">
      <TiltCard className="h-full">
        <article className="group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-white p-6 shadow-soft transition-colors hover:border-accent/60 dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-white dark:bg-white/10">
              <FaGithub size={20} />
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-amber/15 px-3 py-1 text-xs font-bold text-amberDeep dark:text-amber">
              <Star size={13} fill="currentColor" strokeWidth={0} />
              {repo.stargazers_count}
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{repo.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60 dark:text-white/60">{description}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {repo.language && (
              <li className="flex items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1 text-[11px] font-semibold dark:border-white/15">
                <span className={`h-2 w-2 rounded-full ${LANGUAGE_COLORS[repo.language] || 'bg-accent'}`} />
                {repo.language}
              </li>
            )}
            {tags
              .filter((t) => t !== repo.language)
              .slice(0, 2)
              .map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink/10 px-3 py-1 text-[11px] font-semibold dark:border-white/15"
                >
                  {tag}
                </li>
              ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.03] dark:bg-white dark:text-ink"
            >
              <FaGithub size={14} />
              View on GitHub
            </a>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accentDeep px-4 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.03]"
              >
                Live Demo
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

function DesignGrid({ onOpen }) {
  return (
    <div id="design" className="grid auto-rows-[150px] grid-cols-2 gap-4 sm:auto-rows-[190px] md:grid-cols-4">
      {designs.map((design, index) => (
        <Reveal key={design.src} delay={index * 0.06} className={design.span}>
          <button
            type="button"
            onClick={() => onOpen(index)}
            className="group relative h-full w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink text-left"
            aria-label={`Open ${design.title}`}
          >
            <img
              src={design.src}
              alt={design.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="absolute right-4 top-4 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-all group-hover:translate-y-0 group-hover:opacity-100">
              <Expand size={15} />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <span className="block font-display text-sm font-bold text-white sm:text-base">{design.title}</span>
              <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-wider text-amber">
                {design.category}
              </span>
            </span>
          </button>
        </Reveal>
      ))}
    </div>
  );
}

export default function Projects() {
  const [tab, setTab] = useState('all');
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const applyHash = () => {
      if (window.location.hash === '#design') {
        setTab('design');
        setTimeout(() => document.getElementById('design')?.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('https://api.github.com/users/ApdowJr/repos?per_page=100&sort=updated')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return;
        const filtered = data.filter((r) => !r.fork && r.name.toLowerCase() !== 'apdowjr');
        if (filtered.length === 0) return;
        filtered.sort(
          (a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at)
        );
        setRepos(filtered);
      })
      .catch(() => {
        /* keep curated fallback data */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleRepos = useMemo(() => (tab === 'all' ? repos.slice(0, 3) : repos), [tab, repos]);
  const showCode = tab === 'all' || tab === 'code';
  const showDesign = tab === 'all' || tab === 'design';

  const navigate = (dir) =>
    setLightboxIndex((i) => (i === null ? i : (i + dir + designs.length) % designs.length));

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accentDeep dark:text-accent">Selected Work</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Featured Projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/60 dark:text-white/60">
              Live repositories from{' '}
              <a
                href="https://github.com/ApdowJr"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-accentDeep underline-offset-4 dark:text-accent hover:underline"
              >
                github.com/ApdowJr
              </a>{' '}
              plus a curated wall of graphic design from Jr Graphics.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div role="tablist" aria-label="Project filters" className="inline-flex flex-wrap gap-2 rounded-full border border-ink/10 bg-white p-1.5 dark:border-white/10 dark:bg-white/5">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  tab === t.id
                    ? 'bg-ink text-white dark:bg-accent'
                    : 'text-ink/60 hover:text-ink dark:text-white/60 dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        {showCode && (
          <div className="mt-12">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleRepos.map((repo, i) => (
                <RepoCard key={repo.name} repo={repo} index={i} />
              ))}
            </div>
            <Reveal className="mt-10 text-center">
              <a
                href="https://github.com/ApdowJr?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3.5 text-sm font-bold transition-colors hover:bg-ink hover:text-white dark:border-white/60 dark:hover:bg-white dark:hover:text-ink"
              >
                <FaGithub size={17} />
                View all repositories on GitHub
                <ArrowUpRight size={16} />
              </a>
            </Reveal>
          </div>
        )}

        {showDesign && (
          <div className={showCode ? 'mt-20' : 'mt-12'}>
            <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Graphic Design <span className="text-accent">· Jr Graphics</span>
                </h3>
                <p className="mt-2 text-sm text-ink/60 dark:text-white/60">
                  Posters, Photoshop manipulations &amp; brand visuals — click any piece to expand.
                </p>
              </div>
            </Reveal>
            <div className="noise rounded-[2.5rem] border border-white/10 bg-ink p-4 sm:p-6">
              <DesignGrid onOpen={setLightboxIndex} />
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox index={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={navigate} />
        )}
      </AnimatePresence>
    </section>
  );
}