# Qimeee — design & development studio landing page

Landing page for **Qimeee**, the design and development studio of **Apdirahman (ApdowJr)**, with **Jr Graphics** as the print and identity arm.

This rebuild replaces the original portfolio page with a clearer, conversion-focused structure: one promise, one primary action, visible services, real work, a process, and a contact form that explains itself. The full rationale, copy deck, contrast measurements, and placeholder list are in [`docs/redesign-notes.md`](docs/redesign-notes.md).

## Stack

- React 19 + Vite
- Tailwind CSS (single, contrast-checked palette; dark used deliberately for the About and footer bands)
- No animation library: one CSS mount reveal (staggered, ≤160 ms) that is disabled for reduced-motion users
- Lucide + react-icons

## Page sections

1. Sticky nav with persistent "Start a project" CTA
2. Hero: outcome-led headline, supporting sentence, labelled sample layout
3. Tools strip (static, no marquee)
4. Services: three always-visible offer cards
5. Selected work: self-initiated builds + print gallery with accessible lightbox
6. Process: four steps and the deliverable of each
7. About: portrait, working style, verified facts
8. Engagements: three project shapes with a clearly labelled placeholder note
9. FAQ: six pre-sales questions
10. Contact: validated form, truthful success state, alternative contact routes
11. Footer: navigation, services, contact, CV, back to top

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run lint     # oxlint
```

## Editing content

- Brand name, email, GitHub, CV path, nav links, project types, and timelines: `src/data/site.js`
- Section copy: colocated in `src/components/*.jsx`
- Design tokens, type scale, buttons, cards, form styles: `src/index.css` + `tailwind.config.js`
- Images: `public/images/*-800.webp` and `*-1200.webp`, used with `srcset`

## Notes

- The contact form validates in the browser and opens a prefilled email draft. It does **not** send anything server-side; the success state says so. Swap in a form endpoint when one exists.
- Work data is curated in `src/components/Work.jsx` rather than fetched from GitHub at runtime, so there is no third-party request or layout shift.
- All placeholder content (engagement timelines, payment wording, unverified project counts) is listed in §8 of the redesign notes.
- Framer Motion was removed in this rebuild; the old `Reveal`/magnetic/tilt components were replaced by one CSS reveal primitive.
