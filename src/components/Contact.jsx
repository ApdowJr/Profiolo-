import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Reveal from './ui/Reveal';
import { budgets, projectTypes, site, timelines } from '../data/site';

const initialValues = {
  name: '',
  email: '',
  type: projectTypes[0],
  budget: budgets[0],
  timeline: timelines[0],
  message: '',
};

/* The details prompt follows the selected scope, so the form adapts as you pick. */
const messagePlaceholders = {
  'Landing page':
    'Tell me about the launch — the goal, the one action visitors should take, and your deadline.',
  'Full website': 'Tell me about the site — the pages you need, who it is for, and when it should go live.',
  'Product UI':
    'Tell me about the product — the main screens, the people using it, and what is not working today.',
  'Brand visuals': 'Tell me about the campaign — what it is for, where it will appear, and your deadline.',
  'Something else': 'What are you building, who is it for, and when does it need to be live?',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field, value) {
  const trimmed = value.trim();

  if (field === 'name') {
    if (!trimmed) return 'Please add your name.';
    if (trimmed.length < 2) return 'Please use at least two characters.';
  }

  if (field === 'email') {
    if (!trimmed) return 'Please add an email address so I can reply.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Check the address — it looks incomplete (name@domain.com).';
  }

  if (field === 'message') {
    if (!trimmed) return 'Please add a short description of the project.';
    if (trimmed.length < 20) return `A little more detail, please — ${trimmed.length} of 20 characters.`;
  }

  return '';
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const successRef = useRef(null);

  useEffect(() => {
    if (status === 'sent') {
      successRef.current?.focus();
    }
  }, [status]);

  const draft = `Hi Apdow Jr,

${values.message}

Project type: ${values.type}
Budget: ${values.budget}
Timeline: ${values.timeline}
Name: ${values.name}
Email: ${values.email}`;

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `New ${values.type} enquiry — ${values.name || 'website enquiry'}`
  )}&body=${encodeURIComponent(draft)}`;

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!['name', 'email', 'message'].includes(name)) return;
    // Empty required fields are flagged on submit, not while tabbing through.
    if (!value.trim()) return;
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors).find((field) => nextErrors[field]);
    if (firstInvalid) {
      const count = Object.values(nextErrors).filter(Boolean).length;
      setAnnouncement(`${count} field${count > 1 ? 's need' : ' needs'} attention.`);
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('sent');
    setAnnouncement('Your email draft is ready. Nothing has been sent automatically.');
    window.location.href = mailtoHref;
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setAnnouncement('Draft copied to your clipboard.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setAnnouncement('Copying failed. You can email me directly at hello@jrgraphics.design.');
    }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopiedAddress(true);
      setAnnouncement('Email address copied to your clipboard.');
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setAnnouncement('Copying failed. The address is hello@jrgraphics.design.');
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
    setCopied(false);
    setAnnouncement('Form cleared.');
    nameRef.current?.focus();
  };

  const describedBy = (field) => (errors[field] ? `${field}-error` : undefined);

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-brand-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow">Start a project</p>
            <h2 id="contact-title" className="display-2 mt-3">
              Tell me what you&apos;re building.
            </h2>
            <p className="lead mt-4">
              Share a quick overview of your project, timeline, and goals. I will reply within one business
              day — with clear next steps, or a straight answer if I am not the right fit.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <h3 className="font-heading text-[13px] font-bold uppercase tracking-[0.14em] text-ink-muted">
              What happens next
            </h3>
            <ol className="mt-4 flex flex-col gap-3">
              {[
                'I read your message and reply with questions or a call invite.',
                'We talk for 20 minutes about scope, budget, and timing.',
                'You get a written quote with fixed dates — then you decide.',
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-base leading-snug text-ink-soft">
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white font-heading text-[13px] font-bold text-brand-700"
                  >
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.12} className="mt-8 flex flex-col gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-[56px] w-fit items-center gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-3 font-semibold shadow-card transition-colors hover:border-brand-400"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span className="break-all">{site.email}</span>
              <ArrowUpRight size={16} className="ml-auto text-ink-muted" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap gap-2">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <FaGithub size={16} aria-hidden="true" />
                github.com/ApdowJr
              </a>
              <button type="button" onClick={copyAddress} className="btn btn-secondary btn-sm">
                {copiedAddress ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copiedAddress ? 'Email copied' : 'Copy email address'}
              </button>
            </div>

            <p className="text-[14px] text-ink-muted">Working remotely with clients worldwide.</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-card sm:p-8">
            {status === 'sent' ? (
              <div ref={successRef} tabIndex={-1} role="status" aria-labelledby="success-title">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-800">
                  <CheckCircle2 size={26} aria-hidden="true" />
                </span>
                <h3 id="success-title" className="mt-5 font-heading text-2xl font-extrabold tracking-tight">
                  Your email draft is ready
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  Your email app should have opened with everything filled in. <strong>Nothing has been sent
                  automatically</strong> — press send there and it reaches me at {site.email}.
                </p>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  If no email app opened, copy the draft and send it to me directly.
                </p>

                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <a href={mailtoHref} className="btn btn-primary">
                    Open email app
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <button type="button" onClick={copyDraft} className="btn btn-secondary">
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    {copied ? 'Copied to clipboard' : 'Copy the draft'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-4 inline-flex min-h-[44px] items-center text-base font-bold text-brand-600 underline-offset-4 hover:text-brand-700 hover:underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <p className="text-[13px] font-semibold text-ink-muted">
                  Fields marked * are required.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="label">
                      Your name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={update}
                      onBlur={handleBlur}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={describedBy('name')}
                      className="field"
                      placeholder="e.g. Amina Yusuf"
                    />
                    {errors.name ? (
                      <p id="name-error" className="error-text">
                        <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="email" className="label">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={update}
                      onBlur={handleBlur}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={describedBy('email')}
                      className="field"
                      placeholder="you@company.com"
                    />
                    {errors.email ? (
                      <p id="email-error" className="error-text">
                        <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <fieldset className="mt-4">
                  <legend className="label">What do you need?</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {projectTypes.map((type) => {
                      const active = values.type === type;
                      return (
                        <label key={type} className="choice" data-active={active}>
                          <input
                            type="radio"
                            name="type"
                            value={type}
                            checked={active}
                            onChange={update}
                            className="sr-only"
                          />
                          {type}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="timeline" className="label">
                      Timeline
                    </label>
                    <select id="timeline" name="timeline" value={values.timeline} onChange={update} className="field">
                      {timelines.map((timeline) => (
                        <option key={timeline} value={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className="label">
                      Budget
                    </label>
                    <select id="budget" name="budget" value={values.budget} onChange={update} className="field">
                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="message" className="label">
                    Project details <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={update}
                    onBlur={handleBlur}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                    className="field resize-y"
                    placeholder={messagePlaceholders[values.type]}
                  />
                  {errors.message ? (
                    <p id="message-error" className="error-text">
                      <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  ) : (
                    <p id="message-hint" className="hint">
                      A sentence or two is enough. No attachment needed at this stage.
                    </p>
                  )}
                </div>

                <button type="submit" className="btn btn-primary mt-6 w-full">
                  <Send size={17} aria-hidden="true" />
                  Send project details
                </button>

                <p className="hint text-center">
                  This opens your email app with the details filled in — nothing is sent automatically. Your
                  details are only used to reply.
                </p>
              </form>
            )}

            <p aria-live="polite" className="sr-only">
              {announcement}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
