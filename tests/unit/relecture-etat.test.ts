import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  compterCases,
  duree,
  lignesRelecture,
  minutesRelecture,
  ordreRelecture,
  rang,
  statut,
  MODULE_PHARE,
} from '../../src/lib/relecture-etat';
import { compterMots, extraireModule } from '../../scripts/relecture/extraire.mjs';
import etat from '../../src/data/relecture-etat.json';

describe('comptage des cases d’une grille', () => {
  it('compte les cases cochées, à cocher et à trancher', () => {
    const md = [
      '# Relecture : test',
      '- Page : `src/pages/modules/test.astro`',
      '- [ ] **F1** · un fait. → Corrigé le 1/12/2026.',
      '- [x] **F2** · un fait vérifié.',
      '- [X] **F3** · coché en majuscule.',
      '  - [ ] **F4** · case en retrait. → À trancher : garder ?',
      '- [ ] **V1** · écart. → À trancher : non traité. → Décidé le 20/12/2026 (D9).',
      '- [] pas une case',
      'Texte qui parle de - [ ] au milieu d’une ligne.',
    ].join('\n');
    expect(compterCases(md)).toEqual({ cochees: 2, total: 5, aTrancher: 1 });
  });

  it('chaque grille de module se lit et compte au moins une case', () => {
    for (const f of readdirSync('src/pages/modules').filter((f) => f.endsWith('.astro'))) {
      const grille = readFileSync(`docs/relecture/${f.replace(/\.astro$/, '.md')}`, 'utf8');
      expect(compterCases(grille).total, f).toBeGreaterThan(0);
    }
  });

  it('statut : validé seulement si le module est dans MODULES_RELUS', () => {
    expect(statut({ cochees: 0, total: 10, aTrancher: 0 }, false)).toBe('a-relire');
    expect(statut({ cochees: 3, total: 10, aTrancher: 0 }, false)).toBe('en-cours');
    expect(statut({ cochees: 10, total: 10, aTrancher: 0 }, false)).toBe('en-cours');
    expect(statut({ cochees: 10, total: 10, aTrancher: 0 }, true)).toBe('valide');
  });
});

describe('temps de relecture estimé', () => {
  it('200 mots par minute, plus 2 minutes par animation, arrondi à la minute supérieure', () => {
    expect(minutesRelecture(2000, 0)).toBe(10);
    expect(minutesRelecture(2000, 3)).toBe(16);
    expect(minutesRelecture(2001, 0)).toBe(11);
    expect(minutesRelecture(0, 0)).toBe(0);
  });

  it('affiche une durée lisible', () => {
    expect(duree(45)).toBe('45 min');
    expect(duree(60)).toBe('1 h');
    expect(duree(65)).toBe('1 h 05');
    expect(duree(134)).toBe('2 h 14');
  });

  it('compte les mots du français', () => {
    expect(compterMots("L'IA d’aujourd’hui, c'est 70 000 personnes : peut-être 2,5 %.")).toBe(8);
  });
});

