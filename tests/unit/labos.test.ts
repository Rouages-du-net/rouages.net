import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// @ts-expect-error : module JavaScript sans types.
import { DONNEES, EXCLUSIONS, ROUTES, generer } from '../../scripts/labos/generer.mjs';
import { LABOS, consigneCourte } from '../../src/lib/labos';

// Labos : chaque animation des modules, seule sur sa page. Les données et les
// routes sont générées depuis les modules : après un changement d'animation,
// de consigne « À observer » ou de titre d'étape, node scripts/labos/generer.mjs.
const espaces = (s: string) => s.replace(/\s+/g, ' ').trim();
const source = (slug: string) => readFileSync(`src/pages/modules/${slug}.astro`, 'utf8');
const modules = readdirSync('src/pages/modules').filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, ''));

describe('labos', () => {
  it('les fichiers générés sont à jour (node scripts/labos/generer.mjs)', () => {
    const fichiers: Record<string, string> = generer();
    for (const [chemin, contenu] of Object.entries(fichiers)) expect(readFileSync(chemin, 'utf8'), chemin).toBe(contenu);
    const routes = readdirSync(ROUTES).filter((f) => f !== 'index.astro').map((f) => `${ROUTES}/${f}`);
    expect(routes.sort(), 'routes en trop dans src/pages/labos/').toEqual(Object.keys(fichiers).filter((c) => c !== DONNEES).sort());
  });

  it('identifiants uniques, de la forme <module>-<cle>', () => {
    const ids = LABOS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of LABOS) expect(l.id).toBe(`${l.module}-${l.cle}`);
  });

  it('chaque labo pointe vers une étape existante et reprend son texte', () => {
    for (const l of LABOS) {
      const src = source(l.module);
      const etape = new RegExp(`<Etape\\b[^>]*numero=\\{${l.numero}\\}[^>]*ancre="${l.ancre}"`).exec(src);
      expect(etape, `${l.id} : étape #${l.ancre}`).not.toBeNull();
      if (!l.horsSlot) expect(src, `${l.id} : titre d'étape`).toContain(`titre="${l.titre}"`);
      // Consigne recopiée du module, à l'espacement près : rien d'inventé.
      expect(espaces(src), `${l.id} : consigne`).toContain(espaces(l.consigne).replace(/^<p>|<\/p>$/g, ''));
      expect(consigneCourte(l).length, `${l.id} : consigne courte`).toBeGreaterThan(20);
    }
  });

  it('toutes les animations des modules ont leur labo, sauf exclusions listées', () => {
    const exclues = new Set(EXCLUSIONS.map((e: { module: string; composant: string }) => `${e.module}:${e.composant}`));
    const manquantes: string[] = [];
    for (const m of modules) {
      const importees = [...source(m).matchAll(/^import (\w+) from '[^']*components\/animations\/[^']*';$/gm)].map((x) => x[1]);
      const couvertes = new Set(LABOS.filter((l) => l.module === m).flatMap((l) => l.composants));
      for (const c of importees) if (!couvertes.has(c) && !exclues.has(`${m}:${c}`)) manquantes.push(`${m}:${c}`);
    }
    expect(manquantes).toEqual([]);
    expect(LABOS.length).toBeGreaterThan(150);
  });
});
