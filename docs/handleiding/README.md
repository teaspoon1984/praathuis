# Handleiding website Praathuis

Source of `Handleiding website Praathuis.pdf` in the repo root (7 A4 pages, Dutch; pages 4–5 are the agenda pages from `agenda.html`, which also renders on its own as `Handleiding agenda en website Praathuis.pdf`: `node docs/handleiding/pdf.cjs "Handleiding agenda en website Praathuis.pdf" agenda.html`).

- `manual.html`: the whole manual. The logo and house drawing are inline SVG, copied from `src/components/Logo.astro` and `src/components/HeroArt.astro`. Fonts come from `node_modules/@fontsource-variable` (run `npm install` first).
- `pdf.cjs`: renders it with Playwright (not a project dependency; it must be installed where you run it).

```bash
node docs/handleiding/pdf.cjs
```

The script prints the free space above each page's footer. Keep every number at 0 or above. Page 3 has almost no room left, so shorten text there before adding any. Paragraphs use `text-wrap: pretty` so none ends on a lone word.

Update the manual whenever the editor menu, the Cal.com set-up or the contact form changes, and update page 5 when Barbara finishes her to-dos.
