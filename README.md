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

- `src/pages/` – each file is a page (`about.astro` → `/about`)
- `src/layouts/Layout.astro` – shared page shell, page transitions, scroll-reveal script
- `src/components/` – header and footer
- `src/styles/global.css` – colours, fonts, shared animation styles
- `public/video/` – video files (keep these small; host long videos on YouTube/Vimeo/Mux)

## Animations

- Add `data-reveal` to any element to make it fade/slide in when scrolled into view.
  Add `style="--delay:0.2s"` to stagger it.
- Page-to-page transitions come from `<ClientRouter />` in `Layout.astro`.
- All motion is disabled for visitors with "reduce motion" turned on.

## Deploying

Every push to `main` deploys to production on Vercel. Other branches get preview URLs.
