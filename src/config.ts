// Design variants of "Roze huis". Each has a page structure:
//   'single' = everything on one long page (menu jumps to sections)
//   'pages'  = a short home page plus separate pages per topic
// Once Barbara has chosen: set DEFAULT_DESIGN to her choice and SHOW_DESIGN_PICKER to false.
export const DESIGNS = [
  {
    id: 'roze',
    name: 'Roze huis',
    structure: 'single',
    note: 'Het origineel · één pagina',
  },
  {
    id: 'portret',
    name: 'Roze huis · Portret',
    structure: 'single',
    note: 'Getekend huisje bovenaan, Barbara verderop · één pagina',
  },
  {
    id: 'bogen',
    name: 'Roze huis · Bogen',
    structure: 'single',
    note: 'De boogvorm als terugkerend motief · één pagina',
  },
  {
    id: 'getekend',
    name: 'Roze huis · Getekend',
    structure: 'pages',
    note: 'Een getekend huisje dat zichzelf tekent · aparte pagina’s',
  },
  {
    id: 'deur',
    name: 'Roze huis · Deur',
    structure: 'pages',
    note: 'De deur gaat open om je binnen te laten · aparte pagina’s',
  },
] as const;

export type DesignId = (typeof DESIGNS)[number]['id'];

export const DEFAULT_DESIGN: DesignId = 'roze';
export const SHOW_DESIGN_PICKER = true;

// Contact form: paste a form-service endpoint here (e.g. Formspree or Web3Forms) to receive
// messages directly by e-mail. Left empty, the form opens the visitor's own e-mail program
// with the message filled in, addressed to vraag@praathuis.be.
export const FORM_ENDPOINT = '';
