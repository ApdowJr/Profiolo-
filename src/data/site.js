/**
 * Single source of truth for site content.
 *
 * Identity and project facts are taken from the owner's public GitHub
 * profile (https://github.com/ApdowJr) and flagship product
 * (https://midesync.com). Nothing here invents clients, employers,
 * metrics, titles, or social handles.
 */
export const site = {
  name: 'Apdow Jr',
  title: 'Founder of Midesync & Full-Stack Developer',
  tagline: 'Founder of Midesync · Building modern web & mobile software',
  // Public contact address published on midesync.com.
  email: 'hello@midesync.com',
  github: 'https://github.com/ApdowJr',
  linkedin: 'https://www.linkedin.com/in/apdirahmn-ali',
  midesync: 'https://midesync.com',
  cv: '/Apdirahman-ApdowJr-CV.pdf',
  url: 'https://profiolo.vercel.app',
};

/** Ordered to match the actual page flow: work → services → about. */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const heroBio =
  'I build scalable SaaS platforms, responsive web applications, and intuitive digital products—taking ideas from clean UI/UX architecture to fast, production-ready code.';

/**
 * Selected works. `filter` keys map to the filter tabs in Work.jsx:
 * saas = "SaaS & Web", uiux = "UI/UX", tools = "Tools".
 * Repository links point at the verified public repos under
 * github.com/ApdowJr.
 */
export const projects = [
  {
    name: 'Midesync',
    category: 'SaaS & Web · Flagship Product',
    filter: 'saas',
    featured: true,
    role: 'Founder & Lead Developer',
    description:
      'An intelligent omnichannel customer messaging platform uniting WhatsApp, Instagram, Messenger, and Telegram into one shared inbox with AI-assisted replies, automated workflows, and real-time analytics.',
    link: 'https://midesync.com',
    linkLabel: 'Visit midesync.com',
    visual: 'midesync',
    headlineLead: 'One calm inbox',
    headlineRest: 'for every conversation.',
    summary:
      'Midesync brings WhatsApp, Instagram, Messenger, and Telegram into a single shared inbox — with AI-assisted replies, automated workflows, and real-time analytics for teams that talk to customers all day.',
    features: [
      {
        icon: 'inbox',
        title: 'One shared inbox',
        detail: 'WhatsApp, Instagram, Messenger, and Telegram side by side.',
      },
      {
        icon: 'ai',
        title: 'AI-assisted replies',
        detail: 'Draft responses and automate the repetitive conversations.',
      },
      {
        icon: 'chart',
        title: 'Real-time analytics',
        detail: 'See conversation volume and channel activity as it happens.',
      },
    ],
    stack: ['React', 'TypeScript', 'Next.js'],
  },
  {
    name: 'Mukee',
    category: 'Web Experience & UI/UX',
    filter: 'uiux',
    description:
      'Interactive language-learning web platform engineered with smooth navigation, responsive performance, and clean interface architecture.',
    link: 'https://github.com/ApdowJr/Muke-E',
    linkLabel: 'View Mukee on GitHub',
    visual: 'mukee',
  },
  {
    name: 'Flowtop',
    category: 'Web Application',
    filter: 'saas',
    description:
      'Modern workflow and productivity web application built with React, TypeScript, and responsive frontend architecture.',
    link: 'https://github.com/ApdowJr/Flowtop',
    linkLabel: 'View Flowtop on GitHub',
    visual: 'flowtop',
  },
  {
    name: 'Xasuus',
    category: 'Web & Productivity App',
    filter: 'tools',
    description:
      'Fast, clean personal knowledge and note-organizing application designed for effortless daily capture.',
    link: 'https://github.com/ApdowJr/Xasuus',
    linkLabel: 'View Xasuus on GitHub',
    visual: 'xasuus',
  },
  {
    name: 'Babelish',
    category: 'Web & Language Tool',
    filter: 'uiux',
    description: 'Multilingual web utility and interactive language experience.',
    link: 'https://github.com/ApdowJr/Babelish-',
    linkLabel: 'View Babelish on GitHub',
    visual: 'babelish',
  },
  {
    name: 'tflash-pro',
    category: 'EdTech Web App',
    filter: 'tools',
    description: 'Interactive flashcard and spaced-repetition study application.',
    link: 'https://github.com/ApdowJr/tflash-pro',
    linkLabel: 'View tflash-pro on GitHub',
    visual: 'tflash',
  },
];

export const projectFilters = [
  { key: 'all', label: 'All' },
  { key: 'saas', label: 'SaaS & Web' },
  { key: 'uiux', label: 'UI/UX' },
  { key: 'tools', label: 'Tools' },
];

/** Three service cards for the dark "What I do" panel. */
export const services = [
  {
    icon: 'code',
    title: 'SaaS & web development',
    description:
      'Production-grade platforms, dashboards, and responsive web apps — engineered with React, Next.js, and TypeScript for speed, clarity, and scale.',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    icon: 'layout',
    title: 'Product UI/UX design',
    description:
      'Interface systems, user flows, and interactive prototypes that turn complex product ideas into screens people understand at a glance.',
    tags: ['UI systems', 'User flows', 'Prototypes'],
  },
  {
    icon: 'workflow',
    title: 'Full-stack & AI workflows',
    description:
      'APIs, integrations, automated messaging, and AI-assisted workflows — wired from data model to deployment so the product works end to end.',
    tags: ['APIs', 'AI workflows', 'Vercel'],
  },
];

/** A short founder statement used in the About panel. */
export const aboutCopy =
  'I’m the founder of Midesync and a full-stack developer. I take products from the first sketch to production — designing the interface, building the front end, wiring the APIs, and shipping the result.';

export const founderQuote =
  'Great software isn’t just about how it looks — it’s about speed, clarity, and solving real user problems from first sketch to live production.';

/** Skills used by the decorative capabilities marquee. */
export const capabilities = [
  'SaaS platforms',
  'Product design',
  'React & Next.js',
  'Design systems',
  'AI workflows',
  'Web & mobile apps',
  'Dashboards',
  'Public builds',
];

/** Core expertise — retained for the content inventory and older references. */
export const expertise = [
  {
    icon: 'code',
    tone: 'indigo',
    title: 'SaaS & Web Development',
    description:
      'Production-grade web apps and SaaS platforms built with React, Next.js, TypeScript, and Tailwind CSS.',
  },
  {
    icon: 'layout',
    tone: 'blue',
    title: 'Product UI/UX Design',
    description:
      'User-centered dashboards, clean interface systems, user flows, and interactive prototypes.',
  },
  {
    icon: 'mobile',
    tone: 'emerald',
    title: 'Mobile App Development',
    description:
      'Cross-platform Flutter/Dart and native Android Kotlin mobile applications.',
  },
  {
    icon: 'workflow',
    tone: 'purple',
    title: 'Full-Stack & AI Workflows',
    description:
      'Scalable APIs, automated messaging/AI integrations, Git/GitHub workflows, and Vercel deployment.',
  },
];

export const metrics = [
  { icon: 'folder', value: '24+', label: 'Projects Completed' },
  { icon: 'rocket', value: 'Midesync', label: 'Founder & Builder' },
  { icon: 'briefcase', value: '3+', label: 'Years Experience' },
];

export const projectTypes = [
  'SaaS / Web App',
  'Product UI/UX',
  'Mobile App',
  'Full-Stack Build',
];
