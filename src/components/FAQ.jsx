import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const faqs = [
  {
    question: 'How fast do you reply to project enquiries?',
    answer:
      'Within one business day — with clear next steps, a straight answer on fit, or a few questions if the brief needs tightening before a quote.',
  },
  {
    question: 'Do you handle both design and development?',
    answer:
      'Yes. I handle the visual layout, the UI components, and the front-end implementation end to end, so nothing gets lost between a design file and the live build.',
  },
  {
    question: 'Can we start with a smaller scope and expand later?',
    answer:
      'Yes. Projects are structured in clear phases: launch the essential scope first, then add pages, features, or polish once the site is live and earning its keep.',
  },
  {
    question: 'What do you need from me to get started?',
    answer:
      'A short summary of what you are building, who it is for, your target timeline, and any references or goals you have in mind. A rough draft is enough — I can tighten the wording with you.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-y border-ink/10 bg-white/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            titleId="faq-title"
            title="Questions, answered"
            intro="If your question is not here, ask it directly — you will get a real answer, not a sales call."
          />
          <a href="#contact" className="btn btn-secondary mt-7">
            Ask a question
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-3xl border border-ink/10 bg-white">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="border-b border-ink/10 last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      id={`faq-question-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-cream/70 sm:px-6"
                    >
                      <span className="font-heading text-[17px] font-bold leading-snug">
                        {faq.question}
                      </span>
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-ink">
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    hidden={!isOpen}
                    className="px-5 pb-5 sm:px-6"
                  >
                    <p className="max-w-2xl text-base leading-relaxed text-ink-muted">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
