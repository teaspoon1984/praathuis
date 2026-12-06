// Contact form. Once SMTP_USER and SMTP_PASS are set in Vercel (see src/pages/api/contact.ts),
// the next deploy sends messages straight to Barbara's inbox in the background. Until then, the
// form opens the visitor's own e-mail program with the message filled in.
export const FORM_ENDPOINT =
  process.env.SMTP_USER && process.env.SMTP_PASS ? '/api/contact' : '';
