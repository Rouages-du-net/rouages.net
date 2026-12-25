// Chiffres du module « La matérialité du numérique », avec leur source, leur
// année et leur périmètre. Tout vient de docs/sources/materialite.md.
// Règle : ne jamais additionner ni comparer deux chiffres de périmètres
// différents sans le dire (voir les points d'attention du dossier).

export interface Source { titre: string; url: string }

// --- Étape 1 : le trajet d'un message (schéma, pas une carte exacte).
export const TRAJET = [
  { lieu: 'Ton téléphone', quoi: 'Le message part par le Wi-Fi ou une antenne 4G/5G.' },
  { lieu: 'Fibre terrestre', quoi: 'Des câbles enterrés le long des routes et des voies ferrées le mènent jusqu’à la côte.' },
  { lieu: 'Station d’atterrissement (Marseille)', quoi: 'Le câble sous-marin sort de la mer dans un bâtiment discret près de la plage, où il rejoint le réseau terrestre.' },
  { lieu: 'Câble sous-marin', quoi: 'Au fond de l’océan, un câble de la taille d’un tuyau d’arrosage, posé directement sur le sol, avec des fibres fines comme un cheveu.' },
  { lieu: 'Arrivée (Lagos)', quoi: 'Le câble atterrit de l’autre côté, puis le message rejoint un centre de données ou le téléphone de ton ou ta correspondant·e.' },
];

// --- Étape 2 : électricité des centres de données.
export const ELEC_MONDE = [
  { annee: '2024', twh: 415, note: 'estimation' },
  { annee: '2025', twh: 485, note: 'estimation' },
  { annee: '2030', twh: 950, note: 'scénario de référence' },
];
// Toutes les valeurs « monde » viennent de la même édition : AIE, Key Questions
// on Energy and AI (avril 2026). Pour 2035, elle ne donne qu'une fourchette
// (700 à 1 700 TWh selon les scénarios), dite en texte et non en barre.
export const ELEC_FRANCE = [
  { annee: '2024', twh: 10, note: 'estimation de modèle (centres en France)' },
  { annee: '2035', twh: 36.7, note: 'scénario « Tendanciel », sans politique de transition' },
];

// --- Étape 3 : ce que contient un téléphone (pièces et matières).
export const PIECES = [
  {
    piece: 'La batterie', matiere: 'Cobalt',
    texte: 'En 2025, environ 73 % du cobalt extrait dans le monde vient de République démocratique du Congo, devant l’Indonésie (14 %). La Chine en est le premier raffineur. Le cobalt sert surtout aux batteries, de plus en plus à celles des voitures électriques. En 2016, Amnesty International a documenté le travail d’enfants, parfois de 7 ans, dans des mines artisanales ; la part artisanale du cobalt congolais a fortement baissé depuis, selon l’USGS.',
  },
  {
    piece: 'Le vibreur et les haut-parleurs', matiere: 'Terres rares',
    texte: 'Leurs petits aimants contiennent des terres rares. En 2025, la Chine en extrait environ 69 % et a durci ses contrôles à l’exportation. Les terres rares ne sont pas rares dans la croûte terrestre : ce sont les gisements exploitables qui le sont. Moins de 1 % de la demande est couverte par le recyclage.',
  },
  {
    piece: 'Les condensateurs', matiere: 'Tantale (coltan)',
    texte: 'Le tantale, tiré du coltan, sert aux condensateurs. En 2025, la RDC en fournit environ 52 % et le Rwanda 16 %. En 2025, un rapport d’experts de l’ONU, cité par l’agence AP, accuse le Rwanda d’avoir fait passer en contrebande du coltan des zones tenues par la rébellion du M23 ; le Rwanda dément (état au 6 novembre 2026).',
  },
  {
    piece: 'La puce', matiere: 'Silicium et eau',
    texte: 'Les puces les plus fines sont surtout gravées à Taïwan, par TSMC, avec des machines qu’un seul fabricant au monde sait construire (ASML). Il faut beaucoup d’eau très pure : 129 millions de m³ en 2024 pour les usines taïwanaises de TSMC, selon l’entreprise. Pendant la sécheresse de 2021, elle a acheté de l’eau livrée par camions-citernes.',
  },
];

