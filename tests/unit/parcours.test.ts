import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  PARCOURS,
  dureeParcours,
  etapesHalte,
  lienHalte,
  minutesHalte,
  minutesParcours,
  tempsModule,
} from '../../src/data/parcours';
import { tempsModule as mesurer } from '../../scripts/parcours/temps.mjs';

const source = (slug: string) => readFileSync(`src/pages/modules/${slug}.astro`, 'utf8');

/** Ancres des étapes d'un module, dans l'ordre de la page source (Etape ancre="…", puis id="bilan"). */
function ancres(slug: string): string[] {
  const s = source(slug);
  const liste = [...s.matchAll(/<Etape\b[^>]*\bancre="([^"]+)"/g)].map((m) => m[1]);
  if (/<section[^>]*\bid="bilan"/.test(s)) liste.push('bilan');
  return liste;
}

/** Une page interne existe-t-elle dans src/pages ? */
function pageExiste(lien: string): boolean {
  const chemin = lien.replace(/[?#].*$/, '').replace(/^\/|\/$/g, '');
  return [`src/pages/${chemin}/index.astro`, `src/pages/${chemin}.astro`].some(existsSync);
}

describe('parcours guidés : structure', () => {
  it('ont un identifiant unique, utilisable dans une adresse', () => {
    const ids = PARCOURS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  for (const p of PARCOURS) {
    describe(p.titre, () => {
      it('a un titre, un public, un résumé et au moins trois haltes', () => {
        expect(p.titre.trim()).not.toBe('');
        expect(p.public.trim()).not.toBe('');
        expect(p.resume.trim()).not.toBe('');
        expect(p.haltes.length).toBeGreaterThanOrEqual(3);
      });

      it('mène à des modules et à des étapes qui existent, dans l’ordre du module', () => {
        for (const h of p.haltes) {
          expect(existsSync(`src/pages/modules/${h.module}.astro`), `module ${h.module}`).toBe(true);
          const liste = ancres(h.module);
          const positions = (h.etapes ?? []).map((e) => liste.indexOf(e));
          for (const [i, e] of (h.etapes ?? []).entries()) {
            expect(positions[i], `ancre #${e} dans ${h.module}`).toBeGreaterThanOrEqual(0);
          }
          expect(positions, `étapes de ${h.module} dans l’ordre`).toEqual([...positions].sort((a, b) => a - b));
          expect(new Set(h.etapes ?? []).size, `étapes de ${h.module} sans doublon`).toBe((h.etapes ?? []).length);
        }
      });

      it('construit ses liens vers la page et la première étape, avec le parcours dans l’adresse', () => {
        for (const h of p.haltes) {
          const lien = lienHalte(h, p.id);
          expect(lien.startsWith(`/modules/${h.module}/?parcours=${p.id}`)).toBe(true);
          if (h.etapes?.length) expect(lien.endsWith(`#${h.etapes[0]}`)).toBe(true);
          expect(pageExiste(lien)).toBe(true);
          for (const e of etapesHalte(h, p.id)) expect(e.titre, `titre de #${e.ancre}`).not.toBe(e.ancre);
        }
        if (p.ensuite) expect(pageExiste(p.ensuite.lien), p.ensuite.lien).toBe(true);
      });

      it('dit pour chaque halte ce qu’on y gagne, en une ou deux phrases', () => {
        for (const h of p.haltes) {
          const mots = h.pourquoi.split(/\s+/).filter(Boolean).length;
          expect(mots, h.module).toBeGreaterThanOrEqual(8);
          expect(mots, h.module).toBeLessThanOrEqual(60);
        }
      });
    });
  }
});

describe('parcours guidés : durées', () => {
  it('chaque module d’un parcours est mesuré, avec les étapes actuelles de sa page', () => {
    // Sinon : npm run build && npm run parcours:temps
    for (const slug of new Set(PARCOURS.flatMap((p) => p.haltes.map((h) => h.module)))) {
      const t = tempsModule(slug);
      expect(t, `${slug} absent de src/data/parcours-temps.json`).toBeDefined();
      expect(Object.keys(t!.etapes), `étapes de ${slug} mesurées`).toEqual(ancres(slug));
    }
  });

  for (const p of PARCOURS) {
    it(`${p.titre} : durée = somme des haltes, et vraisemblable`, () => {
      const somme = p.haltes.reduce((s, h) => s + minutesHalte(h), 0);
      expect(minutesParcours(p)).toBe(somme);
      for (const h of p.haltes) {
        const m = minutesHalte(h);
        expect(m, h.module).toBeGreaterThan(0);
        // Quelques étapes ne prennent pas plus de temps que le module entier.
        if (h.etapes?.length) expect(m, h.module).toBeLessThanOrEqual(minutesHalte({ ...h, etapes: undefined }));
      }
      expect(somme).toBeGreaterThanOrEqual(15);
      expect(somme).toBeLessThanOrEqual(120);
      // La durée affichée arrondit aux 5 minutes supérieures.
      const affichee = dureeParcours(p);
      const [h, m] = affichee.includes('h') ? affichee.split(' h').map((x) => Number(x.trim() || 0)) : [0, parseInt(affichee, 10)];
      const minutes = h * 60 + m;
      expect(minutes % 5).toBe(0);
      expect(minutes - somme).toBeGreaterThanOrEqual(0);
      expect(minutes - somme).toBeLessThan(5);
    });
  }

  it('« Comprendre internet en une heure » tient à peu près en une heure', () => {
    const p = PARCOURS.find((x) => x.id === 'internet-en-une-heure')!;
    expect(minutesParcours(p)).toBeGreaterThanOrEqual(45);
    expect(minutesParcours(p)).toBeLessThanOrEqual(65);
  });

  it('la mesure lit le niveau 🟢 sans les niveaux 🟡 et 🔴, les encarts repliés ni la version texte des animations', () => {
    const html = `<main>
      <h1>Titre</h1><p>Un deux trois.</p>
      <section class="etape" id="a"><h2>Étape A</h2>
        <div class="animation"><p class="anim-repli">mot mot mot mot</p></div>
        <div class="niveaux"><section class="niv niv-1"><p>quatre cinq</p></section>
        <section class="niv niv-2"><p>caché caché caché</p></section><section class="niv niv-3"><p>caché</p></section></div>
        <details><summary>Histoire</summary><p>replié replié</p></details>
      </section>
      <section class="final" id="bilan"><h2>Bilan</h2><p>six</p></section>
      <aside class="sources"><ul><li>source source</li></ul></aside>
    </main>`;
    const t = mesurer(html);
    expect(t.titre).toBe('Titre');
    expect(t.etapes.a).toEqual({ titre: 'Étape A', mots: 4, animations: 1 });
    expect(t.etapes.bilan).toEqual({ titre: 'Bilan', mots: 2, animations: 0 });
    expect(t.mots).toBe(1 + 3 + 4 + 2);
  });
});
