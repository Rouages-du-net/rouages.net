// Données du module « Comment marche un ordinateur », partagées avec son labo
// (src/pages/labos/). Chiffres sourcés : voir docs/sources/ordinateur.md.

export const ECHELLE_TRANSISTORS = [
  { nom: 'Intel 4004', annee: 1971, transistors: 2300, texte: 'Souvent présenté comme le premier microprocesseur.' },
  { nom: 'ARM1', annee: 1985, transistors: 24800, texte: 'Le premier processeur ARM, conçu chez Acorn (Sophie Wilson, Steve Furber).' },
  { nom: 'Apple M3 Max', annee: 2023, transistors: 92_000_000_000, texte: "Processeur d'ordinateur portable." },
  { nom: 'Nvidia Blackwell', annee: 2024, transistors: 208_000_000_000, texte: "Processeur graphique conçu pour l'intelligence artificielle." },
];

// Textes de l'échelle pour la page anglaise (src/pages/en/modules/ordinateur.astro),
// une entrée par puce de ECHELLE_TRANSISTORS (clé : son nom).
export const TEXTES_ECHELLE_EN: Record<string, string> = {
  'Intel 4004': 'Often described as the first microprocessor.',
  ARM1: 'The first ARM processor, designed at Acorn (Sophie Wilson, Steve Furber).',
  'Apple M3 Max': 'Laptop processor.',
  'Nvidia Blackwell': 'Graphics processor designed for artificial intelligence.',
};
