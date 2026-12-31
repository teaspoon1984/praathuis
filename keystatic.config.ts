import { collection, config, fields, singleton } from '@keystatic/core';

// ---------------------------------------------------------------------------------------
// Barbara's editor (Keystatic). Open /editor on the site, change words or photos, press
// Save: the change goes to GitHub and Vercel republishes the site within a minute or two.
// The Keystatic Cloud project is set in keystatic.cloud.ts; the logo, colours and font of the
// editor in src/keystatic-brand.tsx and public/keystatic-theme.css.
// ---------------------------------------------------------------------------------------
import { KEYSTATIC_CLOUD_PROJECT } from './keystatic.cloud';
import { BrandMark } from './src/keystatic-brand';
export { KEYSTATIC_CLOUD_PROJECT };

// Photos live in src/assets/img; Astro resizes them for each screen automatically.
// Each section keeps its photo in its own folder: Keystatic names the file after the field
// ("foto.jpg"), so a shared folder would let one section's photo overwrite another's.
const foto = (folder: string, label: string, description?: string) =>
  fields.image({
    label,
    description,
    directory: `src/assets/img/${folder}`,
    publicPath: `/src/assets/img/${folder}/`,
    validation: { isRequired: true },
  });
const fotoOmschrijving = () =>
  fields.text({
    label: 'Omschrijving van de foto',
    description: 'Voor wie de foto niet kan zien (schermlezers) en voor Google. Eén korte zin.',
  });
const regel = (label: string, description?: string) =>
  fields.text({ label, description, validation: { length: { min: 1 } } });
const alinea = (label: string, description?: string) =>
  fields.text({ label, description, multiline: true, validation: { length: { min: 1 } } });
const alineas = (label: string) =>
  fields.text({
    label,
    description: 'Laat een lege regel tussen twee alinea’s.',
    multiline: true,
    validation: { length: { min: 1 } },
  });
const lijst = (label: string, itemLabel: string, description?: string) =>
  fields.array(regel(itemLabel), {
    label,
    description,
    itemLabel: (p) => p.value || '(leeg)',
  });
const kop = () => ({
  bovenkop: fields.text({
    label: 'Klein kopje erboven',
    description: 'Het kleine woordje in hoofdletters boven de titel.',
  }),
  titel: regel('Titel'),
});

// Longer texts with headings and links (the privacy statement, the service pages)
const langeTekst = (label: string) =>
  fields.markdoc({
    label,
    description:
      'Gebruik de knoppen bovenaan om een tussentitel of een link te maken. Een tussentitel maak je met het menu waar "Paragraph" staat: kies "Heading 2" voor een grote, "Heading 3" voor een kleinere.',
    options: {
      heading: [2, 3],
      image: false,
      table: false,
      code: false,
      codeBlock: false,
      blockquote: false,
      divider: false,
    },
  });

// Text files for each part of the page, in src/content/site
const path = (name: string) => `src/content/site/${name}`;

