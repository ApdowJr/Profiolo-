import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/theme-context';

const links = [
  { label: 'Home', href: '#home', event: null },
  { label: 'Services', href: '#services', event: null },
  { label: 'Projects', href: '#projects', event: 'show-projects' },
  { label: 'Graphic Design', href: '#design', event: 'show-design' },
  { label: 'About Me', href: '#about', event: null },
];

function fireNavEvent(name) {
  if (name) window.dispatchEvent(new Event(name));
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary"
        className={`pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-white transition-shadow duration-300 dark:bg-[#17171a] dark:ring-1 dark:ring-white/10 ${
          scrolled ? 'shadow-soft' : ''
        }`}
      >
        <a href="#home" className="flex items-center gap-1 font-display text-lg font-extrabold tracking-tight">
          ApdowJr
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="grid h-10 w-10 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#contact"
            className="hidden items-center gap-1 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition-transform hover:scale-105 sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full text-white lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto absolute inset-x-4 top-[4.75rem] rounded-3xl bg-ink p-4 text-white shadow-soft dark:bg-[#17171a] dark:ring-1 dark:ring-white/10 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => {
                      fireNavEvent(link.event);
                      setOpen(false);
                    }}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink"
                >
                  Let&apos;s Talk
                  <ArrowUpRight size={15} />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}