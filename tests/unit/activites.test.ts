import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ACTIVITES, DUREE_SEANCE, type TypePhase } from '../../src/data/activites';
import { LABOS } from '../../src/data/labos';
import { FICHES_PROFS, ficheProf } from '../../src/data/profs';

// Fiches d'activité de SNT (src/data/activites.ts) : une séance de 55 minutes,
// des labos et des étapes qui existent, une question = un corrigé.
const ancres = (slug: string) =>
  new Set([...readFileSync(`src/pages/modules/${slug}.astro`, 'utf8').matchAll(/<Etape[^>]*\sancre="([^"]+)"/g)].map((m) => m[1]));
const pagesExistantes = (lien: string) => {
  const [chemin, ancre] = lien.split('#');
  let m: RegExpMatchArray | null;
  if ((m = chemin.match(/^\/modules\/([^/]+)\/$/))) return !ancre || ancre === 'bilan' || ancres(m[1]).has(ancre);
  if ((m = chemin.match(/^\/labos\/([^/]+)\/$/))) return LABOS.some((l) => l.id === m![1]);
  if ((m = chemin.match(/^\/profs\/([^/]+)\/activite\/$/))) return ACTIVITES.some((a) => a.slug === m![1]);
  return ['/parcours/snt/', '/profs/'].includes(chemin);
};

describe('fiches d’activité', () => {
  it('une fiche au plus par module, et seulement pour un module relié à la SNT', () => {
    const slugs = ACTIVITES.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const a of ACTIVITES) {
      const fiche = ficheProf(a.slug);
      expect(fiche, a.slug).toBeDefined();
      expect(fiche!.programme.some((c) => c.prog === 'snt'), a.slug).toBe(true);
    }
  });

  it('chaque module relié à la SNT a sa fiche', () => {
    const relies = FICHES_PROFS.filter((f) => f.programme.some((c) => c.prog === 'snt')).map((f) => f.slug);
    expect(ACTIVITES.map((a) => a.slug).sort()).toEqual(relies.sort());
  });

  it('les points de programme visés sont recopiés de la fiche du module', () => {
    for (const a of ACTIVITES) {
      const snt = ficheProf(a.slug)!.programme.filter((c) => c.prog === 'snt').map((c) => c.intitule);
      expect(a.programme.length, a.slug).toBeGreaterThan(0);
      for (const p of a.programme) expect(snt, `${a.slug} : ${p}`).toContain(p);
    }
  });

  it(`le déroulé fait ${DUREE_SEANCE} minutes, avec accroche, manipulation, mise en commun et trace écrite`, () => {
    const attendues: TypePhase[] = ['accroche', 'manipulation', 'mise-en-commun', 'trace-ecrite'];
    for (const a of ACTIVITES) {
      expect(a.deroule.reduce((s, p) => s + p.minutes, 0), a.slug).toBe(DUREE_SEANCE);
      for (const p of a.deroule) expect(p.minutes, `${a.slug} : ${p.titre}`).toBeGreaterThan(0);
      for (const t of attendues) expect(a.deroule.some((p) => p.type === t), `${a.slug} : ${t}`).toBe(true);
      expect(a.deroule[0].type, a.slug).toBe('accroche');
      expect(a.deroule.at(-1)!.type, a.slug).toBe('trace-ecrite');
    }
  });

  it('les labos cités existent et appartiennent au module ; la séance en manipule au moins un', () => {
    for (const a of ACTIVITES) {
      const cites = a.deroule.flatMap((p) => p.labos ?? []);
      expect(cites.length, a.slug).toBeGreaterThan(0);
      for (const id of cites) {
        const labo = LABOS.find((l) => l.id === id);
        expect(labo, `${a.slug} : ${id}`).toBeDefined();
        expect(labo!.module, id).toBe(a.slug);
      }
    }
  });

  it('4 à 6 questions, chacune avec son corrigé et une étape du module qui existe', () => {
    for (const a of ACTIVITES) {
      const etapes = ancres(a.slug);
      expect(a.questions.length, a.slug).toBeGreaterThanOrEqual(4);
      expect(a.questions.length, a.slug).toBeLessThanOrEqual(6);
      for (const q of a.questions) {
        expect(q.q.trim().length, a.slug).toBeGreaterThan(10);
        expect(q.corrige.trim().length, `${a.slug} : ${q.q}`).toBeGreaterThan(10);
        expect(etapes.has(q.etape), `${a.slug}#${q.etape}`).toBe(true);
      }
    }
  });

  it('chaque question est traitée par une phase du déroulé, une seule fois', () => {
    for (const a of ACTIVITES) {
      const numeros = a.deroule.flatMap((p) => p.questions ?? []).sort((x, y) => x - y);
      expect(numeros, a.slug).toEqual(a.questions.map((_, i) => i + 1));
    }
  });

  it('une trace écrite et des prolongements qui mènent à des pages existantes', () => {
    for (const a of ACTIVITES) {
      expect(a.trace.length, a.slug).toBeGreaterThan(0);
      expect(a.prolongements.length, a.slug).toBeGreaterThan(0);
      expect(a.prolongements.some((p) => p.lien === '/parcours/snt/'), `${a.slug} : parcours SNT`).toBe(true);
      for (const p of a.prolongements) expect(pagesExistantes(p.lien), `${a.slug} → ${p.lien}`).toBe(true);
    }
  });
});