// --- Étape 4 : ordres de grandeur, avec leur périmètre.
export interface Estimation {
  action: string;
  valeur: string;
  wh?: number; // pour la barre (énergie par action), quand elle existe
  annee: string;
  qui: string;
  perimetre: string;
  partiePrenante: boolean;
  source: Source;
}
export const ESTIMATIONS: Estimation[] = [
  { action: 'Une recherche Google', valeur: '0,3 Wh', wh: 0.3, annee: '2009', qui: 'Google', perimetre: 'serveurs et indexation, sans ton appareil (chiffre ancien, jamais mis à jour publiquement)', partiePrenante: true, source: { titre: 'U. Hölzle, « Powering a Google search » (2009)', url: 'https://googleblog.blogspot.com/2009/01/powering-google-search.html', archive: 'https://web.archive.org/web/20261129123600/https://googleblog.blogspot.com/2009/01/powering-google-search.html' } },
  { action: 'Une question à ChatGPT', valeur: 'environ 3 Wh', wh: 3, annee: '2023', qui: 'A. de Vries (estimation extérieure)', perimetre: 'serveurs, d’après des hypothèses de 2023', partiePrenante: false, source: { titre: 'J. You (Epoch AI), « How much energy does ChatGPT use? » (2025), qui cite de Vries 2023', url: 'https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use', archive: 'https://web.archive.org/web/20261123012949/https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use' } },
  { action: 'Une question à ChatGPT', valeur: 'environ 0,3 Wh', wh: 0.3, annee: '2025', qui: 'Epoch AI (estimation extérieure)', perimetre: 'serveurs, modèle GPT-4o', partiePrenante: false, source: { titre: 'J. You (Epoch AI), « How much energy does ChatGPT use? » (2025)', url: 'https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use', archive: 'https://web.archive.org/web/20261123012949/https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use' } },
  { action: 'Une question à ChatGPT', valeur: '0,34 Wh', wh: 0.34, annee: '2025', qui: 'Sam Altman (OpenAI)', perimetre: 'non précisé, méthode non publiée', partiePrenante: true, source: { titre: 'S. Altman, « The Gentle Singularity » (2025)', url: 'https://blog.samaltman.com/the-gentle-singularity', archive: 'https://web.archive.org/web/20261122133619/https://blog.samaltman.com/the-gentle-singularity' } },
  { action: 'Une question à Gemini (texte)', valeur: '0,24 Wh, 0,26 mL d’eau', wh: 0.24, annee: '2025', qui: 'Google', perimetre: 'mesure en production, eau de refroidissement sur place, sans ton appareil', partiePrenante: true, source: { titre: 'A. Vahdat, J. Dean (Google), « How much energy does Google’s AI use? » (2025)', url: 'https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference', archive: 'https://web.archive.org/web/20261130012401/https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference' } },
  { action: 'Une réponse de Le Chat (Mistral)', valeur: '1,14 g CO₂e, 45 mL d’eau', annee: '2025', qui: 'Mistral, avec Carbone 4 et l’ADEME', perimetre: 'cycle de vie : fabrication des serveurs et eau de production de l’électricité comprises', partiePrenante: true, source: { titre: 'Mistral AI, « Our contribution to a global environmental standard for AI » (2025)', url: 'https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai', archive: 'https://web.archive.org/web/20261123012953/https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai/' } },
  { action: 'Une tâche d’« agent » d’IA', valeur: 'plusieurs dizaines de Wh', wh: 40, annee: '2026', qui: 'Agence internationale de l’énergie', perimetre: 'ordre de grandeur lu sur un graphique, sans valeur exacte', partiePrenante: false, source: { titre: 'N. Kauf (AIE), « Key questions on energy and AI » (2026)', url: 'https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf' } },
  { action: 'Une heure de vidéo en ligne', valeur: '36 g CO₂', annee: '2019', qui: 'Agence internationale de l’énergie (G. Kamiya)', perimetre: 'électricité seule, moyenne mondiale (estimation révisée en 2020)', partiePrenante: false, source: { titre: 'G. Kamiya, Carbon Brief (2020)', url: 'https://www.carbonbrief.org/factcheck-what-is-the-carbon-footprint-of-streaming-video-on-netflix/', archive: 'https://web.archive.org/web/20261125030149/https://www.carbonbrief.org/factcheck-what-is-the-carbon-footprint-of-streaming-video-on-netflix?' } },
];

// --- Étape 5 : déchets électroniques (monde, 2022).
export const DECHETS = {
  total: 62, documentes: 13.8, informel: 18, frontieres: 5.1, nonControles: 3.3, parHabitant: 7.8, prevu2030: 82,
};
// Fabrication d'un smartphone (ADEME, Base Empreinte) : 80,2 kg CO₂e dont 99 % pour la fabrication.
export const SMARTPHONE_KG = 80.2;

// ——— Version anglaise (page /en/modules/materialite/) ———
// Mêmes faits, mêmes chiffres, mêmes dates, dans le même ordre que les
// tableaux français ci-dessus : à mettre à jour en même temps qu'eux
// (tests/unit/traductions.test.ts vérifie que les longueurs et les nombres
// correspondent). Voir docs/TRADUCTION.md.

export const TRAJET_EN: typeof TRAJET = [
  { lieu: 'Your phone', quoi: 'The message leaves through Wi-Fi or a 4G/5G mast.' },
  { lieu: 'Fibre on land', quoi: 'Cables buried along roads and railway lines carry it to the coast.' },
  { lieu: 'Landing station (Marseille)', quoi: 'The submarine cable comes out of the sea into a discreet building near the beach, where it joins the network on land.' },
  { lieu: 'Submarine cable', quoi: 'On the ocean floor, a cable the size of a garden hose, laid straight on the seabed, with fibres as thin as a hair.' },
  { lieu: 'Arrival (Lagos)', quoi: 'The cable lands on the other side, then the message reaches a data centre or the phone of the person you are writing to.' },
];

