#!/usr/bin/env node
/**
 * Génère une image d'aperçu (1200 × 630) par page de contenu : modules,
 * rubriques, vrai ou faux, institutions… Elle s'affiche quand on partage le
 * lien (Mastodon, LinkedIn, messageries). Titre et rubrique sont lus dans la
 * version construite (dist/), les images écrites dans public/og/pages/.
 * Base.astro utilise l'image d'une page si elle existe, sinon public/og.png.
 *
 *   npm run build && node scripts/og/pages.mjs      (puis npm run build à nouveau)
 *
 * À relancer quand un titre change ou qu'une page est ajoutée : le test
 * tests/unit/og.test.ts signale les modules sans image.
 * Couleurs : celles de src/styles/global.css (thème clair).
 */
import { chromium } from 'playwright';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { traceRouage } from '../../src/lib/rouage.ts';
import sharp from 'sharp';

const racine = fileURLToPath(new URL('../../', import.meta.url));
const DIST = join(racine, 'dist');
const SORTIE = join(racine, 'public/og/pages');
// Pages qui ont leur propre image, en français et en anglais (/en/) ; les
// accueils gardent public/og.png.
const RETENUE = /^\/(?:en\/)?(modules|vrai-ou-faux|institutions|ia|intelligence-collective|penser-la-technique|notions|glossaire|glossary|jeux|veille|recommandation|a-propos|profs)\//;

export const nomImage = (chemin) => chemin.split('/').filter(Boolean).join('-') || 'accueil';

const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ENTITES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', rsquo: '’', lsquo: '‘', laquo: '«', raquo: '»', hellip: '…', mdash: '—', ndash: '–' };
const texte = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITES[n] ?? m)
    .replace(/[ \t\n\r]+/g, ' ')
    .trim();

function pages() {
  const liste = [];
  const parcourir = (d) => {
    for (const f of readdirSync(d)) {
      const c = join(d, f);
      if (statSync(c).isDirectory()) { if (!['_astro', 'pagefind'].includes(f)) parcourir(c); }
      else if (f === 'index.html') liste.push('/' + relative(DIST, d).split(sep).filter(Boolean).map((s) => s + '/').join(''));
    }
  };
  parcourir(DIST);
  return liste.filter((p) => RETENUE.test(p));
}

function infos(chemin) {
  const html = readFileSync(join(DIST, chemin, 'index.html'), 'utf8');
  const h1 = texte(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');
  const tag = texte(html.match(/<p class="tag"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '').replace(/\s*·\s*module en construction$/, '');
  return { h1, tag };
}

const police = (p) => pathToFileURL(join(racine, 'node_modules', p)).href;
const gabarit = ({ h1, tag }) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face { font-family: Bricolage; src: url(${police('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2')}); font-weight: 200 800; }
@font-face { font-family: Atkinson; src: url(${police('@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2')}); font-weight: 200 800; }
@font-face { font-family: Pixel; src: url(${police('@fontsource/silkscreen/files/silkscreen-latin-400-normal.woff2')}); }
html, body { margin: 0; width: 1200px; height: 630px; }
body { background-color: #f5f7ff; color: #141a3a; font-family: Atkinson; box-sizing: border-box; padding: 64px 70px; position: relative;
  background-image: linear-gradient(rgba(43,79,216,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(43,79,216,.08) 1px, transparent 1px),
    linear-gradient(rgba(43,79,216,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(43,79,216,.08) 1px, transparent 1px);
  background-size: 30px 30px, 30px 30px, 150px 150px, 150px 150px; display: flex; flex-direction: column; }
.tag { font-family: Pixel; color: #c62853; font-size: 26px; margin: 0; max-width: 820px; }
h1 { font-family: Bricolage; font-weight: 800; font-size: ${h1.length > 60 ? 62 : h1.length > 38 ? 74 : 88}px; line-height: 1.02; margin: 22px 0 0; letter-spacing: -1px; max-width: 760px; }
.pied { margin-top: auto; display: flex; align-items: center; gap: 18px; }
.marque { font-family: Bricolage; font-weight: 800; font-size: 34px; }
.du { font-family: Pixel; font-weight: 400; font-size: 20px; padding: 0 6px; background: #ffd23f; border: 3px solid #141a3a; border-radius: 6px; vertical-align: 5px; }
.url { font-family: Pixel; font-size: 22px; padding: 5px 12px; border: 3px solid #141a3a; border-radius: 10px; background: #fff; box-shadow: 5px 5px 0 #141a3a; }
svg { position: absolute; right: 40px; top: 150px; width: 300px; height: 300px; }
</style></head><body>
<p class="tag">// ${echapper(tag || 'Les rouages du net')}</p>
<h1>${echapper(h1)}</h1>
<div class="pied"><span class="marque">Les rouages <span class="du">du</span> net</span><span class="url">rouages.net</span></div>
<svg viewBox="-60 -60 120 120">
  <path transform="translate(-8 8) scale(3.6)" d="${traceRouage(10)}" fill-rule="evenodd" fill="#2b4fd8" stroke="#141a3a" stroke-width=".5"/>
  <path transform="translate(32 -30) scale(2)" d="${traceRouage(8)}" fill-rule="evenodd" fill="#c62853" stroke="#141a3a" stroke-width=".7"/>
  <path d="M-48 -44 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffd23f" stroke="#141a3a" stroke-width="1"/>
</svg></body></html>`;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!existsSync(DIST)) throw new Error('Construis le site d’abord : npm run build');
  mkdirSync(SORTIE, { recursive: true });
  const navigateur = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const fichier = join(tmpdir(), 'rouages-og-page.html');
  let n = 0;
  for (const chemin of pages()) {
    const i = infos(chemin);
    if (!i.h1) continue;
    writeFileSync(fichier, gabarit(i));
    await page.goto(pathToFileURL(fichier).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    // PNG en palette : texte net, fichier léger (environ 30 ko).
    const brut = await page.screenshot({ type: 'png' });
    await sharp(brut).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(join(SORTIE, `${nomImage(chemin)}.png`));
    n++;
  }
  await navigateur.close();
  rmSync(fichier, { force: true });
  console.log(`${n} images écrites dans public/og/pages/`);
}
