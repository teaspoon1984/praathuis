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

All motion is slow and gentle, and can be switched off by visitors ("Animaties uitzetten" in the
footer). It is also off automatically for visitors whose device asks for reduced motion.

- Hero: drifting colour clouds, headline lines rising in, photo unveiling and floating, sliding waves.
- Band: the "Praten …" phrases rotate one at a time.
- "Adem even mee": a breathing circle (10-second in/out cycle).
- Scroll reveals: add `data-reveal` (fade up), `data-reveal="left"`, `"right"`, `"zoom"` or
  `"unveil"` to any element. Add `style="--delay:0.2s"` to stagger it.
- Parallax: add `data-parallax="0.1"` (speed; negative moves the other way) to a wrapper.

## Designs

The site has five light designs (Roze huis, Salie, Lucht, Zand, Puur) that share the same content.

- A bar at the top lets visitors switch between them. Each one also has its own link,
  e.g. `/?ontwerp=salie`, `/?ontwerp=lucht`, `/?ontwerp=zand`, `/?ontwerp=puur`.
- Colours and fonts per design: `src/styles/designs.css`. Layout differences: the
  "Design variants" block at the bottom of `src/pages/index.astro`.
- Once a design is chosen: set `DEFAULT_DESIGN` to it and `SHOW_DESIGN_PICKER` to `false`
  in `src/config.ts`.
