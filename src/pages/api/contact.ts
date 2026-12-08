// Contact form: sends each message to Barbara's inbox through her one.com mailbox, so the
// visitor's own e-mail program never opens and no form service stores the message.
//
// Needs two environment variables in Vercel (Settings → Environment Variables):
//   SMTP_USER  the one.com mailbox that sends, e.g. website@praathuis.be
//   SMTP_PASS  that mailbox's password
// (SMTP_HOST and SMTP_PORT are optional; they default to one.com's send.one.com:465.)
// Messages go to the e-mail address in the editor (Contactgegevens). Reply-To is the visitor,
// so pressing "reply" answers them directly.
import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
// The recipient comes from the editor's contact details. The file is bundled into the function when
// the site is built (every save in the editor rebuilds), because content files aren't available
// to the function at runtime.
import gegevens from '../../content/site/gegevens.yaml?raw';

export const prerender = false;

const EMAIL = gegevens.match(/^email:\s*['"]?([^'"\s#]+)/m)?.[1] ?? '';

const LIMITS = { short: 120, message: 5000 };
const oneLine = (v: FormDataEntryValue | null, max = LIMITS.short) =>
  String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass || !EMAIL) return json(503, { error: 'not-configured' });

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json(400, { error: 'bad-request' });
  }

  // Spam trap: people never see this field, bots fill it in. Pretend it worked.
  if (data.get('website')) return json(200, { ok: true });

  const voornaam = oneLine(data.get('voornaam'));
  const naam = oneLine(data.get('naam'));
  const email = oneLine(data.get('email'));
  const telefoon = oneLine(data.get('telefoon'));
  const voorkeur = oneLine(data.get('voorkeur')) || 'E-mail';
  const bericht = String(data.get('bericht') ?? '').trim().slice(0, LIMITS.message);

  // E-mail is needed when the answer goes by e-mail; with phone, SMS or WhatsApp it is optional,
  // but if it is filled in it must look like an address.
  const byEmail = voorkeur === 'E-mail';
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!voornaam || !naam || !bericht || (byEmail && !emailOk) || (email && !emailOk)) {
    return json(422, { error: 'invalid' });
  }
  // Phone, SMS or WhatsApp chosen: a phone number is needed to answer.
  if (!byEmail && !telefoon) return json(422, { error: 'phone-required' });

  const name = `${voornaam} ${naam}`;
  const text = [
    bericht,
    '',
    '—',
    `Naam: ${name}`,
    `E-mail: ${email || '-'}`,
    `Telefoon: ${telefoon || '-'}`,
    `Liefst antwoord via: ${voorkeur}`,
    '',
    email
      ? 'Verstuurd via het contactformulier op praathuis.be. Klik op Beantwoorden om rechtstreeks te antwoorden.'
      : 'Verstuurd via het contactformulier op praathuis.be. Geen e-mailadres opgegeven: antwoord via telefoon, sms of WhatsApp.',
  ].join('\n');

  try {
    const port = Number(process.env.SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'send.one.com',
      port,
      secure: port === 465,
      auth: { user, pass },
    });
    await transport.sendMail({
      from: { name: 'Website Praathuis', address: user },
      to: EMAIL,
      ...(email ? { replyTo: { name, address: email } } : {}),
      subject: `Bericht via praathuis.be van ${name}`,
      text,
    });
  } catch (err) {
    console.error('Contact form: sending failed', err instanceof Error ? err.message : err);
    return json(502, { error: 'send-failed' });
  }

  return json(200, { ok: true });
};
