export default function Footer() {
  return (
    <footer className="border-t border-ink/10 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:text-left">
        <p className="text-sm font-medium text-ink/60 dark:text-white/60">
          © 2026 Apdirahman (ApdowJr) — <span className="font-bold text-accentDeep dark:text-accent">Jr Graphics</span>. All
          rights reserved.
        </p>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/40 dark:text-white/40">
          Designed &amp; built with React · Tailwind · Framer Motion
        </p>
      </div>
    </footer>
  );
}