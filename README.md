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
- `src/pages/index.astro` – the site is one page; the menu jumps to its sections
- `src/components/sections/` – the building blocks (hero, aanbod, tarieven, eerste gesprek, contact …)
- `src/components/ContactForm.astro` – contact form; `StickyCta.astro` – floating "Maak een afspraak" button
- `src/layouts/Layout.astro` – shared page shell, scroll-reveal and parallax script
- `src/assets/img/` – photos (Astro optimises and resizes them automatically)
- `src/styles/global.css` – house colours and fonts; `src/styles/sections.css` – section styles

## Contact form

Set `FORM_ENDPOINT` in `src/config.ts` to a form-service URL (e.g. Formspree or Web3Forms) so messages
arrive by e-mail directly. While it is empty, the form opens the visitor's own e-mail program with
the message filled in.

## Animations

All motion is slow and gentle, and can be switched off by visitors ("Animaties uitzetten" in the
footer). It is also off automatically for visitors whose device asks for reduced motion.

- Hero: drifting colour clouds, headline lines rising in, the hero image (see below), sliding waves.
- Band: the "Praten …" phrases rotate one at a time.
- Menu: opens as a calm full-screen page; the links rise in one by one.
- "Goed om te weten": the icons draw themselves when they come into view.
- Scroll reveals: add `data-reveal` (fade up), `data-reveal="left"`, `"right"`, `"zoom"` or
  `"unveil"` to any element. Add `style="--delay:0.2s"` to stagger it.
- Parallax: add `data-parallax="0.1"` (speed; negative moves the other way) to a wrapper.

## Design

The site uses **Roze huis** (soft pink) with **Fraunces** for headings. The menu bar is replaced by
the logo without its tagline (`<Logo tagline={false} />`) and a **Menu** button that opens a
full-screen menu (`src/components/Header.astro`, a native `<dialog>`: Esc closes it, focus stays inside).

The design bar offers three options for the image next to the headline:

| Link | Image |
| --- | --- |
| `/?ontwerp=deur` | Photo: a pink front door in an arch (`src/assets/img/deur.jpg`, Unsplash licence) |
| `/?ontwerp=ontwarren` | Animation: a tangled line that unwinds into one calm line |
| `/?ontwerp=samen` | Animation: two soft circles drift together and overlap |

- Options are listed in `src/config.ts`; once Barbara has chosen, set `DEFAULT_HERO` to it and
  `SHOW_DESIGN_PICKER` to `false`. Each animation plays once and then rests.
- "Herken je dit?" (`Herkenbaar.astro`): visitors tap statements they recognise and get a short,
  reassuring answer with a link to book or ask a question. Nothing is stored or sent.
  The statements (`herkenbaar` in `content.ts`) are placeholder copy.
- Placeholder copy: `stappen` and `goedOmTeWeten` in `content.ts`.

## Voor / Na (design critique improvements)

The design bar has a **Voor / Na** switch to compare the site with and without the improvements
from the design critique. Links: add `&verbeterd=1` (Na) or `&verbeterd=0` (Voor), e.g.
`/?ontwerp=deur&verbeterd=1`. The default is set by `IMPROVEMENTS_DEFAULT` in `src/config.ts`.

"Na" changes:
- Form fields with clearly visible borders (at least 3:1 contrast) and a clear focus ring
- Phones: smaller headline, so "Maak een afspraak" is on the first screen
- Floating booking button appears whenever the hero's own button is off screen
- Background animations (clouds, waves) come to rest after one or two rounds
- Labels: "Over mij" and "Tarieven & afspraak"; price buttons say what they book
- Contact details (phone, email, address, booking) in the footer

Code: `.t-on` / `.t-off` elements and the `data-tweaks="on"` rules at the bottom of
`src/styles/sections.css`. To keep "Na" for good: set `IMPROVEMENTS_DEFAULT = true`
(or remove the `.t-off` parts and the "Voor" rules).

