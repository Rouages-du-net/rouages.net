// Quiz « Par où commencer ? » (page /par-ou-commencer/) : à partir de cinq
// réponses, conseille un ou deux parcours guidés (src/data/parcours.ts) et un
// niveau de lecture (🟢 1, 🟡 2, 🔴 3). Aucun score n'est affiché, aucune réponse n'est
// envoyée ni gardée : le calcul se fait dans le navigateur. Ce fichier n'importe
// pas les données des parcours, pour rester léger côté client ; le test
// tests/unit/orientation.test.ts vérifie que chaque identifiant existe.

/** Ce qui amène la personne (première question). */
export const MOTIFS = [
  { valeur: 'internet', label: 'Comprendre comment marche internet' },
  { valeur: 'ia', label: "Comprendre ce qu'on appelle l'IA" },
  { valeur: 'securite', label: 'Me protéger en ligne, protéger mes proches' },
  { valeur: 'politique', label: 'Savoir qui décide, qui fixe les règles du numérique' },
  { valeur: 'cours', label: 'Préparer un cours ou une séance avec des élèves' },
  { valeur: 'technique', label: 'Tout comprendre de bas en haut, comme un·e technicien·ne' },
  { valeur: 'curiosite', label: 'Un peu de tout, par curiosité' },
] as const;
export type Motif = (typeof MOTIFS)[number]['valeur'];

/** Questions de culture technique : 0 jamais entendu, 1 vaguement, 2 je saurais l'expliquer. */
export const NOTIONS = [
  { nom: 'ip', question: 'Une adresse IP, ça te parle ?' },
  { nom: 'cadenas', question: 'Le petit cadenas à côté de l’adresse d’un site : sais-tu ce qu’il protège ?' },
  { nom: 'apprendre', question: 'Qu’une IA « apprenne » à partir d’exemples : vois-tu comment ?' },
] as const;
export const DEGRES = [
  { valeur: 0, label: 'Jamais entendu parler, ou pas du tout' },
  { valeur: 1, label: 'Vaguement' },
  { valeur: 2, label: 'Je saurais l’expliquer à quelqu’un' },
] as const;

/** Goût du détail (dernière question) : 0 l'essentiel, 1 les mécanismes, 2 les détails techniques. */
export const DETAILS = [
  { valeur: 0, label: 'L’essentiel, en mots simples' },
  { valeur: 1, label: 'Comment ça marche, avec un peu de vocabulaire' },
  { valeur: 2, label: 'Les détails techniques : chiffres, normes, protocoles' },
] as const;

export type Degre = 0 | 1 | 2;
export interface Reponses {
  motif?: Motif;
  ip?: Degre;
  cadenas?: Degre;
  apprendre?: Degre;
  detail?: Degre;
}

export type Niveau = 1 | 2 | 3;
export interface Orientation {
  /** Un ou deux identifiants de parcours, le premier étant le plus conseillé. */
  parcours: string[];
  /** Pourquoi chaque parcours, dans le même ordre (une phrase). */
  raisons: string[];
  niveau: Niveau;
}

/** Identifiants de parcours que l'orientation peut conseiller (tous dans src/data/parcours.ts). */
export const PARCOURS_CONSEILLABLES = [
  'internet-en-une-heure',
  'ia-sans-mystere',
  'se-proteger',
  'qui-decide',
  'snt',
  'du-transistor-a-la-page',
  'couches',
] as const;
type Id = (typeof PARCOURS_CONSEILLABLES)[number];

const RAISONS: Record<Id, string> = {
  'internet-en-une-heure': "Le tour complet d'internet, de la barre d'adresse au serveur : la meilleure porte d'entrée.",
  'ia-sans-mystere': 'Ce qu’on range sous le mot « IA », comment une machine apprend et comment écrit un assistant.',
  'se-proteger': 'Les gestes qui protègent le plus, dans l’ordre, et ce que le chiffrement cache vraiment.',
  'qui-decide': 'Qui écrit les règles du réseau, ce que font les lois et le poids des grandes entreprises.',
  snt: 'Une étape de module pour chaque point du programme de SNT, avec des animations à projeter.',
  'du-transistor-a-la-page': 'On monte les étages un à un, du transistor jusqu’à la page web.',
  couches: 'Le modèle en couches, puis chaque couche avec le module qui la raconte.',
};

/** Les degrés absents comptent comme « vaguement » : on n'oblige personne à tout remplir. */
const degre = (d: Degre | undefined): number => d ?? 1;

/** Somme des trois questions de culture technique (0 à 6). */
export const aisance = (r: Reponses) => degre(r.ip) + degre(r.cadenas) + degre(r.apprendre);

/**
 * Niveau de lecture conseillé : l'aisance compte une fois, le goût du détail
 * deux fois (c'est d'abord une affaire de goût). Total de 0 à 10.
 */
export function niveauConseille(r: Reponses): Niveau {
  const total = aisance(r) + 2 * degre(r.detail);
  if (total <= 3) return 1;
  if (total <= 7) return 2;
  return 3;
}

/** Parcours conseillés, du plus au moins adapté. */
export function parcoursConseilles(r: Reponses): Id[] {
  const a = aisance(r);
  const aLaise = a >= 4;
  switch (r.motif) {
    case 'internet':
      return aLaise ? ['couches', 'du-transistor-a-la-page'] : ['internet-en-une-heure', a >= 2 ? 'couches' : 'se-proteger'];
    case 'ia':
      return ['ia-sans-mystere', aLaise ? 'qui-decide' : 'internet-en-une-heure'];
    case 'securite':
      return ['se-proteger', aLaise ? 'qui-decide' : 'internet-en-une-heure'];
    case 'politique':
      return ['qui-decide', aLaise ? 'se-proteger' : 'internet-en-une-heure'];
    case 'cours':
      return ['snt', aLaise ? 'du-transistor-a-la-page' : 'internet-en-une-heure'];
    case 'technique':
      return ['du-transistor-a-la-page', 'couches'];
    case 'curiosite':
    default:
      return ['internet-en-une-heure', 'ia-sans-mystere'];
  }
}

export function orienter(r: Reponses): Orientation {
  const parcours = parcoursConseilles(r);
  return { parcours, raisons: parcours.map((id) => RAISONS[id]), niveau: niveauConseille(r) };
}

/** Lit les réponses d'un formulaire (FormData ou équivalent) ; ignore les valeurs inconnues. */
export function lireReponses(get: (nom: string) => string | null): Reponses {
  const r: Reponses = {};
  const motif = get('motif');
  if (MOTIFS.some((m) => m.valeur === motif)) r.motif = motif as Motif;
  for (const nom of ['ip', 'cadenas', 'apprendre', 'detail'] as const) {
    const v = get(nom);
    if (v === '0' || v === '1' || v === '2') r[nom] = Number(v) as Degre;
  }
  return r;
}
