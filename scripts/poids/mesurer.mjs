// Poids de chaque page de dist/ : HTML, CSS, JavaScript (avec les morceaux
// importés), images (pour chaque <img>, la plus grande variante de son srcset :
// le pire cas, un écran haute densité). Les polices, communes à tout le site et
// mises en cache, sont comptées à part. Utilisé par tests/navigateur/poids.spec.ts ;
// lancé seul (`node scripts/poids/mesurer.mjs`), affiche les pages les plus lourdes.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), '../../dist');

const taille = (chemin) => (existsSync(chemin) ? statSync(chemin).size : 0);
const fichierLocal = (url) => (url.startsWith('/') && !url.startsWith('//') ? join(RACINE, decodeURI(url.split(/[?#]/)[0])) : null);

/** Tous les fichiers .html de dist/ (hors index de recherche). */
export function pagesHtml(dossier = RACINE) {
  const res = [];
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) { if (nom !== 'pagefind') res.push(...pagesHtml(chemin)); }
    else if (nom.endsWith('.html')) res.push(chemin);
  }
  return res;
}

/** Un script et tous les morceaux qu'il importe statiquement. */
function scriptEtImports(chemin, vus) {
  if (!chemin || vus.has(chemin) || !existsSync(chemin)) return;
  vus.add(chemin);
  const code = readFileSync(chemin, 'utf8');
  for (const m of code.matchAll(/(?:import|from)\s*["']([^"']+\.js)["']/g)) {
    scriptEtImports(resolve(dirname(chemin), m[1]), vus);
  }
}

/** Poids d'une page, en octets, par catégorie. */
export function poidsPage(chemin) {
  const html = readFileSync(chemin, 'utf8');
  const css = new Set();
  for (const m of html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)) {
    const href = m[0].match(/href="([^"]+)"/)?.[1];
    const f = href && fichierLocal(href);
    if (f) css.add(f);
  }
  const js = new Set();
  for (const m of html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)) scriptEtImports(fichierLocal(m[1]), js);
  for (const m of html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)) {
    for (const i of m[1].matchAll(/(?:import|from)\s*["']([^"']+\.js)["']/g)) scriptEtImports(fichierLocal(i[1]), js);
  }
  const images = [];
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const balise = m[0];
    const candidats = [balise.match(/\ssrc="([^"]+)"/)?.[1]];
    const srcset = balise.match(/srcset="([^"]+)"/)?.[1];
    if (srcset) candidats.push(...srcset.split(',').map((c) => c.trim().split(/\s+/)[0]));
    const tailles = candidats.map((u) => (u ? taille(fichierLocal(u) ?? '') : 0));
    // Avec un srcset, le navigateur prend une variante : on compte la plus lourde
    // du srcset (la variante de repli `src` ne sert qu'aux navigateurs anciens).
    const parmi = srcset ? tailles.slice(1) : tailles;
    images.push({ src: candidats[0], octets: Math.max(0, ...parmi) });
  }
  const somme = (s) => [...s].reduce((t, f) => t + taille(f), 0);
  const p = {
    page: '/' + relative(RACINE, chemin).replace(/index\.html$/, ''),
    html: Buffer.byteLength(html),
    css: somme(css),
    js: somme(js),
    images: images.reduce((t, i) => t + i.octets, 0),
    plusGrosseImage: images.reduce((a, i) => (i.octets > a.octets ? i : a), { src: '', octets: 0 }),
  };
  return { ...p, total: p.html + p.css + p.js + p.images };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ko = (o) => (o / 1024).toFixed(0).padStart(5) + ' Ko';
  const toutes = pagesHtml().map(poidsPage).sort((a, b) => b.total - a.total);
  console.log(`${toutes.length} pages ; les 12 plus lourdes (total = HTML + CSS + JS + images) :`);
  for (const p of toutes.slice(0, 12)) {
    console.log(`${ko(p.total)}  html${ko(p.html)}  css${ko(p.css)}  js${ko(p.js)}  img${ko(p.images)}  ${p.page}`);
  }
  const max = (k) => toutes.reduce((a, p) => (p[k] > a[k] ? p : a));
  for (const k of ['html', 'css', 'js', 'images']) console.log(`max ${k} : ${ko(max(k)[k])} ${max(k).page}`);
  const img = toutes.reduce((a, p) => (p.plusGrosseImage.octets > a.octets ? p.plusGrosseImage : a), { octets: 0 });
  console.log(`plus grosse image : ${ko(img.octets)} ${img.src}`);
}
