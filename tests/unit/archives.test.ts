import { globSync, readFileSync as lireFichier } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Liens d'archive des sources : toujours une capture précise de la Wayback Machine.
describe('liens d’archive des sources', () => {
  it('pointent vers une capture datée de web.archive.org', () => {
    const fautifs: string[] = [];
    for (const f of globSync('src/**/*.{astro,ts}')) {
      for (const m of lireFichier(f, 'utf8').matchAll(/archive:\s*'([^']+)'/g)) {
        if (!/^https?:\/\/web\.archive\.org\/web\/\d{8,14}(id_)?\/https?:\/\//.test(m[1])) fautifs.push(`${f} : ${m[1]}`);
      }
    }
    expect(fautifs).toEqual([]);
  });
});