describe('extraction du texte d’un module', () => {
  const html = `<!doctype html><html><head><title>t</title><style>p{}</style></head><body>
    <main class="wrap">
      <p class="tag">Rubrique · module en construction</p>
      <h1>Un module</h1>
      <section class="etape" id="a">
        <header><span class="numero" aria-hidden="true">0</span><h2><span class="visuellement-cache">Étape 0 : </span>Première étape</h2></header>
        <div class="animation"><div class="anim">
          <div class="anim-repli"><p>Version texte de l'animation.</p></div>
          <div class="anim-scene" hidden><p class="anim-legende">Légende animée</p><button>Rejouer</button></div>
        </div></div>
        <div class="niveaux">
          <section class="niv niv-1"><p class="etiquette">🟢 Découverte</p><p>Un <span class="terme"><a href="/glossaire/#dns">DNS</a><span class="bulle" role="tooltip">définition</span></span> simple.</p></section>
          <section class="niv niv-3"><p class="etiquette">🔴 Ingénieur</p><p>Voir la <a href="https://www.rfc-editor.org/rfc/rfc1034">RFC 1034</a> &amp; <code>dig</code>.</p></section>
          <button type="button" class="tout-voir" hidden>Voir les trois niveaux</button>
        </div>
        <div class="encarts"><details class="encart"><summary><span aria-hidden="true">📜</span> Un peu d'histoire</summary><div class="contenu"><p>En 1983.</p></div></details></div>
        <dl><dt><code>/etc</code></dt><dd>La configuration.</dd></dl>
      </section>
      <aside class="sources"><h2>Sources</h2><ul>
        <li><span class="type">Source primaire</span> <a href="https://example.org/a">Titre A</a>, 2020</li>
        <li><span class="type">Presse</span> <a href="https://example.org/b">Titre B</a></li>
      </ul></aside>
      <aside class="pour-profs"><p>Vous enseignez ?</p></aside>
    </main></body></html>`;
  const m = extraireModule(html);
  const textes = m.blocs.map((b) => (b.type === 'titre' ? `${'#'.repeat(b.niveau)} ${b.texte}` : b.texte));

  it('garde tous les niveaux, les encarts et la version texte des animations', () => {
    expect(m.titre).toBe('Un module');
    expect(textes).toEqual([
      '# Un module',
      '## Première étape',
      '### Animation : version texte',
      "Version texte de l'animation.",
      '### 🟢 Découverte',
      'Un DNS simple.',
      '### 🔴 Ingénieur',
      'Voir la RFC 1034 <https://www.rfc-editor.org/rfc/rfc1034> & `dig`.',
      "### Un peu d'histoire",
      'En 1983.',
      '`/etc` — La configuration.',
      '## Sources',
      'Source primaire Titre A <https://example.org/a>, 2020',
      'Presse Titre B <https://example.org/b>',
    ]);
  });

  it('compte les mots hors sources, les animations et les sources', () => {
    const horsSources = m.blocs.filter((b) => !b.sources);
    expect(m.mots).toBe(horsSources.reduce((s, b) => s + compterMots(b.texte), 0));
    expect(m.blocs.filter((b) => b.sources)).toHaveLength(2);
    expect(m.animations).toBe(1);
    expect(m.sources).toBe(2);
  });
});

describe('ordre de relecture', () => {
  const module = (slug: string, minutes: number, snt = 0, programmes = snt) => ({ slug, minutes, snt, programmes });

  it('module phare, portes de l’accueil, SNT, autres programmes, puis le plus court', () => {
    const ordre = ordreRelecture([
      module('long', 50),
      module('court', 10),
      module('nsi', 30, 0, 2),
      module('snt-un', 20, 1),
      module('snt-trois', 40, 3),
      module('ia', 30),
      module(MODULE_PHARE, 47, 3),
    ]).map((m) => m.slug);
    expect(ordre).toEqual([MODULE_PHARE, 'ia', 'snt-trois', 'snt-un', 'nsi', 'court', 'long']);
    expect(rang(module('court', 10)).numero).toBe(5);
  });

  it('les mesures couvrent chaque module (sinon : npm run build && npm run relecture:etat)', () => {
    const modules = readdirSync('src/pages/modules').filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, '')).sort();
    expect(Object.keys(etat.modules).sort()).toEqual(modules);
    for (const [slug, m] of Object.entries(etat.modules)) {
      expect(m.mots, slug).toBeGreaterThan(500);
      expect(m.titre, slug).not.toBe('');
    }
  });

  it('le module phare passe en premier dans l’ordre réel', () => {
    const lignes = lignesRelecture(etat.modules, { [MODULE_PHARE]: '- [ ] a\n- [x] b' }, []);
    expect(lignes[0].slug).toBe(MODULE_PHARE);
    expect(lignes[0].cases).toEqual({ cochees: 1, total: 2, aTrancher: 0 });
    expect(lignes[1].cases).toBeNull();
  });
});
