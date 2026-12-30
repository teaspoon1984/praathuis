// All of Barbara's text, photos and practical details. They live in src/content/site/*.yaml,
// which she edits in the editor at /editor (see keystatic.config.ts). This file reads them
// once, when the site is built, and hands them to the sections.
import { createReader } from '@keystatic/core/reader';
import type { ImageMetadata } from 'astro';
import keystaticConfig from '../../keystatic.config';
import Markdoc from '@markdoc/markdoc';

const reader = createReader(process.cwd(), keystaticConfig);
const read = <T>(p: Promise<T | null>, name: string) =>
  p.then((v) => {
    if (!v) throw new Error(`Missing content: src/content/site/${name}.yaml`);
    return v;
  });
const s = reader.singletons;
const [gegevens, bovenaan, band, overMij, herkenbaarData, aanbod, eersteGesprek, tarievenData, citaat, contact, vragenData] =
  await Promise.all([
    read(s.gegevens.read(), 'gegevens'),
    read(s.bovenaan.read(), 'bovenaan'),
    read(s.band.read(), 'band'),
    read(s.overMij.read(), 'over-mij'),
    read(s.herkenbaar.read(), 'herkenbaar'),
    read(s.aanbod.read(), 'aanbod'),
    read(s.eersteGesprek.read(), 'eerste-gesprek'),
    read(s.tarieven.read(), 'tarieven'),
    read(s.citaat.read(), 'citaat'),
    read(s.contact.read(), 'contact'),
    read(s.vragen.read(), 'vragen'),
  ]);

// ---------- Helpers ----------
/** Splits text on blank lines into paragraphs. */
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

// Photos are stored as a path like "/src/assets/img/stoel.jpg"; Astro needs the imported image.
const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/img/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);
export function photo(path: string): ImageMetadata {
  const hit = images['/' + path.replace(/^\/+/, '')];
  if (!hit) throw new Error(`Photo not found: ${path} (expected under src/assets/img/)`);
  return hit.default;
}

// ---------- Practical details ----------
export const EMAIL = gegevens.email;
export const PHONE = gegevens.telefoon;
export const PHONE_LINK = `tel:+32${PHONE.replace(/\D/g, '').replace(/^0/, '')}`;
// Every "Maak een afspraak" button goes to /afspraak, where the Cal.com calendar is embedded.
export const BOOKING_URL = '/afspraak';
// Cal.com address ("user" or "user/event") for that calendar, and its own page as a fallback
export const CAL_LINK = (gegevens.calLink ?? '').replace(/^https?:\/\/(app\.)?cal\.com\//, '').replace(/^\/+|\/+$/g, '');
export const CAL_URL = `https://cal.com/${CAL_LINK}`;
export const ADDRESS = {
  straat: gegevens.straat,
  postcodeGemeente: gegevens.postcodeGemeente,
  gemeenteKort: gegevens.gemeenteKort,
};
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `"Praathuis, ${gegevens.straat}, ${gegevens.postcodeGemeente}, Belgium"`
)}`;
export const IBAN = gegevens.rekeningnummer;
export const BTW = gegevens.btw;
export const SEO = { title: gegevens.googleTitel, description: gegevens.googleOmschrijving };

// ---------- Sections, top to bottom ----------
export const hero = bovenaan;

export const praatZinnen = band.zinnen;

export const gesprekspartner = {
  ...overMij,
  foto: photo(overMij.foto),
  voorstellen: paragraphs(overMij.voorstellen),
  werkwijze: paragraphs(overMij.werkwijze),
  verwachten: paragraphs(overMij.verwachten),
};

export const herkenbaarSectie = herkenbaarData;
export const herkenbaar = herkenbaarData.zinnen;
const sm = herkenbaarData.samen;
export const herkenbaarSamen: Record<number, string> = {
  2: sm.twee,
  3: sm.drie,
  4: sm.vier,
  5: sm.vijf,
  6: sm.zes,
};

export const aanbodSectie = { ...aanbod, foto: photo(aanbod.foto) };

export const eersteGesprekSectie = eersteGesprek;

export const tarievenSectie = tarievenData;
export const tarieven = tarievenData.prijzen.map((t) => {
  // Cal.com event type, e.g. "opstartgesprek": the button then opens that type's agenda directly
  const type = (t.afspraaktype ?? '').trim().replace(/^.*\//, '').toLowerCase();
  const boeken = /^[a-z0-9-]+$/.test(type) ? `${BOOKING_URL}?type=${type}` : BOOKING_URL;
  return { ...t, tekst: paragraphs(t.tekst), boeken };
});

// Home visits: price per gemeente
const lines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean);
export const zones = {
  titel: tarievenData.zonesTitel,
  uitleg: paragraphs(tarievenData.zonesUitleg),
  verder: paragraphs(tarievenData.zonesVerder ?? ''),
  lijst: tarievenData.zones.map((z) => ({ ...z, gemeentes: lines(z.gemeentes) })),
};

export const vragen = {
  ...vragenData,
  vragen: vragenData.vragen.map((v) => ({ vraag: v.vraag, antwoord: paragraphs(v.antwoord) })),
};

export const quote = { ...citaat, foto: photo(citaat.foto) };

export const contactSectie = contact;

// ---------- Privacy statement (/privacy) ----------
const privacyData = await read(s.privacy.read({ resolveLinkedFiles: true }), 'privacy');
export const privacy = {
  bijgewerkt: new Date(privacyData.bijgewerkt).toLocaleDateString('nl-BE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  intro: privacyData.intro,
  html: Markdoc.renderers.html(Markdoc.transform(privacyData.tekst.node)),
};

// ---------- Pages per service (e.g. /adhd-coaching-brugge) ----------
// Barbara edits them in the editor under "Pagina's per aanbod" (src/content/diensten).
// These addresses already belong to other pages, so a service page can't use them.
const RESERVED = ['privacy', 'editor', 'keystatic', 'api', '404', 'index'];
const dienstenData = await reader.collections.diensten.all({ resolveLinkedFiles: true });
export const diensten = dienstenData
  .map(({ slug, entry }) => {
    if (RESERVED.includes(slug)) {
      throw new Error(`Service page "${entry.titel}" can't use the address /${slug}; choose another one.`);
    }
    return {
      slug,
      href: `/${slug}`,
      ...entry,
      html: Markdoc.renderers.html(Markdoc.transform(entry.tekst.node)),
    };
  })
  .sort((a, b) => (a.volgorde ?? 99) - (b.volgorde ?? 99) || a.titel.localeCompare(b.titel, 'nl'));
