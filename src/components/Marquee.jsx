const items = [
  'Web Development',
  'UI/UX Design',
  'Graphic Design',
  'Poster & Brand Art',
  'Dashboard Design',
  'React & Next.js',
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-6 font-display text-xl font-extrabold uppercase tracking-tight text-white sm:text-2xl">
            {item}
          </span>
          <span className="star-glow text-2xl" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative -rotate-1 scale-[1.02] overflow-hidden bg-ink py-5 dark:bg-[#17171a]" aria-hidden="true">
      <div className="marquee-track">
        <Row />
        <Row />
      </div>
    </div>
  );
}