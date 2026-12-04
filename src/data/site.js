/**
 * Single source of truth for brand-level content.
 *
 * The brand is "Apdow Jr" (the public name of Apdirahman / ApdowJr). The
 * earlier "Qimeee" working title has been retired. Change `brand` here to
 * re-brand the whole page.
 */
export const site = {
  brand: 'apdow jr',
  studio: 'Apdow Jr',
  owner: 'Apdow Jr',
  email: 'hello@jrgraphics.design',
  github: 'https://github.com/ApdowJr',
  cv: '/Apdirahman-ApdowJr-CV.pdf',
  tagline: 'Web builds, UI/UX design, and visual identity by Apdow Jr',
};

/**
 * Hero trust bar. These figures are carried over from the previous site at the
 * owner's direction — confirm them before publishing.
 */
export const stats = [
  { value: '24+', label: 'Projects delivered' },
  { value: '3+', label: 'Years designing & building' },
  { value: '1 day', label: 'Typical reply' },
];

/**
 * Client quotes. Empty until real, attributable quotes exist — the Testimonials
 * section renders nothing while this array is empty, so no quote can be
 * invented. Add `{ quote, name, role }` objects to switch it on.
 */
export const testimonials = [];

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export const projectTypes = [
  'Landing page',
  'Full website',
  'Product UI',
  'Brand visuals',
  'Something else',
];

/* Budget bands are form options, not published pricing — adjust freely. */
export const budgets = ['Not sure yet', 'Under $1,000', '$1,000–$3,000', '$3,000–$6,000', '$6,000+'];

export const timelines = ['Not sure yet', 'Under 2 weeks', '2–4 weeks', '1–2 months', 'Flexible'];
