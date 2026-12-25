import { describe, expect, it } from 'vitest';
import { PARCOURS } from '../../src/data/parcours';
import {
  DEGRES,
  DETAILS,
  MOTIFS,
  PARCOURS_CONSEILLABLES,
  lireReponses,
  niveauConseille,
  orienter,
  type Degre,
  type Reponses,
} from '../../src/lib/orientation';

// Quiz « Par où commencer ? » (src/lib/orientation.ts, page /par-ou-commencer/).
const ids = new Set(PARCOURS.map((p) => p.id));
const degres: (Degre | undefined)[] = [undefined, ...DEGRES.map((d) => d.valeur as Degre)];

/** Toutes les combinaisons de réponses, questions sautées comprises. */
function* combinaisons(): Generator<Reponses> {
  for (const motif of [undefined, ...MOTIFS.map((m) => m.valeur)])
    for (const ip of degres) for (const cadenas of degres) for (const apprendre of degres)
      for (const detail of [undefined, ...DETAILS.map((d) => d.valeur as Degre)])
        yield { motif, ip, cadenas, apprendre, detail };
}

describe('orientation', () => {
  it('ne conseille que des parcours qui existent', () => {
    for (const id of PARCOURS_CONSEILLABLES) expect(ids.has(id), id).toBe(true);
  });

  it('chaque combinaison donne un ou deux parcours existants, distincts, avec leur raison, et un niveau', () => {
    let n = 0;
    for (const r of combinaisons()) {
      const o = orienter(r);
      expect(o.parcours.length).toBeGreaterThanOrEqual(1);
      expect(o.parcours.length).toBeLessThanOrEqual(2);
      expect(new Set(o.parcours).size).toBe(o.parcours.length);
      for (const id of o.parcours) expect(ids.has(id), `${id} pour ${JSON.stringify(r)}`).toBe(true);
      expect(o.raisons).toHaveLength(o.parcours.length);
      for (const t of o.raisons) expect(t.trim()).not.toBe('');
      expect([1, 2, 3]).toContain(o.niveau);
      n++;
    }
    expect(n).toBe(8 * 4 * 4 * 4 * 4);
  });

  it('chaque motif mène d’abord au parcours qui lui répond', () => {
    expect(orienter({ motif: 'securite' }).parcours[0]).toBe('se-proteger');
    expect(orienter({ motif: 'ia' }).parcours[0]).toBe('ia-sans-mystere');
    expect(orienter({ motif: 'politique' }).parcours[0]).toBe('qui-decide');
    expect(orienter({ motif: 'cours' }).parcours[0]).toBe('snt');
    expect(orienter({ motif: 'technique' }).parcours[0]).toBe('du-transistor-a-la-page');
    expect(orienter({}).parcours[0]).toBe('internet-en-une-heure');
  });

  it('internet : le tour complet pour débuter, les couches quand on est à l’aise', () => {
    expect(orienter({ motif: 'internet', ip: 0, cadenas: 0, apprendre: 0 }).parcours[0]).toBe('internet-en-une-heure');
    expect(orienter({ motif: 'internet', ip: 2, cadenas: 2, apprendre: 1 }).parcours[0]).toBe('couches');
  });

  it('le niveau suit l’aisance et le goût du détail', () => {
    expect(niveauConseille({ ip: 0, cadenas: 0, apprendre: 0, detail: 0 })).toBe(1);
    expect(niveauConseille({})).toBe(2);
    expect(niveauConseille({ ip: 2, cadenas: 2, apprendre: 2, detail: 2 })).toBe(3);
    // Qui sait tout mais préfère l'essentiel n'est pas envoyé·e au niveau 🔴.
    expect(niveauConseille({ ip: 2, cadenas: 2, apprendre: 2, detail: 0 })).toBe(2);
  });

  it('lit un formulaire et ignore les valeurs inconnues', () => {
    const f = new Map([['motif', 'ia'], ['ip', '2'], ['cadenas', '7'], ['detail', '0']]);
    expect(lireReponses((n) => f.get(n) ?? null)).toEqual({ motif: 'ia', ip: 2, detail: 0 });
    expect(lireReponses(() => 'pirate')).toEqual({});
  });
});
