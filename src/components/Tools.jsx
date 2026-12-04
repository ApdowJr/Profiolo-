const tools = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Supabase',
  'Figma',
  'Photoshop',
  'Flutter',
  'Kotlin',
];

export default function Tools() {
  return (
    <section aria-labelledby="tools-title" className="border-y border-ink/10 bg-white/50">
      <div className="shell flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-8 lg:py-7">
        <h2
          id="tools-title"
          className="text-[13px] font-bold uppercase tracking-[0.16em] text-ink-muted"
        >
          Built and designed with
        </h2>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {tools.map((tool) => (
            <li key={tool} className="text-base font-semibold text-ink-soft">
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
