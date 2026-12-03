import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import Reveal from './ui/Reveal';

const EMAIL = 'hello@jrgraphics.design';

const projectTypes = ['Web Development', 'UI/UX Design', 'Graphic Design', 'Branding & Identity', 'Other'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: projectTypes[0], message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New ${form.type} project — ${form.name}`);
    const body = encodeURIComponent(
      `Hi Apdirahman,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const inputClasses =
    'w-full rounded-2xl border border-ink/15 bg-white px-5 py-3.5 text-sm font-medium text-ink placeholder:text-ink/40 transition-colors focus:border-accent dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40';

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-accentDeep dark:text-accent">Contact</span>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Let&apos;s build something <span className="text-accent">bold.</span>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink/60 dark:text-white/60">
                Have a product to ship, a brand to launch, or a poster that needs to turn heads? Tell me
                about it — I usually reply within a day.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex w-fit items-center gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 font-semibold shadow-soft transition-colors hover:border-accent dark:border-white/10 dark:bg-white/5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white">
                  <Mail size={18} />
                </span>
                {EMAIL}
                <ArrowUpRight
                  size={16}
                  className="text-ink/40 transition-transform group-hover:rotate-45 dark:text-white/40"
                />
              </a>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/ApdowJr"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-ink hover:text-white dark:border-white/20 dark:hover:bg-white dark:hover:text-ink"
                >
                  <FaGithub size={16} />
                  github.com/ApdowJr
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-bold transition-colors hover:border-accent hover:text-accent dark:border-white/20"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm text-ink/50 dark:text-white/50">
                <MapPin size={15} className="text-accent" />
                Working remotely · Open to freelance &amp; collabs
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-ink/10 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/5 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink/60 dark:text-white/60">
                    Name
                  </span>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Your name"
                    className={inputClasses}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink/60 dark:text-white/60">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@email.com"
                    className={inputClasses}
                  />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink/60 dark:text-white/60">
                  Project Type
                </span>
                <select value={form.type} onChange={update('type')} className={inputClasses}>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="text-ink">
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-5 block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ink/60 dark:text-white/60">
                  Message
                </span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Tell me about your project, goals, and timeline…"
                  className={`${inputClasses} resize-none`}
                />
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accentDeep px-8 py-4 text-sm font-bold text-white shadow-glow transition-transform hover:scale-[1.02]"
              >
                <Send size={16} />
                Send Message
              </button>

              {sent && (
                <p className="mt-4 text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  Opening your email app — thanks for reaching out!
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}