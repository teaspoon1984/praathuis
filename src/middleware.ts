import { defineMiddleware } from 'astro:middleware';

// Gives the editor (/keystatic) Praathuis's colours and font: adds public/keystatic-theme.css
// to its pages. Keystatic builds those pages itself, so this is the only way in.
// Every other page passes through untouched.
export const onRequest = defineMiddleware(async ({ url }, next) => {
  const response = await next();
  if (!url.pathname.startsWith('/keystatic')) return response;
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  const html = await response.text();
  // Keystatic's page has no <head>; right after the doctype is where browsers expect it.
  const link = '<link rel="stylesheet" href="/keystatic-theme.css">';
  const themed = /^<!doctype html>/i.test(html)
    ? html.replace(/^<!doctype html>/i, (doctype) => doctype + link)
    : link + html;
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(themed, { status: response.status, statusText: response.statusText, headers });
});
