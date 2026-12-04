import { Quote } from 'lucide-react';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import { testimonials } from '../data/site';

/**
 * Renders only when `testimonials` has real, attributable quotes in
 * src/data/site.js. It stays out of the page until then — no invented names,
 * roles, or results.
 */
export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="border-y border-ink/10 bg-white/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Client words"
            titleId="testimonials-title"
            title="What clients say"
            intro="Short notes from the people I have designed and built with."
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal as="li" key={item.name} delay={index * 0.06} className="h-full">
              <figure className="card flex h-full flex-col p-6 sm:p-7">
                <Quote size={22} className="text-brand-600" aria-hidden="true" />
                <blockquote className="mt-4 text-[17px] leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto pt-6 text-sm">
                  <span className="block font-bold text-ink">{item.name}</span>
                  <span className="block text-ink-muted">{item.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
