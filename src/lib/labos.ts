// Labos : chaque animation des modules, seule sur sa page (/labos/<id>/), pour
// la classe ou le vidéoprojecteur. Les données (src/data/labos.ts) et les
// routes (src/pages/labos/<module>-[cle].astro) sont générées depuis les
// modules par scripts/labos/generer.mjs.
import { LABOS, TITRES_MODULES } from '../data/labos';
import { FICHES_PROFS } from '../data/profs';

export interface Labo {
  /** Identifiant, dans l'adresse : <module>-<cle>. */
  id: string;
  /** Slug du module (src/pages/modules/<module>.astro). */
  module: string;
  /** Partie de l'identifiant propre au module : l'ancre de l'étape, sauf pour une animation placée dans un encart. */
  cle: string;
  /** Ancre de l'étape où l'animation apparaît. */
  ancre: string;
  numero: number;
  /** Titre de l'étape (ou de l'animation, pour une animation placée dans un encart). */
  titre: string;
  /** Consigne en HTML : le slot « observer » de l'étape, recopié tel quel. */
  consigne: string;
  /** Composants affichés (src/components/animations/…). */
  composants: string[];
  /** Animation placée dans un encart de l'étape, hors du slot « animation ». */
  horsSlot?: boolean;
}

export { LABOS };

export const titreModule = (slug: string) => TITRES_MODULES[slug] ?? slug;
export const lienModule = (l: Labo) => `/modules/${l.module}/#${l.ancre}`;
export const lienLabo = (l: Labo) => `/labos/${l.id}/`;
export const labosDuModule = (slug: string) => LABOS.filter((l) => l.module === slug);

/** Chemins statiques d'une route de module (src/pages/labos/<module>-[cle].astro). */
export function cheminsLabos(slug: string) {
  return labosDuModule(slug).map((labo) => ({ params: { cle: labo.cle }, props: { labo } }));
}

/** Modules qui ont des labos, dans l'ordre du Coin des profs, puis les autres. */
export function modulesAvecLabos(): string[] {
  const ordre = FICHES_PROFS.map((f) => f.slug);
  const slugs = [...new Set(LABOS.map((l) => l.module))];
  const rang = (s: string) => (ordre.includes(s) ? ordre.indexOf(s) : ordre.length);
  return slugs.sort((a, b) => rang(a) - rang(b) || a.localeCompare(b));
}

const texte = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** Découpe un texte en phrases (une fin de phrase entre parenthèses ne compte pas). */
export function phrases(t: string): string[] {
  const liste: string[] = [];
  let debut = 0;
  let profondeur = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (c === '(') profondeur++;
    else if (c === ')') profondeur = Math.max(0, profondeur - 1);
    else if (profondeur === 0 && /[.!?…]/.test(c) && (i === t.length - 1 || /\s/.test(t[i + 1]))) {
      liste.push(t.slice(debut, i + 1).trim());
      debut = i + 1;
    }
  }
  if (t.slice(debut).trim()) liste.push(t.slice(debut).trim());
  return liste;
}

/**
 * Consigne en une ligne, pour l'index : la première phrase de la consigne
 * (les deux premières si la première est trop courte pour dire quoi faire).
 */
export function consigneCourte(l: Labo): string {
  const [premiere = '', seconde] = phrases(texte(l.consigne));
  return premiere.length < 50 && seconde ? `${premiere} ${seconde}` : premiere;
}
