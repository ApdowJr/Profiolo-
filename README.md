# Apdow Jr — Founder of Midesync & Full-Stack Developer

Personal portfolio for **Apdow Jr** — Tech Founder, Full-Stack Developer, and
Product UI/UX Engineer. Flagship product: [Midesync](https://midesync.com).
Profile: [github.com/ApdowJr](https://github.com/ApdowJr).

> **Canonical domain note:** metadata (`index.html`, `public/robots.txt`,
> `public/sitemap.xml`) points at `https://profiolo.vercel.app`.

## Stack

- React 19 + Vite, server-side prerendered to static HTML (`scripts/prerender.js`) and hydrated on the client
- Hand-written CSS design system in `src/index.css` (Autoprefixer only)
- Lucide icons + react-icons (GitHub/LinkedIn glyphs)
- One CSS mount reveal, disabled for reduced-motion users

## Design system

- Page background: warm cream `#FBF8F3`, raised surface `#FFFDF9`, soft tint `#F4EEE5`
- Text: near-black `#171412`, muted warm grey `#6F675E`
- Brand accent: editorial orange `#F2552C` (strong `#C93B14` for white text, hover `#B9320D`, soft `#FDE8E0`)
- Dark surfaces: charcoal `#171412` and `#211D19`; footer `#11100E`
- Floating dark pill nav, orange primary buttons, 24px cards, 32px panels
- Typography: Inter for body, Plus Jakarta Sans for display headings
- Full-bleed orange capabilities marquee, paused and wrapped for reduced motion

## Page sections

1. Navigation — floating charcoal pill: monogram + `Apdow Jr` wordmark,
   centre links (Home · Portfolio · Services · About · Contact) with
   active-section highlighting, orange `Hire me` CTA, and an accessible dark
   mobile menu
2. Hero — editorial centred introduction: stacked headline, circular portrait
   with an orange shape, short bio and project count on the left, founder note
   and experience on the right, `View portfolio` / `Hire me` CTAs and CV link
3. Selected Works — header with `See more on GitHub`, a full-width featured
   Midesync panel, then a filterable grid of five supporting projects. The
   featured panel has working Inbox / Automations / Analytics tabs, automation
   switches and an AI-draft action (an illustrative interface, not a
   screenshot). The grid filters by All · SaaS & Web · UI/UX · Tools, shows
   three cards by default, and expands to all five
4. Services — dark rounded three-card panel: SaaS & web development, product
   UI/UX design, and full-stack & AI workflows; the middle card is highlighted
   orange. Each sketch is drawn in CSS, not a screenshot
5. About — "Why work with me": circular portrait with founder tag, statement,
   quote, the verified metrics (`24+ Projects Completed`, `Midesync Founder &
   Builder`, `3+ Years Experience`), contact CTA and CV link
6. Capabilities marquee — full-bleed orange band of verified skills; decorative
   and hidden from assistive technology
7. Contact — dark card with direct email copy, GitHub/Midesync links and
   socials beside the project inquiry form (Name, Email, Project Type pills,
   Message)
8. Footer — dark multi-column footer: brand + tagline, page links + CV, direct
   contact details, socials, and back-to-top

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build + prerender
npm run lint     # oxlint
```

## Editing content

- All published copy and data (brand, email, socials, nav, projects,
  services, metrics, form options, marquee): `src/data/site.js`
- Section markup: `src/components/*.jsx`; `src/App.jsx` is composition only
- Design tokens and styles: `src/index.css`; featured panel styles live in
  `src/components/FeaturedProject.css`
- Portrait: `public/images/portrait-800.webp` (fallback `public/about-portrait.jpg`)
- CV: `public/Apdirahman-ApdowJr-CV.pdf`
- Social preview and icon: `public/og-cover.png`, `public/favicon.svg`

## Notes

- The contact form validates in the browser and opens a prefilled email
  draft to `hello@midesync.com` (the public address published on
  midesync.com). It does **not** send anything server-side; the success
  state says so. Swap in a form endpoint when one exists.
- Project cards use lightweight CSS interface sketches, not screenshots.
- The Midesync preview is an interface illustration with local demo state; it
  is not connected to product data.
- Work data is curated in `src/data/site.js` rather than fetched from
  GitHub at runtime, so there is no third-party request or layout shift.
- Testimonials, client counts, employment dates, and blog posts are
  deliberately omitted because there is no verified source content for them.
