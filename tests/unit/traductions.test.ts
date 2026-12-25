import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GLOSSAIRE } from '../../src/data/glossaire';
import { GLOSSAIRE_EN } from '../../src/data/en/glossaire';
import { ILLUSTRATIONS_EN } from '../../src/data/en/illustrations';
import { FICHES } from '../../src/lib/illustrations';
import { dateLisible, langueDe } from '../../src/i18n';
import { TRADUCTIONS, versions } from '../../src/i18n/traductions';

// Version anglaise (docs/TRADUCTION.md) : chaque page de src/pages/en/ est
// déclarée dans src/i18n/traductions.ts avec son équivalent français (qui doit
// exister) ; les glossaires et illustrations anglais couvrent ce qu'emploient
// les pages anglaises. Les liens hreflang eux-mêmes sont vérifiés sur le site
// compilé par tests/navigateur/traductions.spec.ts.

/** Fichiers .astro d'un dossier, récursivement. */
const fichiers = (dossier: string): string[] =>
  readdirSync(dossier).flatMap((f) => {
    const c = join(dossier, f);
    return statSync(c).isDirectory() ? fichiers(c) : c.endsWith('.astro') ? [c] : [];
  });

/** Adresse d'une page à partir de son fichier : src/pages/en/glossary.astro → /en/glossary/. */
const route = (fichier: string) =>
  ('/' + fichier.replace(/^src\/pages\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, '') + '/').replace(/\/+/g, '/');

/** La page française existe-t-elle (fichier.astro ou dossier/index.astro) ? */
const pageExiste = (chemin: string) => {
  const base = `src/pages${chemin}`.replace(/\/$/, '');
  return chemin === '/' ? existsSync('src/pages/index.astro') : existsSync(`${base}.astro`) || existsSync(`${base}/index.astro`);
};

const PAGES_EN = fichiers('src/pages/en');

describe('version anglaise', () => {
  it('reconnaît la langue d’une adresse', () => {
    expect(langueDe('/en/')).toBe('en');
    expect(langueDe('/en')).toBe('en');
    expect(langueDe('/en/modules/entree-a-la-page/')).toBe('en');
    expect(langueDe('/')).toBe('fr');
    expect(langueDe('/entree/')).toBe('fr');
    expect(langueDe(new URL('https://rouages.net/glossaire/'))).toBe('fr');
  });

  it('écrit les dates dans chaque langue', () => {
    expect(dateLisible('2026-12-14', 'fr')).toBe('14 décembre 2026');
    expect(dateLisible('2026-12-14', 'en')).toBe('14 December 2026');
  });

  it('chaque page anglaise est déclarée, avec un équivalent français qui existe', () => {
    expect(PAGES_EN.length).toBeGreaterThan(0);
    // Les routes dynamiques (/en/paths/[id]) sont calculées, pas déclarées :
    // voir versionsParcours dans tests/unit/parcours.test.ts.
    for (const f of PAGES_EN.filter((p) => !p.includes('['))) {
      const r = route(f);
      const v = versions(r);
      expect(v?.en, `${f} (${r}) absente de src/i18n/traductions.ts`).toBe(r);
      expect(pageExiste(v!.fr), `équivalent français de ${r} : ${v!.fr}`).toBe(true);
    }
  });

  it('la table des traductions ne pointe que vers des pages qui existent', () => {
    for (const { fr, en } of TRADUCTIONS) {
      expect(en.startsWith('/en/'), en).toBe(true);
      expect(pageExiste(fr), fr).toBe(true);
      expect(pageExiste(en), en).toBe(true);
    }
  });

  it('chaque module traduit a le même plan que l’original (mêmes étapes, mêmes ancres)', () => {
    for (const f of PAGES_EN.filter((p) => p.includes('/en/modules/'))) {
      const original = f.replace('src/pages/en/', 'src/pages/');
      expect(existsSync(original), original).toBe(true);
      const ancres = (t: string) => [...t.matchAll(/<Etape\b[^>]*\sancre="([^"]+)"/g)].map((m) => m[1]);
      const slots = (t: string) => [...t.matchAll(/slot="([^"]+)"/g)].map((m) => m[1]);
      const en = readFileSync(f, 'utf8');
      const fr = readFileSync(original, 'utf8');
      expect(ancres(en), f).toEqual(ancres(fr));
      expect(slots(en), `${f} : mêmes encarts et niveaux`).toEqual(slots(fr));
      // Mêmes sources (mêmes adresses), même date de vérification.
      const urls = (t: string) => [...t.split('<Sources')[1].matchAll(/url: '([^']+)'/g)].map((m) => m[1]);
      expect(urls(en).filter((u) => urls(fr).includes(u)), `${f} : toutes les sources de l'original`).toEqual(urls(fr));
      expect(en.match(/verifie="([^"]+)"/)?.[1]).toBe(fr.match(/verifie="([^"]+)"/)?.[1]);
      expect(en.match(/<MiseAJour date="([^"]+)"/)?.[1]).toBe(fr.match(/<MiseAJour date="([^"]+)"/)?.[1]);
    }
  });

  it('le glossaire anglais couvre chaque terme des pages anglaises', () => {
    for (const f of PAGES_EN) {
      for (const [, id] of readFileSync(f, 'utf8').matchAll(/<Terme\s+id="([^"]+)"/g)) {
        expect(GLOSSAIRE_EN[id], `${f} : terme « ${id} » sans traduction (src/data/en/glossaire.ts)`).toBeTruthy();
      }
    }
  });

  it('le glossaire anglais traduit des entrées françaises et ne renvoie qu’à lui-même', () => {
    for (const [id, e] of Object.entries(GLOSSAIRE_EN)) {
      expect(GLOSSAIRE[id], `${id} : pas d'entrée française`).toBeTruthy();
      expect(e.terme.trim() && e.definition.trim(), id).toBeTruthy();
      for (const v of e.voirAussi ?? []) expect(GLOSSAIRE_EN[v], `${id} → ${v}`).toBeTruthy();
    }
  });

  it('aucun script envoyé au navigateur n’importe le dictionnaire src/i18n/index.ts', () => {
    // Il deviendrait un fichier partagé : une requête de plus sur les pages
    // françaises (docs/TRADUCTION.md, « Scripts envoyés au navigateur »).
    const fautifs: string[] = [];
    const importeIndex = /from\s+'(\.\.\/)+i18n(\/index)?'/;
    for (const f of [...fichiers('src/components'), ...fichiers('src/layouts'), ...fichiers('src/pages')]) {
      for (const [, script] of readFileSync(f, 'utf8').matchAll(/<script(?![^>]*is:inline)[^>]*>([\s\S]*?)<\/script>/g)) {
        if (importeIndex.test(script)) fautifs.push(f);
      }
    }
    for (const d of ['src/lib', 'src/scripts']) {
      for (const f of readdirSync(d).filter((x) => x.endsWith('.ts'))) {
        if (importeIndex.test(readFileSync(join(d, f), 'utf8'))) fautifs.push(join(d, f));
      }
    }
    expect(fautifs).toEqual([]);
  });

  it('chaque illustration des pages anglaises a son texte anglais', () => {
    for (const f of PAGES_EN) {
      for (const [, id] of readFileSync(f, 'utf8').matchAll(/<Illustration\s+id="([^"]+)"/g)) {
        expect(FICHES[id], id).toBeTruthy();
        expect(ILLUSTRATIONS_EN[id]?.alt && ILLUSTRATIONS_EN[id]?.legende, `${f} : ${id} (src/data/en/illustrations.ts)`).toBeTruthy();
      }
    }
  });
});
