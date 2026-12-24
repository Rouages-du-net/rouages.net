// Avancement de la relecture humaine : comptage des cases d'une grille
// (docs/relecture/<slug>.md), temps de relecture estimé et ordre de priorité.
// Utilisé par la page /relecture/, par scripts/relecture/etat.mjs (qui tient à
// jour le tableau « Par où commencer » de docs/relecture/README.md) et par
// tests/unit/relecture-etat.test.ts. Sans import : Node le charge tel quel.

/** Vitesse de lecture attentive retenue pour l'estimation. */
export const MOTS_PAR_MINUTE = 200;
/** Temps pour jouer une animation une fois en entier (et lire sa version texte). */
export const MINUTES_PAR_ANIMATION = 2;

export interface Cases {
  cochees: number;
  total: number;
  /** Cases dont la dernière annotation (« → … ») est encore « À trancher ». */
  aTrancher: number;
}

const CASE = /^\s*[-*] \[( |x|X)\]/;

/** Compte les cases d'une grille Markdown : « - [ ] » à cocher, « - [x] » cochée. */
export function compterCases(md: string): Cases {
  let cochees = 0;
  let total = 0;
  let aTrancher = 0;
  for (const ligne of md.split('\n')) {
    const m = CASE.exec(ligne);
    if (!m) continue;
    total++;
    if (m[1] !== ' ') cochees++;
    const annotations = ligne.split('→');
    if (annotations.length > 1 && /^\s*à trancher/i.test(annotations[annotations.length - 1])) aTrancher++;
  }
  return { cochees, total, aTrancher };
}

export type Statut = 'a-relire' | 'en-cours' | 'valide';

export const LIBELLES_STATUT: Record<Statut, string> = {
  'a-relire': 'à relire',
  'en-cours': 'en cours',
  valide: 'validé',
};

/** Validé seulement s'il figure dans MODULES_RELUS ; en cours dès qu'une case est cochée. */
export function statut(cases: Cases, relu: boolean): Statut {
  if (relu) return 'valide';
  return cases.cochees > 0 ? 'en-cours' : 'a-relire';
}

/** Minutes de relecture : le texte de tous les niveaux à 200 mots/min, plus chaque animation jouée. */
export function minutesRelecture(mots: number, animations: number): number {
  return Math.ceil(mots / MOTS_PAR_MINUTE + animations * MINUTES_PAR_ANIMATION);
}

/** 45 → « 45 min », 65 → « 1 h 05 », 120 → « 2 h ». */
export function duree(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')}`;
}

/** Ce que l'ordre de relecture sait d'un module. */
export interface ModuleARelire {
  slug: string;
  minutes: number;
  /** Points du programme de SNT que le module traite (fiche du Coin des profs). */
  snt: number;
  /** Points de tous les programmes (SNT, NSI, BTS SIO). */
  programmes: number;
}

/** Module phare, à valider pour le lancement public. */
export const MODULE_PHARE = 'entree-a-la-page';
/** Modules où mènent directement les portes d'entrée de l'accueil (hors module phare). */
export const PORTES_ACCUEIL = ['ia'];

export interface Rang {
  numero: number;
  titre: string;
  raison: string;
}

export const RANGS: Rang[] = [
  { numero: 1, titre: 'Lancement', raison: 'Le module phare : la porte « Je découvre » de l’accueil y mène, et le lancement public l’attend.' },
  { numero: 2, titre: 'Accueil', raison: 'La porte « L’IA m’intrigue » de l’accueil mène à la page L’IA, qui commence par ce module.' },
  { numero: 3, titre: 'SNT', raison: 'Le Coin des profs le relie au programme de SNT (seconde), le public scolaire le plus large ; les modules qui traitent le plus de points passent d’abord.' },
  { numero: 4, titre: 'NSI, BTS SIO', raison: 'Le Coin des profs le relie au programme de NSI ou du BTS SIO.' },
  { numero: 5, titre: 'Le reste', raison: 'Aucun programme scolaire : du plus court au plus long, pour valider vite le plus de modules.' },
];

export function rang(m: ModuleARelire): Rang {
  if (m.slug === MODULE_PHARE) return RANGS[0];
  if (PORTES_ACCUEIL.includes(m.slug)) return RANGS[1];
  if (m.snt > 0) return RANGS[2];
  if (m.programmes > 0) return RANGS[3];
  return RANGS[4];
}

/**
 * Ordre de relecture : par rang, puis, dans un même rang, le plus de points de
 * programme (SNT pour le rang 3) d'abord, puis le plus court.
 */
export function ordreRelecture<T extends ModuleARelire>(modules: T[]): T[] {
  const poids = (m: T) => (rang(m).numero === 3 ? m.snt : rang(m).numero === 4 ? m.programmes : 0);
  return [...modules].sort(
    (a, b) =>
      rang(a).numero - rang(b).numero ||
      poids(b) - poids(a) ||
      a.minutes - b.minutes ||
      a.slug.localeCompare(b.slug),
  );
}

/** Mesures d'un module sur le site construit (src/data/relecture-etat.json). */
export interface EtatModule {
  titre: string;
  mots: number;
  animations: number;
  sources: number;
}

export interface LigneRelecture extends ModuleARelire, EtatModule {
  /** null : le module n'a pas encore de grille. */
  cases: Cases | null;
}

/**
 * Une ligne par module, dans l'ordre de relecture : mesures, temps estimé,
 * points de programme (fiches du Coin des profs) et cases de sa grille.
 */
export function lignesRelecture(
  etat: Record<string, EtatModule>,
  grilles: Record<string, string | null | undefined>,
  fiches: { slug: string; programme: { prog: string }[] }[],
): LigneRelecture[] {
  const lignes = Object.entries(etat).map(([slug, m]) => {
    const programme = fiches.find((f) => f.slug === slug)?.programme ?? [];
    const grille = grilles[slug];
    return {
      slug,
      ...m,
      minutes: minutesRelecture(m.mots, m.animations),
      snt: programme.filter((c) => c.prog === 'snt').length,
      programmes: programme.length,
      cases: grille ? compterCases(grille) : null,
    };
  });
  return ordreRelecture(lignes);
}
