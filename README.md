# Apdow Jr — web builds, UI/UX, and visual identity

Landing page for **Apdow Jr** — a one-person design and development practice, with **Taqib Creative** as the print and identity arm. The earlier "Qimeee" working title has been retired.

This rebuild replaces the original portfolio page with a clearer, conversion-focused structure: one promise, one primary action, visible services, real work, a process, and a contact form that explains itself. The full rationale, copy deck, contrast measurements, and placeholder list are in [`docs/redesign-notes.md`](docs/redesign-notes.md).

## Stack

- React 19 + Vite
- Tailwind CSS (single, contrast-checked palette; dark used deliberately for the About and footer bands)
- No animation library: one CSS mount reveal (staggered, ≤160 ms) that is disabled for reduced-motion users
- Lucide + react-icons

## Page sections

1. Sticky nav with persistent "Start a project" CTA (compact pill on phones)
2. Hero: outcome-led headline, positioning line, trust bar, labelled sample layout
3. Tools strip (static, no marquee)
4. Services: three always-visible offer cards
5. Selected work: three builds with roles and live/code links + print gallery with accessible lightbox
6. Process: four steps and the deliverable of each
7. About: portrait, positioning, three working principles
8. Testimonials: renders only when real quotes exist in `src/data/site.js` (currently hidden)
9. Engagements: three project shapes with a clearly labelled placeholder note
10. FAQ: four pre-sales questions
11. Contact: scope chips + budget, validated form, truthful success state, alternative contact routes
12. Footer: navigation, services, contact, CV, back to top

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run lint     # oxlint
```

## Editing content

- Brand name, email, GitHub, CV path, nav links, project types, timelines, budget bands, hero stats, and testimonials: `src/data/site.js`
- Section copy: colocated in `src/components/*.jsx`
- Design tokens, type scale, buttons, cards, form styles: `src/index.css` + `tailwind.config.js`
- Images: `public/images/*-800.webp` and `*-1200.webp`, used with `srcset`

## Notes

- The contact form validates in the browser and opens a prefilled email draft. It does **not** send anything server-side; the success state says so. Swap in a form endpoint when one exists.
- Work data is curated in `src/components/Work.jsx` rather than fetched from GitHub at runtime, so there is no third-party request or layout shift.
- All placeholder content (engagement timelines, payment wording, unverified project counts and budget bands) is listed in §8 of the redesign notes.
- Framer Motion was removed in this rebuild; the old `Reveal`/magnetic/tilt components were replaced by one CSS reveal primitive.
