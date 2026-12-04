import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const faqs = [
  {
    question: 'Do I need final copy and content before we start?',
    answer:
      'No. A rough outline, a few competitors you like, and a sense of the goal is enough to begin. I will help tighten the wording as part of the design. If you already have final copy, even better.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'It depends on scope — a single page moves much faster than a site with brand work behind it. Your exact dates are written into the quote before any work starts, so the schedule is agreed rather than guessed.',
  },
  {
    question: 'Can we work together across time zones?',
    answer:
      'Yes. I work remotely with clients worldwide and reply within one business day. Reviews happen on a shared link, so we do not need to be online at the same time.',
  },
  {
    question: 'Do you only design, or do you build as well?',
    answer:
      'Both. I design the interface and build it in React, Next.js, or plain HTML. Nothing gets lost between a design file and the live site, because the same person owns both.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'You get the files, the deployed site, and a short walkthrough so you can make basic updates. A support window is agreed in the scope; ongoing help can be arranged separately.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Payment terms are agreed in writing before work begins, and the split is confirmed in your quote. Nothing is charged until you have approved the scope.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-y border-ink/10 bg-white/60 py-16 sm:py-20 lg:py-28"
    >
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            titleId="faq-title"
            title="The things people ask first"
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
