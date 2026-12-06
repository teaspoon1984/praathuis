// The site uses the "Roze huis" design. The design bar offers three photos for the image
// next to the headline at the top of the page, each in its own soft frame.
// Once Barbara has chosen: set DEFAULT_HERO to her choice and SHOW_DESIGN_PICKER to false.
export const DESIGNS = [
  {
    id: 'deur',
    name: 'Foto: roze voordeur',
    note: 'Een roze voordeur in een boog · welkom binnen',
  },
  {
    id: 'stoel',
    name: 'Foto: roze zetel',
    note: 'Een zachte roze zetel in een organische vorm · neem plaats',
  },
  {
    id: 'kopje',
    name: 'Foto: warm kopje',
    note: 'Handen rond een roze kopje in een cirkel · even stilstaan',
  },
] as const;

export type HeroId = (typeof DESIGNS)[number]['id'];

export const DEFAULT_HERO: HeroId = 'deur';
export const SHOW_DESIGN_PICKER = true;

// "Voor / Na": the improvements from the design critique can be switched on and off in the
// design bar, to compare. This sets what visitors see by default (and when the bar is hidden).
export const IMPROVEMENTS_DEFAULT = false;

// Contact form: paste a form-service endpoint here (e.g. Formspree or Web3Forms) to receive
// messages directly by e-mail. Left empty, the form opens the visitor's own e-mail program
// with the message filled in, addressed to vraag@praathuis.be.
export const FORM_ENDPOINT = '';
