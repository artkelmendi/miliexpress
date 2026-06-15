# MILIEXPRESS

**Gazetë e pavarur · Lajme që kanë rëndësi**

A premium Albanian-language news gazette built with **Next.js 15** (App Router),
**TypeScript** and **Tailwind CSS**. Editorial newspaper design — high-contrast
Playfair Display masthead, Lora body type, and an Albanian-flag-inspired
crimson + ink palette on warm paper.

## Features

- 🏛️ **Editorial front page** — lead hero, "Kryesoret e ditës" rail, category
  sections, editorial band, "Më të lexuarat", opinion rail.
- 📰 **Article pages** — drop caps, pull quotes, bylines, share bar, related news.
- 🗂️ **Category pages** — Politikë, Ekonomi, Botë, Sport, Teknologji, Kulturë, Opinion.
- 🔎 **Client-side search**, sticky responsive header, mobile menu.
- 💰 **Ad inventory** — IAB-standard slots (leaderboard, billboard, rectangle,
  half-page, in-feed) ready to wire to AdSense / Google Ad Manager.
- ✉️ **Newsletter** signup (frontend; backend pending).
- ♿ Accessible, responsive, `prefers-reduced-motion` aware.

> Content is illustrative/demo. Names and events are fictional.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds a static
export (`output: "export"`) and publishes it to **GitHub Pages**. The Next.js
`basePath` is derived automatically from the repository name.

## Roadmap (backend)

- CMS / headless backend for articles (e.g. Sanity, Strapi, or a DB + API routes)
- Newsletter subscription endpoint
- Real photography & contact wiring
- Ad network integration
