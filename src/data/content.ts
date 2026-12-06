// All of Barbara's text and practical details, shared by every page and design.

export const EMAIL = 'vraag@praathuis.be';
export const PHONE = '0456 67 48 29';
export const PHONE_LINK = 'tel:+32456674829';
export const BOOKING_URL = 'https://praathuis.youcanbook.me';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=%22Praathuis%2C%20Leliestraat%207%2F1%2C%208310%20Assebroek%2C%20Belgium%22';

export const praatZinnen = ['lucht op', 'geeft ruimte', 'zet dingen in beweging'];

export const werkwijze = [
  { title: 'Veiligheid en vertrouwen', text: 'staan centraal. Jij bepaalt het tempo.' },
  {
    title: 'Samenwerking',
    text: 'is de basis: ik begeleid, maar jij blijft de expert van je eigen leven.',
  },
  {
    title: 'Praktisch en verdiepend',
    text: 'we werken zowel aan inzicht als aan concrete stappen die je in het dagelijks leven kunt toepassen.',
  },
  {
    title: 'Holistische blik',
    text: 'ik kijk naar de mens als geheel — gedachten, emoties, lichaam en omgeving.',
  },
];

export const praten = [
  'over wat je overkomen is',
  'over verdriet of verlies',
  'over je eenzaamheid',
  'over je relatie',
  'over geweld',
  'over ingrijpende veranderingen',
  'over ouder worden',
  'over je werk',
  'over verslaving',
  'over een diagnose',
  'over de school',
  'over jezelf',
  'over om het even wat',
];

export const coaching = [
  'psycho-educatie',
  'het verbeteren van denk- en doeprocessen',
  'plannen',
  'structureren',
  'overzicht houden',
  'emotieregulatie',
  'het begrijpen en aangaan van sociale contacten en relaties',
  'slaapproblemen',
  'piekeren',
  'vrijetijdsbesteding',
  'overprikkeling',
  'blokkades',
];

export const tarieven = [
  {
    title: 'Opstartgesprek',
    cta: 'Plan een opstartgesprek',
    price: '€ 40',
    unit: 'per uur',
    text: [
      'Het opstartgesprek is het moment waarin je de gelegenheid wordt geboden om je voor te stellen en jouw verhaal te delen.',
      'Het stelt mij in staat om een inzicht te krijgen in jouw behoeften en hoe ik je het beste kan ondersteunen.',
    ],
  },
  {
    title: 'Individueel gesprek',
    cta: 'Plan een gesprek',
    price: '€ 50',
    unit: 'per uur',
    text: [
      'In de individuele gesprekken gaan we op zoek naar wie je bent en waar je naartoe wilt.',
      'Vanuit dit gegeven gaan we jouw zorgen aanpakken. Op een manier die aansluit bij je persoonlijkheid.',
    ],
  },
  {
    title: 'Huisbezoek',
    cta: 'Plan een huisbezoek',
    price: '€ 60',
    unit: 'per uur + km-vergoeding',
    text: [
      'Voor veel mensen is de stap naar de praktijk groot. Een huisbezoek maakt die drempel een stuk lager.',
      'In je eigen omgeving lukt het soms beter om te praten. Ik kom graag bij je langs.',
    ],
  },
];

// PLACEHOLDER COPY — written as a starting point; Barbara should check and adjust it.
export const stappen = [
  {
    title: 'Je neemt contact op',
    text: 'Via e-mail, telefoon, het contactformulier of de online agenda — wat voor jou het makkelijkst voelt. Een paar zinnen is genoeg. Je hoeft nog niet alles uit te leggen.',
  },
  {
    title: 'Ik neem contact met je op',
    text: 'Ik antwoord je zo snel mogelijk en we zoeken samen een moment dat past. Liever alles per mail of bericht dan aan de telefoon? Dat is helemaal goed.',
  },
  {
    title: 'Het opstartgesprek',
    text: 'We maken rustig kennis, in de praktijk of bij jou thuis. Jij vertelt wat je wilt delen, in je eigen tempo. Stiltes mogen, net als even pauzeren, rondlopen of iets in je handen houden.',
  },
  {
    title: 'Samen kijken we verder',
    text: 'Na het gesprek beslis jij of je wilt verdergaan. Er is geen enkele verplichting. Gaan we verder, dan spreken we samen af hoe vaak we elkaar zien en waaraan we werken.',
  },
];

