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

- Hero: drifting colour clouds, headline lines rising in, the photo revealing in its frame, sliding waves.
- Band: the "Praten …" phrases rotate one at a time.
- Menu: a dropdown that unfolds from the Menu button; the links rise in one by one.
- "Goed om te weten": the icons draw themselves when they come into view.
- Scroll reveals: add `data-reveal` (fade up), `data-reveal="left"`, `"right"`, `"zoom"` or
  `"unveil"` to any element. Add `style="--delay:0.2s"` to stagger it.
- Parallax: add `data-parallax="0.1"` (speed; negative moves the other way) to a wrapper.

## Design

The site uses **Roze huis** (soft pink) with **Fraunces** for headings. The menu bar is replaced by
the logo without its tagline (`<Logo tagline={false} />`) and a **Menu** button.

- Next to the headline: a pink velvet armchair in a soft organic frame (`stoel.jpg`, from Unsplash,
  free to use under the Unsplash licence). Its reveal plays once and then rests.
- Menu (`src/components/Header.astro`, a native `<dialog>`): a **dropdown** that unfolds from the
  Menu button. A click on the dimmed page beside it closes it; so does Esc. Focus stays inside.
- Spacing: every section uses the same `--space` above and below (`src/styles/sections.css`);
  two sections on the same background share it instead of stacking it.
- "Herken je dit?" (`Herkenbaar.astro`): visitors tap statements they recognise and get an answer
  that matches exactly what they chose: one statement gives its own answer (`antwoord`); several
  give an opening line for that number (`herkenbaarSamen`) plus a short line per statement (`kort`),
  in the order tapped. No two choices give the same answer. Nothing is stored or sent.
  All of this is placeholder copy in `content.ts`.
- Placeholder copy: `stappen` and `goedOmTeWeten` in `content.ts`.
