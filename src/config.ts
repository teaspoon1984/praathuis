// Which design the site shows by default, and whether the design picker bar is visible.
// Once Barbara has chosen: set DEFAULT_DESIGN to her choice and SHOW_DESIGN_PICKER to false.
export const DESIGNS = [
  { id: 'roze', name: 'Roze huis', note: 'Zacht roze en terracotta, klassieke letter, boogvormige foto' },
  { id: 'salie', name: 'Salie', note: 'Mint en saliegroen, organische vormen die zacht bewegen' },
  { id: 'lucht', name: 'Lucht', note: 'Lichtblauw en lavendel, luchtig en dromerig' },
  { id: 'zand', name: 'Zand', note: 'Warm crème en klei, grote foto over de hele breedte' },
  { id: 'puur', name: 'Puur', note: 'Wit en minimalistisch, met een vleugje roze' },
] as const;

export type DesignId = (typeof DESIGNS)[number]['id'];

export const DEFAULT_DESIGN: DesignId = 'roze';
export const SHOW_DESIGN_PICKER = true;
