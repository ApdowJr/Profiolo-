/**
 * Single source of truth for brand-level content.
 *
 * NOTE ON NAMING: the attached screenshot is branded "ApdowJr" / "Jr Graphics".
 * The brief refers to the site as "Qimeee", so Qimeee is used as the studio
 * wordmark while Apdirahman (ApdowJr) stays credited as the person behind it.
 * Change `brand` here to re-brand the whole page.
 */
export const site = {
  brand: 'qimeee',
  studio: 'Qimeee',
  owner: 'Apdirahman (ApdowJr)',
  email: 'hello@jrgraphics.design',
  github: 'https://github.com/ApdowJr',
  cv: '/Apdirahman-ApdowJr-CV.pdf',
  tagline: 'Design & development studio of Apdirahman (ApdowJr)',
};

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export const projectTypes = [
  'Website design & build',
  'Product / dashboard UI',
  'Brand & campaign visuals',
  'Something else',
];

export const timelines = ['Not sure yet', 'Under 2 weeks', '2–4 weeks', '1–2 months', 'Flexible'];
