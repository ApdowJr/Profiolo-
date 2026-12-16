import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Send } from 'lucide-react';
import Reveal from './ui/Reveal';
import SocialLinks from './ui/SocialLinks';
import { projectTypes, site } from '../data/site';

const initialValues = {
  name: '',
  email: '',
  type: projectTypes[0],
  message: '',
};

const messagePlaceholders = {
  'SaaS / Web App':
    'Tell me about the platform — the core workflow, who uses it, and what success looks like.',
  'Product UI/UX':
    'Tell me about the product — the main screens, the people using it, and what is not working today.',
  'Mobile App':
    'Tell me about the app — the main flows, the platforms you need, and when it should ship.',
  'Full-Stack Build':
    'What are you building, who is it for, and when does it need to be live?',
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

function FieldError({ id, children }) {
  return (
    <p id={id} className="field-error" role="alert">
      <AlertCircle size={15} aria-hidden="true" /> {children}
    </p>
  );
}

/**
 * Contact — a balanced two-column card. Left: direct contact details and
 * socials. Right: the project inquiry form with pill project types.
 * There is no form backend on this static site: submitting validates the
 * fields and opens a prefilled email draft, and the UI says so plainly.
 */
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
    if (status === 'sent') successRef.current?.focus();
  }, [status]);

  const draft = `Hi Apdow Jr,

${values.message}

Project type: ${values.type}
Name: ${values.name}
Email: ${values.email}`;

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `New ${values.type} enquiry — ${values.name || 'project enquiry'}`
  )}&body=${encodeURIComponent(draft)}`;

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!['name', 'email', 'message'].includes(name)) return;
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
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setAnnouncement(`Copying failed. You can email me directly at ${site.email}.`);
    }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopiedAddress(true);
      setAnnouncement('Email address copied to your clipboard.');
      window.setTimeout(() => setCopiedAddress(false), 3000);
    } catch {
      setAnnouncement(`Copying failed. The address is ${site.email}.`);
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

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <Reveal>
          <div className="contact-card">
            <div className="contact-info">
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title" className="section-title">
                Let&rsquo;s build something great.
              </h2>
              <p className="contact-copy">
                Have a SaaS idea, a product that needs cleaner UI, or an app to ship? Tell me about
                it — I typically reply within one business day with clear next steps.
              </p>

              <div className="contact-direct">
                <button
                  className={`email-copy${copiedAddress ? ' is-copied' : ''}`}
                  type="button"
                  onClick={copyAddress}
                >
                  {site.email}
                  {copiedAddress ? (
                    <Check aria-hidden="true" size={16} />
                  ) : (
                    <Copy aria-hidden="true" size={16} />
                  )}
                </button>
                <p className="copy-status" aria-live="polite">
                  {copiedAddress ? 'Email copied to clipboard' : 'Tap to copy — or use the form.'}
                </p>
              </div>

              <ul className="contact-links">
                <li>
                  <a href={site.github} target="_blank" rel="noopener noreferrer">
                    github.com/ApdowJr
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </li>
                <li>
                  <a href={site.midesync} target="_blank" rel="noopener noreferrer">
                    midesync.com
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </li>
              </ul>

              <SocialLinks className="contact-socials" />
            </div>

            <div className="contact-form-wrap">
              {status === 'sent' ? (
                <div ref={successRef} tabIndex={-1} role="status" aria-labelledby="success-title">
                  <span className="success-icon">
                    <CheckCircle2 size={26} aria-hidden="true" />
                  </span>
                  <h3 id="success-title">Your email draft is ready</h3>
                  <p className="success-copy">
                    Your email app should have opened with everything filled in.{' '}
                    <strong>Nothing has been sent automatically</strong> — press send there and it
                    reaches me at {site.email}.
                  </p>
                  <p className="success-copy">
                    If no email app opened, copy the draft and send it to me directly.
                  </p>
                  <div className="success-actions">
                    <a href={mailtoHref} className="button button-primary">
                      Open email app
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <button type="button" className="button button-secondary" onClick={copyDraft}>
                      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                      {copied ? 'Copied to clipboard' : 'Copy the draft'}
                    </button>
                  </div>
                  <button type="button" className="success-reset" onClick={resetForm}>
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate>
                  <h3 className="form-title">Start a project</h3>
                  <p className="form-required">Fields marked * are required.</p>

                  <div className="form-row">
                    <div>
                      <label htmlFor="contact-name">
                        Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        enterKeyHint="next"
                        value={values.name}
                        onChange={update}
                        onBlur={handleBlur}
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        placeholder="Your name"
                      />
                      {errors.name ? <FieldError id="name-error">{errors.name}</FieldError> : null}
                    </div>
                    <div>
                      <label htmlFor="contact-email">
                        Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={values.email}
                        onChange={update}
                        onBlur={handleBlur}
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="you@company.com"
                      />
                      {errors.email ? <FieldError id="email-error">{errors.email}</FieldError> : null}
                    </div>
                  </div>

                  <fieldset className="chip-fieldset">
                    <legend className="group-label">Project type</legend>
                    <div className="chips">
                      {projectTypes.map((type) => (
                        <label className="chip" key={type} data-selected={values.type === type}>
                          <input
                            type="radio"
                            name="type"
                            value={type}
                            checked={values.type === type}
                            onChange={update}
                          />
                          {type}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label htmlFor="contact-message">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={update}
                      onBlur={handleBlur}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                      placeholder={messagePlaceholders[values.type]}
                    />
                    {errors.message ? (
                      <FieldError id="message-error">{errors.message}</FieldError>
                    ) : (
                      <p
                        id="message-hint"
                        className={`field-hint${values.message.trim().length >= 20 ? ' is-ready' : ''}`}
                      >
                        <span>A sentence or two is enough — 20 characters minimum.</span>
                        <span className="field-counter">
                          {values.message.trim().length >= 20
                            ? `${values.message.trim().length} chars · Ready`
                            : `${values.message.trim().length} / 20`}
                        </span>
                      </p>
                    )}
                  </div>

                  <button className="button button-primary submit" type="submit">
                    Send Message
                    <Send aria-hidden="true" size={16} />
                  </button>
                  <small className="form-note">
                    Opens your email app with the details filled in — nothing is sent automatically.
                  </small>
                </form>
              )}
              <p aria-live="polite" className="sr-only">
                {announcement}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