// PLACEHOLDER COPY
export const goedOmTeWeten = [
  {
    icon: 'kopje',
    title: 'Niets voorbereiden',
    text: 'Je hoeft niets klaar te hebben. We beginnen gewoon bij waar jij nu staat.',
  },
  {
    icon: 'duo',
    title: 'Neem gerust iemand mee',
    text: 'Voelt dat prettiger? Dan mag je iemand meenemen naar het eerste gesprek.',
  },
  {
    icon: 'vraag',
    title: 'Eerst een vraag? Prima',
    text: 'Twijfel je nog? Stel gerust eerst een vraag, zonder dat je meteen iets vastlegt.',
  },
] as const;

// PLACEHOLDER COPY — "Herken je dit?": short statements a visitor can tap.
// `antwoord` is shown when only that statement is chosen; `kort` is its line in the list
// when several are chosen. `samen` opens the answer for 2, 3, 4, 5 or all 6 choices.
// Every choice therefore gives a different answer.
export const herkenbaar = [
  {
    zin: 'Mijn hoofd staat nooit stil',
    antwoord:
      'Een hoofd dat altijd aanstaat, is vermoeiend. Samen zoeken we manieren om je gedachten te ordenen, zodat er weer wat rust komt.',
    kort: 'je gedachten ordenen, zodat er weer wat rust in je hoofd komt',
  },
  {
    zin: 'Na een drukke dag ben ik helemaal op',
    antwoord:
      'Dat is geen zwakte: veel prikkels kosten veel energie. We kijken samen waar jouw energie naartoe gaat en hoe je op jouw manier weer oplaadt.',
    kort: 'ontdekken wat je energie kost en hoe je weer oplaadt',
  },
  {
    zin: 'Ik verlies snel het overzicht',
    antwoord:
      'Overzicht houden kun je leren. Samen maken we het behapbaar, met structuur, een planning en kleine stappen die je meteen kunt gebruiken.',
    kort: 'structuur en een planning die echt bij jou past',
  },
  {
    zin: "Ik lig 's nachts te piekeren",
    antwoord:
      'Als het stil wordt, worden gedachten vaak luider. We kijken wat je bezighoudt en geven het piekeren samen een plek, zodat je beter tot rust komt.',
    kort: 'het piekeren een plek geven, zodat je beter slaapt',
  },
  {
    zin: 'Ik voel me vaak anders dan anderen',
    antwoord:
      'Anders zijn is niet fout. In de gesprekken is er ruimte om te ontdekken wie je bent, wat je nodig hebt en hoe je je tot anderen verhoudt.',
    kort: 'ontdekken wie je bent en wat jij nodig hebt',
  },
  {
    zin: 'Ik weet niet goed waar ik moet beginnen',
    antwoord:
      'Dan begin je gewoon hier. Je hoeft niets voor te bereiden. In een eerste gesprek kijken we samen wat er speelt en wat een goede eerste stap is.',
    kort: 'samen een eerste stap zetten, zonder dat je alles al moet weten',
  },
];

export const herkenbaarSamen = {
  2: 'Twee dingen die vaak samengaan. Je bent zeker niet de enige. Daar kunnen we samen aan werken:',
  3: 'Dat is best wat tegelijk, en goed dat je het benoemt. Samen kijken we naar:',
  4: 'Vier dingen die zwaar kunnen wegen. Je hoeft ze niet allemaal tegelijk op te lossen. We beginnen bij wat nu het meest telt:',
  5: 'Dat is veel om te dragen. Je hoeft het niet alleen uit te zoeken. Stap voor stap werken we aan:',
  6: 'Alles herkend? Dan is het fijn om iemand te hebben die met je meedenkt. Samen werken we aan:',
};
