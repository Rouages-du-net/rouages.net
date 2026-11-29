import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Chaque module a son image d'aperçu de partage (scripts/og/pages.mjs) :
// après l'ajout d'un module ou le changement d'un titre, npm run build && npm run og.
describe('images d’aperçu', () => {
  const modules = readdirSync('src/pages/modules').filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, ''));
  for (const m of modules) {
    it(`module ${m}`, () => {
      expect(existsSync(`public/og/pages/modules-${m}.png`), `npm run build && npm run og`).toBe(true);
    });
  }
  it('image du site et icônes', () => {
    for (const f of ['public/og.png', 'public/apple-touch-icon.png', 'public/favicon-32.png', 'public/robots.txt']) expect(existsSync(f), f).toBe(true);
  });
});
