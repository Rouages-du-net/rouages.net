import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FICHES_PROFS, PROGRAMMES, programme } from '../../src/data/profs';

const MODULES = readdirSync('src/pages/modules').filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, ''));
const ancres = (slug: string) =>
  new Set([...readFileSync(`src/pages/modules/${slug}.astro`, 'utf8').matchAll(/<Etape[^>]*\sancre="([^"]+)"/g)].map((m) => m[1]));

describe('fiches pour les profs', () => {
  it('une fiche par module, ni plus ni moins', () => {
    expect(FICHES_PROFS.map((f) => f.slug).sort()).toEqual([...MODULES].sort());
  });

  it('chaque programme cité existe et a une source officielle', () => {
    for (const p of PROGRAMMES) expect(p.url).toMatch(/^https:\/\//);
    for (const f of FICHES_PROFS) for (const c of f.programme) expect(programme(c.prog), `${f.slug} : ${c.prog}`).toBeDefined();
  });

  it('les questions et les étapes renvoient à des étapes qui existent', () => {
    for (const f of FICHES_PROFS) {
      const a = ancres(f.slug);
      expect(f.questions.length, f.slug).toBeGreaterThan(0);
      for (const q of f.questions) expect(a.has(q.etape), `${f.slug}#${q.etape}`).toBe(true);
      for (const e of f.etapes) expect(a.has(e.ancre), `${f.slug}#${e.ancre}`).toBe(true);
    }
  });
});
