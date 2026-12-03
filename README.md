# Praathuis

Website built with [Astro](https://astro.build), deployed on Vercel.

## Commands

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Local dev server at `localhost:4321`      |
| `npm run build`   | Build the production site to `./dist/`    |
| `npm run preview` | Preview the production build locally      |

## Where things live

- `src/pages/index.astro` – the whole one-page site (all text, prices and contact details live here)
- `src/layouts/Layout.astro` – shared page shell, page title/description, scroll-reveal script
- `src/components/` – header, footer and the Praathuis logo (inline SVG)
- `src/assets/img/` – photos (Astro optimises and resizes them automatically)
- `src/styles/global.css` – house colours (blush, terracotta, antraciet), fonts (Noto Serif + Inter), animation styles
- Video: put short clips in `public/`, host longer ones on YouTube/Vimeo and embed them

## Animations

- Add `data-reveal` to any element to make it fade/slide in when scrolled into view.
  Add `style="--delay:0.2s"` to stagger it.
- Page-to-page transitions come from `<ClientRouter />` in `Layout.astro`.
- All motion is disabled for visitors with "reduce motion" turned on.

## Deploying

Every push to `main` deploys to production on Vercel. Other branches get preview URLs.
