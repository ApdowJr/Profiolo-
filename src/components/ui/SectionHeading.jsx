export default function SectionHeading({ eyebrow, title, intro, action, titleId, className = '' }) {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={titleId} className="display-2 mt-3">
          {title}
        </h2>
        {intro ? <p className="lead mt-4 max-w-xl">{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
