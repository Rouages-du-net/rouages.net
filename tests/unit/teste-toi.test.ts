import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FICHES_PROFS } from '../../src/data/profs';
import { QUESTIONS_EN } from '../../src/data/en/questions';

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

  it('les questions anglaises suivent la fiche française (mêmes étapes, réponses courtes)', () => {
    for (const [slug, en] of Object.entries(QUESTIONS_EN)) {
      const fr = FICHES_PROFS.find((f) => f.slug === slug);
      expect(fr, slug).toBeTruthy();
      expect(en.questions.map((q) => q.etape), slug).toEqual(fr!.questions.map((q) => q.etape));
      for (const q of en.questions) {
        expect(q.r.split(/\s+/).length, `${slug} : réponse trop longue à « ${q.q} »`).toBeLessThanOrEqual(70);
        expect(en.titresEtapes[q.etape], `${slug} : titre anglais de l'étape ${q.etape}`).toBeTruthy();
      }
    }
  });

  it('chaque module affiche « Teste-toi » dans son bilan, avant les sources', () => {
    const traduits = readdirSync('src/pages/en/modules').filter((f) => f.endsWith('.astro')).map((f) => `en/modules/${f.replace(/\.astro$/, '')}`);
    for (const chemin of [...MODULES.map((m) => `modules/${m}`), ...traduits]) {
      const slug = chemin.split('/').pop()!;
      const t = readFileSync(`src/pages/${chemin}.astro`, 'utf8');
      const ici = t.indexOf(`<TesteToi slug="${slug}" />`);
      expect(ici, slug).toBeGreaterThan(t.indexOf('id="bilan"'));
      expect(ici, slug).toBeLessThan(t.indexOf('<Sources'));
      expect(t.split('<TesteToi').length - 1, slug).toBe(1);
    }
  });
});
