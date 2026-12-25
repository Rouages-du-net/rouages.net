#!/usr/bin/env node
/**
 * Version à annoter de chaque module, pour la relecture humaine :
 *
 *   npm run build && npm run relecture:texte            (tous les modules)
 *   npm run relecture:texte -- linux bases               (quelques modules)
 *
 * Écrit relecture-texte/<slug>.md (dossier ignoré par git) : le texte visible
 * de tous les niveaux, les encarts dépliés, la version texte des animations,
 * les réponses de « Teste-toi », les sources avec leur adresse, puis la
 * grille docs/relecture/<slug>.md. Chaque paragraphe porte un repère §N, pour
 * écrire « §12 : … » dans un retour. Texte extrait du site construit par
 * scripts/relecture/extraire.mjs ; ordre conseillé : docs/relecture/README.md.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraireModule } from './extraire.mjs';
import { compterCases, duree, minutesRelecture } from '../../src/lib/relecture-etat.ts';

const racine = fileURLToPath(new URL('../../', import.meta.url));
const DIST = join(racine, 'dist/modules');
const SORTIE = join(racine, 'relecture-texte');

if (!existsSync(DIST)) {
  console.error('dist/modules/ introuvable : lancer d’abord npm run build.');
  process.exit(1);
}

/** Le document Markdown d'un module, paragraphes numérotés. */
function documentRelecture(slug, html, grille) {
  const m = extraireModule(html);
  const cases = grille ? compterCases(grille) : null;
  const lignes = [
    `# Relecture : ${m.titre}`,
    '',
    `- Page : https://rouages.net/modules/${slug}/`,
    `- Grille : docs/relecture/${slug}.md${cases ? ` (${cases.cochees} cases cochées sur ${cases.total})` : ' (pas encore de grille)'}`,
    `- Temps estimé : ${duree(minutesRelecture(m.mots, m.animations))} (${m.mots} mots, ${m.animations} animation${m.animations > 1 ? 's' : ''}, ${m.sources} sources)`,
    '- Repères : chaque paragraphe commence par §N ; écrire « §N : … » dans un retour.',
    '- Niveaux : 🟢 Découverte, 🟡 Curieux, 🔴 Ingénieur. Les animations sont remplacées par leur version texte (la version sans JavaScript) : les jouer aussi dans la page.',
    '',
  ];
  let n = 0;
  for (const b of m.blocs) {
    if (b.type === 'titre') {
      if (b.niveau === 1) continue;
      lignes.push(`${'#'.repeat(Math.min(b.niveau, 4))} ${b.texte}`, '');
    } else {
      lignes.push(`§${++n} ${b.texte}`, '');
    }
  }
  lignes.push('---', '', `# Grille de relecture (docs/relecture/${slug}.md)`, '');
  lignes.push(grille ? grille.replace(/^# .*\n+/, '').trimEnd() : 'Pas encore de grille pour ce module.');
  return lignes.join('\n') + '\n';
}

const demandes = process.argv.slice(2);
const slugs = (demandes.length ? demandes : readdirSync(DIST)).filter((s) => existsSync(join(DIST, s, 'index.html'))).sort();
if (demandes.length && slugs.length !== demandes.length) {
  console.error(`Module inconnu parmi : ${demandes.join(', ')}`);
  process.exit(1);
}
mkdirSync(SORTIE, { recursive: true });
for (const slug of slugs) {
  const fichierGrille = join(racine, `docs/relecture/${slug}.md`);
  const grille = existsSync(fichierGrille) ? readFileSync(fichierGrille, 'utf8') : null;
  writeFileSync(join(SORTIE, `${slug}.md`), documentRelecture(slug, readFileSync(join(DIST, slug, 'index.html'), 'utf8'), grille));
}
console.log(`${slugs.length} module${slugs.length > 1 ? 's' : ''} écrit${slugs.length > 1 ? 's' : ''} dans relecture-texte/.`);