export default config({
  storage: KEYSTATIC_CLOUD_PROJECT ? { kind: 'cloud' } : { kind: 'local' },
  ...(KEYSTATIC_CLOUD_PROJECT ? { cloud: { project: KEYSTATIC_CLOUD_PROJECT } } : {}),
  ui: {
    brand: { name: 'Praathuis', mark: BrandMark },
    navigation: {
      'De pagina, van boven naar onder': [
        'bovenaan',
        'band',
        'overMij',
        'herkenbaar',
        'aanbod',
        'eersteGesprek',
        'tarieven',
        'vragen',
        'citaat',
        'contact',
      ],
      'Aparte pagina’s': ['diensten'],
      Algemeen: ['gegevens', 'privacy'],
    },
  },
  // One page per service, e.g. www.praathuis.be/adhd-coaching-brugge. They help people find
  // Praathuis on Google when they search for one specific thing. Each page also shows the
  // prices, a short introduction of Barbara and the contact form, which come from the
  // sections above. The cards under "Aanbod" on the start page link to these pages.
  collections: {
    diensten: collection({
      label: 'Pagina’s per aanbod',
      path: 'src/content/diensten/*',
      slugField: 'titel',
      format: { contentField: 'tekst' },
      entryLayout: 'content',
      columns: ['titel'],
      schema: {
        titel: fields.slug({
          name: {
            label: 'Titel bovenaan de pagina',
            description: 'Noem het aanbod en de plaats, bv. "ADHD-coaching in Brugge". Zo vindt Google de pagina.',
            validation: { length: { min: 1 } },
          },
          slug: {
            label: 'Webadres',
            description:
              'Het stukje na www.praathuis.be/. Verander het liefst niet meer zodra de pagina online staat: Google en links gebruiken het.',
          },
        }),
        bovenkop: fields.text({
          label: 'Klein kopje erboven',
          description: 'Het kleine woordje in hoofdletters boven de titel.',
        }),
        kaart: fields.select({
          label: 'Link vanaf de startpagina',
          description: 'Onder welke kaart bij "Aanbod" de link naar deze pagina komt.',
          options: [
            { label: 'Linkerkaart (Om te praten)', value: 'praten' },
            { label: 'Rechterkaart (ADHD- en autismecoaching)', value: 'coaching' },
          ],
          defaultValue: 'coaching',
        }),
        linkTekst: regel('Tekst van die link', 'Bv. "Meer over ADHD-coaching".'),
        volgorde: fields.integer({
          label: 'Volgorde',
          description: 'Kleinere nummers komen eerst, in de links en onderaan de pagina’s.',
          defaultValue: 1,
        }),
        googleTitel: regel(
          'Titel voor Google',
          'Wat Google als blauwe titel toont. Hou het kort, bv. "ADHD-coaching in Brugge | Praathuis".'
        ),
        googleOmschrijving: alinea(
          'Omschrijving voor Google',
          'De grijze tekst onder de titel in Google. Eén of twee zinnen.'
        ),
        intro: alinea('Inleiding', 'De eerste, wat grotere alinea onder de titel.'),
        tekst: langeTekst('De rest van de tekst'),
      },
    }),
  },

  singletons: {
    gegevens: singleton({
      label: 'Contactgegevens en Google',
      path: path('gegevens'),
      format: { data: 'yaml' },
      schema: {
        email: regel('E-mailadres'),
        telefoon: regel('Telefoonnummer', 'Zoals je het wilt tonen, bv. 0456 67 48 29.'),
        calLink: fields.text({
          label: 'Online agenda (Cal.com)',
          description:
            'Je Cal.com-adres zonder https://cal.com/ ervoor: "praathuisbrugge" toont al je soorten afspraken, "praathuisbrugge/opstartgesprek" alleen dat ene. Wordt getoond op de pagina /afspraak.',
          validation: { length: { min: 1 } },
        }),
        straat: regel('Straat en nummer'),
        postcodeGemeente: regel('Postcode en gemeente'),
        gemeenteKort: regel('Gemeente (kort, voor het menu)'),
        rekeningnummer: fields.text({ label: 'Rekeningnummer' }),
        btw: fields.text({ label: 'BTW-nummer' }),
        googleTitel: regel(
          'Titel in Google',
          'De titel die in zoekresultaten en op het tabblad van de browser staat.'
        ),
        googleOmschrijving: alinea(
          'Omschrijving in Google',
          'Het korte stukje tekst onder de titel in zoekresultaten. Ongeveer 150 tekens.'
        ),
      },
    }),

    bovenaan: singleton({
      label: 'Bovenaan (grote titel)',
      path: path('bovenaan'),
      format: { data: 'yaml' },
      schema: {
        bovenkop: fields.text({ label: 'Klein kopje erboven' }),
        regels: lijst(
          'Grote titel',
          'Regel',
          'Elke regel verschijnt apart, één na één. Drie korte regels werken het best.'
        ),
        ondertitel: alinea('Zin onder de titel'),
      },
    }),

    band: singleton({
      label: 'Band "Praten …"',
      path: path('band'),
      format: { data: 'yaml' },
      schema: {
        zinnen: lijst(
          'Wat praten doet',
          'Aanvulling',
          'Komt na het woord "Praten", één tegelijk. Bv. "lucht op".'
        ),
      },
    }),

    overMij: singleton({
      label: 'Over mij',
      path: path('over-mij'),
      format: { data: 'yaml' },
      schema: {
        ...kop(),
        foto: foto('over-mij', 'Portretfoto'),
        fotoOmschrijving: fotoOmschrijving(),
        voorstellenTitel: regel('Tussentitel 1'),
        voorstellen: alineas('Tekst onder tussentitel 1'),
        werkwijzeTitel: regel('Tussentitel 2'),
        werkwijze: alineas('Tekst onder tussentitel 2'),
        werkwijzePunten: fields.array(
          fields.object({
            vet: regel('Vetgedrukt begin'),
            tekst: regel('Rest van de zin'),
          }),
          {
            label: 'Opsomming onder tussentitel 2',
            itemLabel: (p) => p.fields.vet.value || '(leeg)',
          }
        ),
        verwachtenTitel: regel('Tussentitel 3'),
        verwachten: alineas('Tekst onder tussentitel 3'),
      },
    }),

    herkenbaar: singleton({
      label: 'Herken je dit?',
      path: path('herkenbaar'),
      format: { data: 'yaml' },
      schema: {
        ...kop(),
        intro: alinea('Uitleg onder de titel'),
        start: alinea('Antwoord zolang er niets gekozen is'),
        zinnen: fields.array(
          fields.object({
            zin: regel('Uitspraak om aan te tikken'),
            antwoord: alinea(
              'Antwoord als alleen deze gekozen is',
              'Twee of drie korte zinnen.'
            ),
            kort: regel(
              'Korte regel als er meerdere gekozen zijn',
              'Begint met een kleine letter; komt in een lijstje onder de openingszin.'
            ),
          }),
          {
            label: 'Uitspraken',
            description: 'Zes uitspraken werken het best.',
            itemLabel: (p) => p.fields.zin.value || '(leeg)',
          }
        ),
        samen: fields.object(
          {
            twee: alinea('Twee gekozen'),
            drie: alinea('Drie gekozen'),
            vier: alinea('Vier gekozen'),
            vijf: alinea('Vijf gekozen'),
            zes: alinea('Zes gekozen'),
          },
          {
            label: 'Openingszin als er meerdere gekozen zijn',
            description: 'Daaronder volgt het lijstje met de korte regels.',
          }
        ),
      },
    }),

    aanbod: singleton({
      label: 'Aanbod',
      path: path('aanbod'),
      format: { data: 'yaml' },
      schema: {
        ...kop(),
        pratenTitel: regel('Titel linkerkaart'),
        praten: lijst('Onderwerpen linkerkaart', 'Onderwerp'),
        coachingTitel: regel('Titel rechterkaart'),
        coachingIntro: fields.text({ label: 'Zin boven de onderwerpen rechts' }),
        coaching: lijst('Onderwerpen rechterkaart', 'Onderwerp'),
        foto: foto('aanbod', 'Brede foto onder de kaarten', 'Een liggende foto werkt het best.'),
        fotoOmschrijving: fotoOmschrijving(),
      },
    }),

    eersteGesprek: singleton({
      label: 'Een eerste gesprek',
      path: path('eerste-gesprek'),
      format: { data: 'yaml' },
      schema: {
        ...kop(),
        intro: alinea('Uitleg onder de titel'),
        stappen: fields.array(
          fields.object({ titel: regel('Titel'), tekst: alinea('Tekst') }),
          { label: 'Stappen', itemLabel: (p) => p.fields.titel.value || '(leeg)' }
        ),
        goedOmTeWetenTitel: regel('Titel "Goed om te weten"'),
        goedOmTeWeten: fields.array(
          fields.object({
            icoon: fields.select({
              label: 'Icoon',
              options: [
                { label: 'Kopje', value: 'kopje' },
                { label: 'Twee mensen', value: 'duo' },
                { label: 'Vraagteken', value: 'vraag' },
                { label: 'Persoon', value: 'persoon' },
                { label: 'Praatwolkje', value: 'praten' },
                { label: 'Agenda', value: 'agenda' },
                { label: 'Brief', value: 'brief' },
              ],
              defaultValue: 'kopje',
            }),
            titel: regel('Titel'),
            tekst: alinea('Tekst'),
          }),
          { label: 'Goed om te weten', itemLabel: (p) => p.fields.titel.value || '(leeg)' }
        ),
      },
    }),

    tarieven: singleton({
      label: 'Tarieven en afspraak',
      path: path('tarieven'),
      format: { data: 'yaml' },
      schema: {
        ...kop(),
        intro: alinea(
          'Uitleg onder de titel',
          'Daarna volgt altijd: "Liever eerst iets vragen? Neem gerust contact op."'
        ),
        prijzen: fields.array(
          fields.object({
            titel: regel('Soort gesprek'),
            prijs: regel('Prijs', 'Bv. € 50'),
            per: regel('Per', 'Bv. per uur'),
            tekst: alineas('Uitleg'),
            zonesKnop: fields.checkbox({
              label: 'Toon de verplaatsing per gemeente',
              description:
                'Zet aan bij het huisbezoek. Achter de prijs komt dan "+ verplaatsing volgens je gemeente"; wie erop klikt, ziet de zones hieronder.',
            }),
            afspraaktype: fields.text({
              label: 'Soort afspraak in Cal.com (niet verplicht)',
              description:
                'Het laatste stuk van de Cal.com-link van dit soort gesprek, bv. "opstartgesprek" uit cal.com/praathuisbrugge/opstartgesprek. De knop "Maak een afspraak" opent dan meteen de agenda voor dit gesprek. Leeg: de knop toont alle soorten gesprekken.',
            }),
          }),
          { label: 'Prijzen', itemLabel: (p) => `${p.fields.titel.value} · ${p.fields.prijs.value}` }
        ),
        // Home visits cost more the further away, so the price goes by gemeente (zones).
        zonesTitel: regel('Titel van de zones', 'Bv. "Verplaatsing per gemeente"'),
        zonesUitleg: alinea('Uitleg boven de zones'),
        zones: fields.array(
          fields.object({
            naam: regel('Naam', 'Bv. "Zone 1 · tot 15 km"'),
            prijs: regel('Verplaatsingskost', 'Bv. "+ € 20" of "geen"'),
            gemeentes: fields.text({
              label: 'Gemeentes',
              description: 'Eén gemeente per regel.',
              multiline: true,
              validation: { length: { min: 1 } },
            }),
          }),
          { label: 'Zones', itemLabel: (p) => `${p.fields.naam.value} · ${p.fields.prijs.value}` }
        ),
        zonesVerder: fields.text({
          label: 'Zin onder de zones (niet verplicht)',
          description: 'Bv. voor wie verder woont. Elke regel komt ook op de website op een nieuwe regel.',
          multiline: true,
        }),
      },
    }),

    vragen: singleton({
      label: 'Veelgestelde vragen',
      path: path('vragen'),
      format: { data: 'yaml' },
      schema: {
        ...kop(),
        vragen: fields.array(
          fields.object({ vraag: regel('Vraag'), antwoord: alineas('Antwoord') }),
          { label: 'Vragen', itemLabel: (p) => p.fields.vraag.value || '(leeg)' }
        ),
      },
    }),

    citaat: singleton({
      label: 'Drie woorden op de strandfoto',
      path: path('citaat'),
      format: { data: 'yaml' },
      schema: {
        woorden: lijst('Woorden', 'Woord', 'Ze verschijnen één na één. Drie werkt het best.'),
        foto: foto('citaat', 'Achtergrondfoto', 'Een rustige, liggende foto; de woorden staan erop.'),
      },
    }),

    contact: singleton({
      label: 'Contact',
      path: path('contact'),
      format: { data: 'yaml' },
      schema: {
        ...kop(),
        intro: alinea('Uitleg onder de titel'),
      },
    }),

    // The page www.praathuis.be/privacy. Name, address, e-mail and phone are added
    // automatically from Contactgegevens, under the introduction.
    privacy: singleton({
      label: 'Privacyverklaring',
      path: path('privacy'),
      format: { contentField: 'tekst' },
      schema: {
        bijgewerkt: fields.date({
          label: 'Laatst bijgewerkt op',
          description: 'Zet hier de datum waarop je de tekst voor het laatst veranderde.',
          validation: { isRequired: true },
        }),
        intro: alinea(
          'Inleiding',
          'Bovenaan de pagina. Daaronder volgen vanzelf je naam, adres, e-mail en telefoon (uit Contactgegevens).'
        ),
        tekst: langeTekst('De rest van de tekst'),
      },
    }),
  },
});
