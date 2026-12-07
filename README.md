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

- `src/content/site/*.yaml` – all of Barbara's text, prices and contact details, one file per section
  (edited in the editor, see below); `src/data/content.ts` reads them for the sections
- `keystatic.config.ts` – the editor: which fields Barbara sees, with their Dutch labels;
  `src/keystatic-brand.tsx` (logo) and `public/keystatic-theme.css` (colours, font) – its look,
  matching the site; `src/middleware.ts` adds that stylesheet to the editor pages
- `src/pages/index.astro` – the site is one page; the menu jumps to its sections
- `src/components/sections/` – the building blocks (hero, aanbod, tarieven, eerste gesprek, contact …)
- `src/components/ContactForm.astro` – contact form; `StickyCta.astro` – floating "Maak een afspraak" button
- `src/layouts/Layout.astro` – shared page shell, scroll-reveal and parallax script
- `src/assets/img/<section>/foto.jpg` – photos, one folder per section (Astro resizes them automatically)
- `public/og-image.png` – the preview image shown when the link is shared (1200×630, black logo on white)
- `src/styles/global.css` – house colours and fonts; `src/styles/sections.css` – section styles

## Editor (Keystatic)

Barbara edits text and photos at **/editor** (forwards to /keystatic) ([Keystatic](https://keystatic.com)). Saving
commits the change to GitHub, and Vercel republishes the site. Her guide, in Dutch:
`HANDLEIDING.md`.

- Locally: `npm run dev`, then open `localhost:4321/keystatic`; saving writes straight to the files.
- Live site: [Keystatic Cloud](https://keystatic.cloud) project `praathuis/praathuis`
  (`KEYSTATIC_CLOUD_PROJECT` in `keystatic.cloud.ts`). Up to 3 people on the free plan; invite
  them in the team on keystatic.cloud. They log in with e-mail and password, no GitHub account
  needed. Emptying `KEYSTATIC_CLOUD_PROJECT` takes the editor off the live site again.
- Each section's photo has its own folder because Keystatic names the file after the field
  (`foto.jpg`); a shared folder would let photos overwrite each other.
- The privacy page (`/privacy`) is the "Privacyverklaring" singleton, stored as
  `src/content/site/privacy.mdoc` (Markdoc). Contact details on that page come from Contactgegevens.
- To add a field: add it to the section in `keystatic.config.ts` and to its YAML file, then use
  it in the component through `src/data/content.ts`.

## Contact form

Messages are sent in the background by `src/pages/api/contact.ts`, through a one.com mailbox, to the
e-mail address set in the editor. No form service sees or stores them. The function runs in
Frankfurt (`vercel.json`).

To switch it on, add two environment variables in Vercel (Project → Settings → Environment
Variables), then redeploy:

- `SMTP_USER`: the one.com mailbox that sends, e.g. `website@praathuis.be`
- `SMTP_PASS`: that mailbox's password

Until both are set, the form opens the visitor's own e-mail program with the message filled in.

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
  All of this is placeholder copy (`herkenbaar.yaml`).
- Placeholder copy: the steps and "Goed om te weten" (`eerste-gesprek.yaml`).
