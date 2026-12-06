// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import { KEYSTATIC_CLOUD_PROJECT } from './keystatic.config';

// The editor (/keystatic) is part of the live site once a Keystatic Cloud project is set in
// keystatic.config.ts. Before that, it only runs locally with `npm run dev`.
const isDev = process.argv.includes('dev');
const withEditor = isDev || Boolean(KEYSTATIC_CLOUD_PROJECT);

export default defineConfig({
  // The live address; link previews (og:image) need full URLs.
  site: 'https://www.praathuis.be',
  integrations: [react(), ...(withEditor ? [keystatic()] : [])],
  // Easy-to-remember address for the editor. Keystatic itself has to live at /keystatic.
  redirects: withEditor ? { '/editor': '/keystatic' } : {},
  adapter: vercel(),
});
