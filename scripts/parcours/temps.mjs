#!/usr/bin/env node
/**
 * Temps de lecture des modules pour les parcours guidés, mesuré sur le site
 * construit :
 *
 *   npm run build && npm run parcours:temps
 *
 * Avec `--en` (npm run parcours:temps:en), même mesure sur les traductions
 * anglaises (dist/en/modules/<slug>/, modules de src/pages/en/modules/) :
 * écrit src/data/en/parcours-temps.json, d'où les parcours anglais (/en/paths/)
 * tirent leurs durées et les titres anglais des étapes. Même vitesse de
 * lecture (200 mots par minute) : un texte anglais compte un peu moins de mots
 * que son original français, ses durées sont donc un peu plus courtes.
 *
 * Contrairement au temps de relecture (src/lib/relecture-etat.ts, qui compte
 * les trois niveaux, les encarts et la version texte des animations), on
 * mesure ici ce que lit un·e visiteur·se au niveau 🟢 : le texte commun et le
 * niveau découverte, sans les niveaux 🟡 et 🔴, sans les encarts repliés
 * (« Un peu d'histoire », réponses de « Teste-toi »…), sans la version texte
 * des animations (remplacée par l'animation elle-même) ni les sources.
 *
 * Pour chaque module (dist/modules/<slug>/index.html) : titre, mots et
 * animations de la page entière, puis de chaque étape (section portant
 * l'ancre de l'étape, bilan compris). Écrit src/data/parcours-temps.json, lu par
 * src/data/parcours.ts qui en tire la durée de chaque parcours.
 *
 * À relancer quand un module est ajouté ou nettement modifié :
 * tests/unit/parcours.test.ts signale un module ou une étape absents.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyser, blocs, compterMots, trouver, tous } from '../relecture/extraire.mjs';

const racine = fileURLToPath(new URL('../../', import.meta.url));
const EN = process.argv.includes('--en');
const DIST = join(racine, EN ? 'dist/en/modules' : 'dist/modules');
const SOURCES = join(racine, EN ? 'src/pages/en/modules' : 'src/pages/modules');
const JSON_TEMPS = join(racine, EN ? 'src/data/en/parcours-temps.json' : 'src/data/parcours-temps.json');

const classes = (n) => (n.attrs?.class ?? '').split(/\s+/).filter(Boolean);
const a = (n, c) => classes(n).includes(c);

// Ce qu'un·e visiteur·se au niveau 🟢 ne lit pas d'emblée.
const ecarte = (n) =>
  typeof n !== 'string' &&
  (a(n, 'niv-2') || a(n, 'niv-3') || n.tag === 'details' || a(n, 'anim-repli') || (n.tag === 'aside' && a(n, 'sources')));

/** Copie de l'arbre sans les parties écartées. */
function elaguer(n) {
  if (typeof n === 'string') return n;
  return { ...n, enfants: n.enfants.filter((e) => !ecarte(e)).map(elaguer) };
}

/** Mots du texte et nombre d'animations d'une partie de page (déjà élaguée). */
function mesurer(n) {
  // blocs() annonce chaque animation par un intertitre « Animation » : pas un texte à lire.
  const mots = blocs(n)
    .filter((b) => !b.sources && !(b.type === 'titre' && b.texte.startsWith('Animation')))
    .reduce((s, b) => s + compterMots(b.texte), 0);
  const zones = tous(n, (e) => a(e, 'animation'));
  const dansZone = (e) => zones.some((z) => trouver(z, (x) => x === e));
  const isolees = tous(n, (e) => a(e, 'anim') && !dansZone(e));
  return { mots, animations: zones.length + isolees.length };
}

export function tempsModule(html) {
  const arbre = analyser(html);
  const main = elaguer(trouver(arbre, (n) => n.tag === 'main') ?? arbre);
  const etapes = {};
  for (const s of tous(main, (n) => n.tag === 'section' && (a(n, 'etape') || n.attrs.id === 'bilan') && n.attrs.id)) {
    const titre = blocs(s).find((b) => b.type === 'titre')?.texte ?? '';
    etapes[s.attrs.id] = { titre, ...mesurer(s) };
  }
  const titre = blocs(main).find((b) => b.type === 'titre' && b.niveau === 1)?.texte ?? '';
  return { titre, ...mesurer(main), etapes };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (!existsSync(DIST)) {
    console.error(`${DIST} introuvable : lancer d’abord npm run build.`);
    process.exit(1);
  }
  const slugs = readdirSync(SOURCES)
    .filter((f) => f.endsWith('.astro'))
    .map((f) => f.replace(/\.astro$/, ''))
    .sort();
  const modules = {};
  for (const slug of slugs) {
    const page = join(DIST, slug, 'index.html');
    if (!existsSync(page)) {
      console.error(`${page} introuvable : relancer npm run build.`);
      process.exit(1);
    }
    modules[slug] = tempsModule(readFileSync(page, 'utf8'));
  }
  writeFileSync(JSON_TEMPS, JSON.stringify({ modules }, null, 2) + '\n');
  console.log(`${slugs.length} modules mesurés → ${JSON_TEMPS.replace(racine, '')}`);
}
