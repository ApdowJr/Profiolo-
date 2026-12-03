# Apdirahman (ApdowJr) — Portfolio

Personal portfolio for **Apdirahman (ApdowJr)** — Full-Stack Developer & Visual Designer, founder of **Jr Graphics**.

## Stack

- React 19 + Vite
- Tailwind CSS (class-based light/dark theme)
- Framer Motion (scroll reveals, magnetic buttons, tilt cards, marquee, lightbox)
- Lucide + react-icons (Font Awesome / Simple Icons)

## Sections

- Floating pill navigation with theme toggle
- Hero with rotating "HIRE ME" stamp, floating skill pills and social proof
- Infinite marquee ticker
- Interactive services accordion
- Projects: live GitHub repos (github.com/ApdowJr) + Jr Graphics design gallery with lightbox
- Dark about section with animated stats and downloadable CV
- Contact form + footer

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run lint     # oxlint
```

GitHub repositories are fetched client-side from the public API with curated fallback data if the request fails.