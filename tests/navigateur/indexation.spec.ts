import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { TRADUCTIONS } from '../../src/i18n/traductions';
import { pages, pagesLabos } from './outils';

// Indexation et partage, lus dans le site compilé (dist/) sans navigateur :
// adresse canonique, langue, plan du site, titres uniques, image d'aperçu,
// liens internes. Voir docs/LANCEMENT.md.
const SITE = 'https://rouages.net';
const toutes = [...new Set([...pages(), ...pagesLabos()])];
const html = (url: string) => readFileSync(join('dist', url, 'index.html'), 'utf8');
const lire = (h: string, re: RegExp) => h.match(re)?.[1];
const plan = readFileSync('dist/sitemap-0.xml', 'utf8');
const adressesPlan = new Set([...plan.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
// Pages exclues du plan du site (astro.config.mjs) : la recherche.
const HORS_PLAN = ['/recherche/', '/en/search/'];
// Liens volontairement cassés : exemples de page 404 dans le module « De l'Entrée à la page ».
const LIENS_EXEMPLES = ['/une-page-qui-n-existe-pas', '/en/a-page-that-does-not-exist'];

test('plan du site : toutes les pages indexables, et seulement elles', () => {
  expect(readFileSync('dist/robots.txt', 'utf8')).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  expect(readFileSync('dist/sitemap-index.xml', 'utf8')).toContain(`${SITE}/sitemap-0.xml`);
  const attendues = toutes.filter((u) => !HORS_PLAN.includes(u) && !/noindex/.test(lire(html(u), /<meta name="robots" content="([^"]*)"/) ?? ''));
  expect([...adressesPlan].sort()).toEqual(attendues.map((u) => SITE + u).sort());
});

test('plan du site : versions fr et en des pages traduites', () => {
  for (const t of TRADUCTIONS.filter((t) => !HORS_PLAN.includes(t.fr))) {
    for (const u of [t.fr, t.en]) {
      const bloc = plan.match(new RegExp(`<url><loc>${SITE}${u}</loc>(.*?)</url>`))?.[1] ?? '';
      expect(bloc, u).toContain(`hreflang="fr" href="${SITE}${t.fr}"`);
      expect(bloc, u).toContain(`hreflang="en" href="${SITE}${t.en}"`);
    }
  }
});

test('page 404 : pas d’adresse canonique, pas d’indexation', () => {
  const h = readFileSync('dist/404.html', 'utf8');
  expect(h).not.toContain('rel="canonical"');
  expect(h).toContain('<meta name="robots" content="noindex"');
});

test('chaque page : langue, canonique, titre et description uniques, aperçu de partage', () => {
  const titres = new Map<string, string>();
  const descriptions = new Map<string, string>();
  const problemes: string[] = [];
  for (const u of toutes) {
    const h = html(u);
    const langue = lire(h, /<html[^>]*\blang="([^"]+)"/);
    if (langue !== (u.startsWith('/en/') ? 'en' : 'fr')) problemes.push(`${u} : lang=${langue}`);
    if (lire(h, /<link rel="canonical" href="([^"]+)"/) !== SITE + u) problemes.push(`${u} : canonique`);
    const titre = lire(h, /<title>([^<]*)<\/title>/) ?? '';
    const description = lire(h, /<meta name="description" content="([^"]*)"/) ?? '';
    if (!description) problemes.push(`${u} : sans description`);
    if (titres.has(titre)) problemes.push(`${u} : même titre que ${titres.get(titre)}`);
    if (descriptions.has(description)) problemes.push(`${u} : même description que ${descriptions.get(description)}`);
    titres.set(titre, u);
    descriptions.set(description, u);
    for (const balise of ['og:title', 'og:description', 'og:url', 'og:image']) if (!h.includes(`property="${balise}"`)) problemes.push(`${u} : sans ${balise}`);
    if (!h.includes('name="twitter:card" content="summary_large_image"')) problemes.push(`${u} : sans twitter:card`);
    const image = lire(h, /<meta property="og:image" content="([^"]+)"/) ?? '';
    if (!image.startsWith(SITE) || !existsSync(join('dist', new URL(image).pathname))) problemes.push(`${u} : image d’aperçu absente (${image})`);
  }
  expect(problemes).toEqual([]);
});

test('liens internes : chaque cible existe dans dist/', () => {
  const casses: string[] = [];
  for (const u of toutes) {
    for (const m of html(u).matchAll(/\s(?:href|src)="(\/(?!\/)[^"#?]*)/g)) {
      const chemin = decodeURIComponent(m[1]);
      if (chemin.startsWith('/pagefind/') || LIENS_EXEMPLES.includes(chemin)) continue;
      const fichier = join('dist', chemin);
      const ok = existsSync(fichier) && (statSync(fichier).isFile() || existsSync(join(fichier, 'index.html')));
      if (!ok) casses.push(`${u} → ${chemin}`);
    }
  }
  expect(casses).toEqual([]);
});
