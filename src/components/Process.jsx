import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const steps = [
  {
    title: 'Scope & strategy',
    body: 'We align on the goals, the people using it, the deliverables, and the timeline — with zero fluff.',
    output: 'A written scope, timeline, and fixed quote.',
  },
  {
    title: 'Design & structure',
    body: 'Wireframes, visual direction, and UI components, crafted for clarity and speed before a line of code is written.',
    output: 'Approved structure and a clear visual direction.',
  },
  {
    title: 'Build & integration',
    body: 'Clean, responsive code with real functionality, performance tuning, and QA at every milestone.',
    output: 'A working build on a review link.',
  },
  {
    title: 'Launch & handover',
    body: 'Deployment, final checks, and clear documentation, so you can move forward with confidence.',
    output: 'A live site, the files, and a walkthrough.',
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="border-y border-ink/10 bg-white/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            titleId="process-title"
            title="Four steps, no mystery"
            intro="You always know what is happening, what comes next, and what it costs."
          />
        </Reveal>

        <ol className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.06} className="relative border-t border-ink/15 pt-8">
              <span
                aria-hidden="true"
                className="absolute -top-[22px] left-0 grid h-11 w-11 place-items-center rounded-full bg-brand-600 font-display text-sm font-extrabold text-white"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-heading text-lg font-extrabold tracking-tight">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">{step.body}</p>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-brand-600">
                You leave with
              </p>
              <p className="mt-1 text-base font-semibold text-ink">{step.output}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12">
          <p className="rounded-2xl border border-ink/10 bg-cream px-5 py-4 text-base text-ink-soft">
            <span className="font-bold text-ink">Timing:</span> it depends on scope. Your dates are written into
            the quote before anything starts, so you are never guessing from a vague estimate.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
