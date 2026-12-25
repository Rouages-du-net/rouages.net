#!/usr/bin/env node
/**
 * État de la relecture humaine, mesuré sur le site construit :
 *
 *   npm run build && npm run relecture:etat
 *
 * Pour chaque module (dist/modules/<slug>/index.html) : mots du texte visible
 * (tous niveaux, encarts, version texte des animations, réponses de
 * « Teste-toi » ; sans les sources), nombre d'animations et de sources.
 * Écrit src/data/relecture-etat.json (lu par la page /relecture/) et réécrit
 * le tableau « Par où commencer » de docs/relecture/README.md, entre les
 * marqueurs <!-- relecture:ordre:debut --> et <!-- relecture:ordre:fin -->.
 *
 * À relancer quand un module est ajouté ou nettement modifié :
 * tests/unit/relecture-etat.test.ts signale un module absent du fichier.
 * Calculs (cases, temps, ordre) : src/lib/relecture-etat.ts.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraireModule } from './extraire.mjs';
import { duree, lignesRelecture, rang, RANGS } from '../../src/lib/relecture-etat.ts';
import { FICHES_PROFS } from '../../src/data/profs.ts';
import { MODULES_RELUS } from '../../src/data/relecture.ts';

const racine = fileURLToPath(new URL('../../', import.meta.url));
const DIST = join(racine, 'dist/modules');
const JSON_ETAT = join(racine, 'src/data/relecture-etat.json');
const README = join(racine, 'docs/relecture/README.md');
const DEBUT = '<!-- relecture:ordre:debut -->';
const FIN = '<!-- relecture:ordre:fin -->';

if (!existsSync(DIST)) {
  console.error('dist/modules/ introuvable : lancer d’abord npm run build.');
  process.exit(1);
}

const slugs = readdirSync(join(racine, 'src/pages/modules'))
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
  const { titre, mots, animations, sources } = extraireModule(readFileSync(page, 'utf8'));
  modules[slug] = { titre, mots, animations, sources };
}
writeFileSync(JSON_ETAT, JSON.stringify({ modules }, null, 2) + '\n');

const grilles = Object.fromEntries(
  slugs.map((s) => [s, existsSync(join(racine, `docs/relecture/${s}.md`)) ? readFileSync(join(racine, `docs/relecture/${s}.md`), 'utf8') : null]),
);
const ordre = lignesRelecture(modules, grilles, FICHES_PROFS);
const cellule = (t) => String(t).replace(/\|/g, '\\|');
const totalMinutes = ordre.reduce((s, m) => s + m.minutes, 0);
const bloc = [
  DEBUT,
  '<!-- Généré par scripts/relecture/etat.mjs : ne pas modifier à la main. -->',
  '',
  ...RANGS.map((r) => `- **${r.numero}. ${r.titre}.** ${r.raison}`),
  '',
  `Temps total estimé : ${duree(totalMinutes)} pour ${ordre.length} modules.`,
  '',
  '| Ordre | Module | Rang | Temps estimé | Mots | Animations | Cases | Sources | Relu le |',
  '|---|---|---|---|---|---|---|---|---|',
  ...ordre.map((m, i) =>
    `| ${i + 1} | [${cellule(m.titre)}](${m.slug}.md) | ${rang(m).numero}. ${rang(m).titre} | ${duree(m.minutes)} | ${m.mots} | ${m.animations} | ${m.cases ? m.cases.total : '— (pas de grille)'} | ${m.sources} | ${MODULES_RELUS[m.slug] ?? '—'} |`,
  ),
  FIN,
].join('\n');

const readme = readFileSync(README, 'utf8');
const i = readme.indexOf(DEBUT);
const j = readme.indexOf(FIN);
if (i === -1 || j === -1) {
  console.error(`Marqueurs ${DEBUT} et ${FIN} absents de docs/relecture/README.md.`);
  process.exit(1);
}
writeFileSync(README, readme.slice(0, i) + bloc + readme.slice(j + FIN.length));
console.log(`${ordre.length} modules mesurés : src/data/relecture-etat.json et docs/relecture/README.md à jour (${duree(totalMinutes)} au total).`);
