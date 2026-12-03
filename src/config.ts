// Which design the site shows by default, and whether the design picker bar is visible.
// Once Barbara has chosen: set DEFAULT_DESIGN to her choice and SHOW_DESIGN_PICKER to false.
export const DESIGNS = [
  { id: 'roze', name: 'Roze huis', note: 'Blush en terracotta, klassieke schreefletter, boogvormige foto' },
  { id: 'salie', name: 'Salie', note: 'Rustig saliegroen, zachte organische vormen' },
  { id: 'puur', name: 'Puur', note: 'Minimalistisch, veel witruimte, strakke lijnen' },
  { id: 'warm', name: 'Warm', note: 'Zand en aubergine, grote foto over de hele breedte' },
] as const;

export type DesignId = (typeof DESIGNS)[number]['id'];

export const DEFAULT_DESIGN: DesignId = 'roze';
export const SHOW_DESIGN_PICKER = true;
