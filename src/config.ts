// Design options. Each has a page structure:
//   'single' = everything on one long page (menu jumps to sections)
//   'pages'  = a short home page plus separate pages per topic
// Once Barbara has chosen: set DEFAULT_DESIGN to her choice and SHOW_DESIGN_PICKER to false.
export const DESIGNS = [
  {
    id: 'portret',
    name: 'Roze huis',
    structure: 'single',
    note: 'Zachtroze, een getekend huisje bovenaan · één pagina',
  },
  {
    id: 'mos',
    name: 'Mos',
    structure: 'single',
    note: 'Salie en mos, een takje dat zacht meewiegt · één pagina',
  },
  {
    id: 'horizon',
    name: 'Horizon',
    structure: 'pages',
    note: 'Hemel en zand, een zon die langzaam opkomt · aparte pagina’s',
  },
] as const;

export type DesignId = (typeof DESIGNS)[number]['id'];

export const DEFAULT_DESIGN: DesignId = 'portret';
export const SHOW_DESIGN_PICKER = true;

// "Voor / Na": the improvements from the design critique can be switched on and off in the
// design bar, to compare. This sets what visitors see by default (and when the bar is hidden).
export const IMPROVEMENTS_DEFAULT = false;

// Contact form: paste a form-service endpoint here (e.g. Formspree or Web3Forms) to receive
// messages directly by e-mail. Left empty, the form opens the visitor's own e-mail program
// with the message filled in, addressed to vraag@praathuis.be.
export const FORM_ENDPOINT = '';
