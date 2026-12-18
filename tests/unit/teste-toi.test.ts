import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FICHES_PROFS } from '../../src/data/profs';

// Exercice de sortie « Teste-toi » : trois questions par module, chacune avec
// une réponse courte, affichées dans le bilan juste avant les sources.
const MODULES = readdirSync('src/pages/modules').filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, ''));

describe('exercice de sortie « Teste-toi »', () => {
  it('chaque module a trois questions avec une réponse courte', () => {
    for (const f of FICHES_PROFS) {
      expect(f.questions.length, f.slug).toBe(3);
      for (const q of f.questions) {
        expect(q.r?.trim(), `${f.slug} : réponse manquante à « ${q.q} »`).toBeTruthy();
        expect(q.r.split(/\s+/).length, `${f.slug} : réponse trop longue à « ${q.q} »`).toBeLessThanOrEqual(70);
        expect(f.titresEtapes[q.etape], `${f.slug} : titre de l'étape ${q.etape}`).toBeTruthy();
      }
    }
  });

  it('chaque module affiche « Teste-toi » dans son bilan, avant les sources', () => {
    for (const slug of MODULES) {
      const t = readFileSync(`src/pages/modules/${slug}.astro`, 'utf8');
      const ici = t.indexOf(`<TesteToi slug="${slug}" />`);
      expect(ici, slug).toBeGreaterThan(t.indexOf('id="bilan"'));
      expect(ici, slug).toBeLessThan(t.indexOf('<Sources'));
      expect(t.split('<TesteToi').length - 1, slug).toBe(1);
    }
  });
});
