import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Repères de lecture communs à tous les niveaux (voir src/components/EnBref.astro
// et les slots observer / retenir de src/components/Etape.astro) : chaque module
// dit en tête ce qu'il explique, chaque animation dit quoi observer, chaque
// étape se termine par ce qu'il faut retenir. Les traductions anglaises
// (src/pages/en/modules/) obéissent aux mêmes règles.
const MODULES = [
  ...readdirSync('src/pages/modules').filter((f) => f.endsWith('.astro')).map((f) => `modules/${f}`),
  ...readdirSync('src/pages/en/modules').filter((f) => f.endsWith('.astro')).map((f) => `en/modules/${f}`),
];

describe('repères de lecture des modules', () => {
  for (const f of MODULES) {
    const source = readFileSync(`src/pages/${f}`, 'utf8');
    const etapes = source.split(/<Etape\b/).slice(1).map((e) => e.split('</Etape>')[0]);
    it(`${f} : « En bref » avec des liens vers ses étapes`, () => {
      expect(source.match(/<EnBref>/g)?.length, 'un seul <EnBref>').toBe(1);
      const ancres = new Set([...source.matchAll(/<Etape[^>]*\sancre="([^"]+)"/g)].map((m) => m[1]));
      const bref = source.split('<EnBref>')[1].split('</EnBref>')[0];
      for (const [, a] of bref.matchAll(/href="#([^"]+)"/g)) expect(ancres.has(a), `#${a}`).toBe(true);
    });
    it(`${f} : chaque étape a « À retenir », chaque animation « À observer »`, () => {
      expect(etapes.length).toBeGreaterThan(0);
      for (const e of etapes) {
        const ancre = e.match(/ancre="([^"]+)"/)?.[1];
        expect(e.match(/slot="retenir"/g)?.length, `${ancre} : retenir`).toBe(1);
        if (/slot="animation"/.test(e)) expect(/slot="observer"/.test(e), `${ancre} : observer`).toBe(true);
      }
    });
  }
});
