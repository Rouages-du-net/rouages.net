// Fiches d'activité (src/data/activites.ts) : ce dont les pages ont besoin,
// lu à la compilation (titres des étapes du module, horaires du déroulé).
import { readFileSync } from 'node:fs';
import type { Activite } from '../data/activites';
import { LABOS } from '../data/labos';
import type { Labo } from './labos';

/** Titre de chaque étape d'un module (attribut `titre` de ses <Etape>), par ancre. */
export function titresEtapes(slug: string): Map<string, string> {
  const source = readFileSync(`src/pages/modules/${slug}.astro`, 'utf8');
  return new Map(
    [...source.matchAll(/<Etape\b([^>]*)>/g)].flatMap((m) => {
      const ancre = m[1].match(/ancre="([^"]+)"/)?.[1];
      const titre = m[1].match(/titre="([^"]+)"/)?.[1];
      return ancre && titre ? [[ancre, titre] as [string, string]] : [];
    }),
  );
}

/** Minute de début et de fin de chaque phase du déroulé. */
export function horaires(a: Activite): { debut: number; fin: number }[] {
  let t = 0;
  return a.deroule.map((p) => {
    const debut = t;
    t += p.minutes;
    return { debut, fin: t };
  });
}

/** Labo par identifiant. */
export const labo = (id: string): Labo | undefined => LABOS.find((l) => l.id === id);
