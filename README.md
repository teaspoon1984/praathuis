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

- `src/data/content.ts` – all of Barbara's text, prices and contact details (one place for every page)
- `src/pages/` – `index.astro` plus `over-mij`, `aanbod`, `tarieven` and `contact` (used by the multi-page designs)
- `src/components/sections/` – the building blocks (hero, aanbod, tarieven, eerste gesprek, contact …)
- `src/components/ContactForm.astro` – contact form; `StickyCta.astro` – floating "Maak een afspraak" button
- `src/layouts/Layout.astro` – shared page shell, scroll-reveal and parallax script
- `src/assets/img/` – photos (Astro optimises and resizes them automatically)
- `src/styles/global.css` – house colours and fonts; `src/styles/sections.css` – section styles and the design variants

## Contact form

Set `FORM_ENDPOINT` in `src/config.ts` to a form-service URL (e.g. Formspree or Web3Forms) so messages
arrive by e-mail directly. While it is empty, the form opens the visitor's own e-mail program with
the message filled in.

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

Nine designs, all with the same content. "Single page" designs put everything on one long page;
"separate pages" designs use a short home page with a page per topic.

| Link | Variant | Structure |
| --- | --- | --- |
| `/?ontwerp=roze` | Roze huis – the original | one page |
| `/?ontwerp=portret` | Portret – the drawn house at the top, Barbara's photo further down | one page |
| `/?ontwerp=bogen` | Bogen – arch shape on cards and sections | one page |
| `/?ontwerp=getekend` | Getekend – a house that draws itself | separate pages |
| `/?ontwerp=deur` | Deur – a door opens on arrival | separate pages |
| `/?ontwerp=stil` | Stil – minimal: white, hairlines, very little motion | one page |
| `/?ontwerp=papier` | Papier – minimal: ecru paper, big type, black-and-white photos | separate pages |
| `/?ontwerp=mos` | Mos – sage green, Fraunces headings, a swaying branch | one page |
| `/?ontwerp=horizon` | Horizon – sky and sand, Cormorant headings, a rising sun | separate pages |

- Variants are listed in `src/config.ts`; their styles are at the bottom of `src/styles/sections.css`.
- Once a design is chosen: set `DEFAULT_DESIGN` to it and `SHOW_DESIGN_PICKER` to `false`.
- The "Zo verloopt een eerste gesprek" copy is a placeholder (`stappen` in `content.ts`).