export const ELEC_MONDE_EN: typeof ELEC_MONDE = [
  { annee: '2024', twh: 415, note: 'estimate' },
  { annee: '2025', twh: 485, note: 'estimate' },
  { annee: '2030', twh: 950, note: 'scenario: base case' },
];
export const ELEC_FRANCE_EN: typeof ELEC_FRANCE = [
  { annee: '2024', twh: 10, note: 'model estimate (data centres in France)' },
  { annee: '2035', twh: 36.7, note: 'scenario: “Tendanciel” (current trends), no transition policy' },
];

export const PIECES_EN: typeof PIECES = [
  {
    piece: 'The battery', matiere: 'Cobalt',
    texte: 'In 2025, about 73% of the cobalt mined in the world came from the Democratic Republic of the Congo, ahead of Indonesia (14%). China is the leading refiner. Cobalt goes mostly into batteries, more and more into those of electric cars. In 2016, Amnesty International documented child labour, sometimes by children aged 7, in artisanal mines; the artisanal share of Congolese cobalt has fallen sharply since, according to the USGS.',
  },
  {
    piece: 'The vibration motor and speakers', matiere: 'Rare earths',
    texte: 'Their small magnets contain rare earths. In 2025, China mined about 69% of them and tightened its export controls. Rare earths are not rare in the Earth’s crust: it is deposits worth mining that are. Less than 1% of demand is met by recycling.',
  },
  {
    piece: 'The capacitors', matiere: 'Tantalum (coltan)',
    texte: 'Tantalum, taken from coltan, goes into capacitors. In 2025, the DRC supplied about 52% of it and Rwanda 16%. In 2025, a report by UN experts, quoted by the AP news agency, accused Rwanda of smuggling coltan out of areas held by the M23 rebellion; Rwanda denies it (as of 6 November 2026).',
  },
  {
    piece: 'The chip', matiere: 'Silicon and water',
    texte: 'The finest chips are mostly made in Taiwan, by TSMC, with machines that only one manufacturer in the world knows how to build (ASML). It takes a lot of very pure water: 129 million m³ in 2024 for TSMC’s Taiwanese plants, according to the company. During the 2021 drought, it bought water delivered by tanker lorries.',
  },
];

// Textes anglais des estimations (action, valeur, auteur, périmètre, titre de
// la source), dans l'ordre d'ESTIMATIONS ; année, chiffre et lien restent les leurs.
const TEXTES_ESTIMATIONS_EN = [
  { action: 'A Google search', valeur: '0.3 Wh', qui: 'Google', perimetre: 'servers and indexing, not your device (an old figure, never publicly updated)', titre: 'U. Hölzle, “Powering a Google search” (2009)' },
  { action: 'A question to ChatGPT', valeur: 'about 3 Wh', qui: 'A. de Vries (outside estimate)', perimetre: 'servers, based on 2023 assumptions', titre: 'J. You (Epoch AI), “How much energy does ChatGPT use?” (2025), quoting de Vries 2023' },
  { action: 'A question to ChatGPT', valeur: 'about 0.3 Wh', qui: 'Epoch AI (outside estimate)', perimetre: 'servers, GPT-4o model', titre: 'J. You (Epoch AI), “How much energy does ChatGPT use?” (2025)' },
  { action: 'A question to ChatGPT', valeur: '0.34 Wh', qui: 'Sam Altman (OpenAI)', perimetre: 'not stated, method not published', titre: 'S. Altman, “The Gentle Singularity” (2025)' },
  { action: 'A question to Gemini (text)', valeur: '0.24 Wh, 0.26 mL of water', qui: 'Google', perimetre: 'measured in production, on-site cooling water, not your device', titre: 'A. Vahdat, J. Dean (Google), “How much energy does Google’s AI use?” (2025)' },
  { action: 'An answer from Le Chat (Mistral)', valeur: '1.14 g CO₂e, 45 mL of water', qui: 'Mistral, with Carbone 4 and ADEME', perimetre: 'life cycle: making the servers and the water used to produce the electricity included', titre: 'Mistral AI, “Our contribution to a global environmental standard for AI” (2025)' },
  { action: 'An AI “agent” task', valeur: 'several tens of Wh', qui: 'International Energy Agency', perimetre: 'order of magnitude read off a chart, no exact value', titre: 'N. Kauf (IEA), “Key questions on energy and AI” (2026)' },
  { action: 'An hour of online video', valeur: '36 g CO₂', qui: 'International Energy Agency (G. Kamiya)', perimetre: 'electricity only, world average (estimate revised in 2020)', titre: 'G. Kamiya, Carbon Brief (2020)' },
];
export const ESTIMATIONS_EN: Estimation[] = ESTIMATIONS.map((e, i) => {
  const { titre, ...textes } = TEXTES_ESTIMATIONS_EN[i];
  return { ...e, ...textes, source: { ...e.source, titre } };
});
