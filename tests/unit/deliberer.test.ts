import { describe, expect, it } from 'vitest';
import { population, tirageStratifie, volontaires } from '../../src/lib/deliberer';
import { hasard } from '../../src/lib/ip';

// Tirage au sort d'une assemblée citoyenne (module « Délibérer »).
describe('tirage au sort', () => {
  for (const graine of [1, 7, 42, 2026]) {
    it(`graine ${graine} : 150 personnes, chacune au plus une fois`, () => {
      const alea = hasard(graine);
      const pop = population(alea, 5000);
      const tires = tirageStratifie(alea, pop, 150);
      expect(tires).toHaveLength(150);
      expect(new Set(tires).size).toBe(150);
      const vol = volontaires(alea, pop, 150);
      expect(new Set(vol).size).toBe(vol.length);
    });
  }
});
