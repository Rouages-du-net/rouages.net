import { describe, expect, it } from 'vitest';
import { ACTIONS, LIBERTES, LICENCES, PILES, SITUATIONS_LIBERTES } from '../../src/lib/libre';

// Module « Le logiciel libre et les communs numériques » : cohérence des
// données des animations avec les textes des licences (docs/sources/libre.md).
describe('logiciel libre : données des animations', () => {
  it('chaque situation donne un avis sur les quatre libertés', () => {
    expect(LIBERTES.map((l) => l.n)).toEqual([0, 1, 2, 3]);
    for (const s of SITUATIONS_LIBERTES) {
      expect(s.libertes, s.cle).toHaveLength(4);
      const libre = s.libertes.every((l) => l.oui);
      // Le verdict dit « libre » seulement si les quatre libertés sont là.
      expect(/^Libre/.test(s.verdict), s.cle).toBe(libre);
    }
  });

  it('chaque licence répond à chaque action', () => {
    for (const l of LICENCES) expect(Object.keys(l.reponses).sort(), l.cle).toEqual(ACTIONS.map((a) => a.cle).sort());
  });

  it('copyleft : on ne peut pas fermer une version distribuée ; permissives : on peut', () => {
    const r = (cle: string) => LICENCES.find((l) => l.cle === cle)!.reponses;
    expect(r('gpl').fermer.r).toBe('non');
    expect(r('agpl').fermer.r).toBe('non');
    expect(r('mit').fermer.r).not.toBe('non');
    expect(r('apache').fermer.r).not.toBe('non');
  });

  it('seule l’AGPL vise l’usage par le réseau ; la GPL n’oblige à rien sans distribution', () => {
    const r = (cle: string) => LICENCES.find((l) => l.cle === cle)!.reponses;
    expect(r('agpl').service.r).toBe('non');
    expect(r('gpl').service.r).toBe('oui');
    expect(r('gpl').modifier.r).toBe('oui');
  });

  it('les licences libres permettent toutes de vendre ; sans licence, rien n’est permis', () => {
    for (const l of LICENCES.filter((x) => x.cle !== 'aucune')) expect(l.reponses.vendre.r, l.cle).not.toBe('non');
    const aucune = LICENCES.find((l) => l.cle === 'aucune')!;
    for (const a of ACTIONS) expect(aucune.reponses[a.cle].r).toBe('non');
  });

  it('les piles : étapes qui citent des couches existantes, brique réparée à la fin', () => {
    for (const p of PILES) {
      const cles = new Set(p.couches.map((c) => c.cle));
      for (const e of p.etapes) for (const a of e.actives) expect(cles.has(a), `${p.cle} : ${a}`).toBe(true);
      expect(p.etapes.at(-1)!.brique, p.cle).toBe('reparee');
      expect(p.etapes.some((e) => e.touche), p.cle).toBe(true);
    }
  });
});
