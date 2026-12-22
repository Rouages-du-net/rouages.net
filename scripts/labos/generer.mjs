#!/usr/bin/env node
/**
 * Génère les « labos » : chaque animation des modules, seule sur sa page
 * (/labos/<module>-<ancre>/), pour la classe ou le vidéoprojecteur.
 *
 * Tout est lu dans les modules (src/pages/modules/*.astro), rien n'est écrit
 * à la main :
 *   - src/data/labos.ts : la liste des labos (étape, titre, consigne recopiée
 *     du slot « observer » de l'étape) ;
 *   - src/pages/labos/<module>-[cle].astro : une route par module, qui importe
 *     les animations du module et affiche celle du labo demandé.
 *
 * Pourquoi une route par module et non une seule route [id].astro ? Astro
 * rassemble le CSS de tous les composants qu'une route importe : une route
 * unique ferait porter à chaque labo le CSS des ~180 animations (240 Ko).
 * Avec une route par module, chaque labo ne charge que le CSS de son module,
 * comme le module lui-même.
 *
 *   node scripts/labos/generer.mjs
 *
 * À relancer après tout changement d'une animation, d'un slot « observer »
 * ou d'un titre d'étape : tests/unit/labos.test.ts signale les fichiers périmés.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RACINE = fileURLToPath(new URL('../../', import.meta.url));
const MODULES = 'src/pages/modules';
export const DONNEES = 'src/data/labos.ts';
export const ROUTES = 'src/pages/labos';

/**
 * Animations placées hors du slot « animation » d'une étape (dans un encart) :
 * elles n'ont pas de consigne « À observer ». Leur consigne est le paragraphe
 * du module qui les précède immédiatement ; leur titre est donné ici.
 */
const TITRES_HORS_SLOT = {
  Carte1982: "L'internet en février 1982",
};

/**
 * Animations des modules sans labo, avec la raison (affichée par le test et
 * dans la documentation). Vide : toutes les animations ont leur labo.
 */
export const EXCLUSIONS = [];

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Za-z])(\d)/g, '$1-$2').toLowerCase();
const espaces = (s) => s.replace(/\s+/g, ' ').trim();
const texte = (html) => espaces(html.replace(/<[^>]+>/g, ''));

/** Imports d'un module : nom → { chemin, defaut }. */
function lireImports(src) {
  const imports = new Map();
  for (const m of src.matchAll(/^import\s+(\w+)\s+from\s+'([^']+)';?$/gm)) imports.set(m[1], { chemin: m[2], defaut: true });
  for (const m of src.matchAll(/^import\s+(?:type\s+)?\{([^}]+)\}\s+from\s+'([^']+)';?$/gm)) {
    for (const n of m[1].split(',').map((x) => x.trim().replace(/^type\s+/, '')).filter(Boolean)) {
      const [nom, alias] = n.split(/\s+as\s+/);
      imports.set(alias ?? nom, { chemin: m[2], defaut: false, nom });
    }
  }
  return imports;
}

/** Contenu de l'élément `<tag …>` ouvert à `debut` (balises de même nom équilibrées). */
function contenuEquilibre(src, debut, tag) {
  const ouverture = src.indexOf('>', debut) + 1;
  const re = new RegExp(`<(/?)${tag}\\b[^>]*?(/?)>`, 'g');
  re.lastIndex = ouverture;
  let profondeur = 1;
  for (let m; (m = re.exec(src)); ) {
    if (m[2] === '/') continue;
    profondeur += m[1] ? -1 : 1;
    if (profondeur === 0) return { interieur: src.slice(ouverture, m.index), fin: re.lastIndex };
  }
  throw new Error(`balise <${tag}> non fermée`);
}

/** L'élément qui porte `slot="nom"` dans le corps d'une étape. */
function slot(corps, nom) {
  const m = new RegExp(`<([A-Za-z][\\w-]*)\\b([^>]*?)\\sslot="${nom}"([^>]*?)(/?)>`).exec(corps);
  if (!m) return null;
  const attributs = espaces(`${m[2]} ${m[3]}`);
  if (m[4] === '/') return { tag: m[1], attributs, interieur: null, debut: m.index, fin: m.index + m[0].length };
  const { interieur, fin } = contenuEquilibre(corps, m.index, m[1]);
  return { tag: m[1], attributs, interieur, debut: m.index, fin };
}

/** Balises de composants (majuscule initiale) d'un fragment, avec leurs attributs. */
function composants(fragment) {
  return [...fragment.matchAll(/<([A-Z]\w*)\b([^>]*?)\/>/g)].map((m) => ({ nom: m[1], attributs: espaces(m[2]) }));
}

const estAnimation = (imp) => imp && /\/components\/(animations\/|FriseHistoire\.astro$)/.test(imp.chemin);

/** Lit un module et renvoie ses labos. */
export function labosDuModule(slug, src) {
  const imports = lireImports(src);
  const titreModule = texte(/<h1>([\s\S]*?)<\/h1>/.exec(src)?.[1] ?? '');
  if (!titreModule) throw new Error(`${slug} : pas de <h1>`);
  const labos = [];
  for (const e of src.matchAll(/<Etape\b([^>]*)>([\s\S]*?)<\/Etape>/g)) {
    const attr = (n) => new RegExp(`${n}=(?:"([^"]*)"|\\{(\\d+)\\})`).exec(e[1]);
    const ancre = attr('ancre')?.[1];
    const titre = attr('titre')?.[1];
    const numero = Number(attr('numero')?.[2]);
    const corps = e[2];
    const anim = slot(corps, 'animation');
    const vus = new Set();
    if (anim) {
      const liste = anim.interieur === null ? [{ nom: anim.tag, attributs: anim.attributs }] : composants(anim.interieur);
      const observer = slot(corps, 'observer');
      if (!observer?.interieur) throw new Error(`${slug}#${ancre} : animation sans slot « observer »`);
      const rendus = liste.filter((c) => estAnimation(imports.get(c.nom)));
      if (rendus.length === 0) throw new Error(`${slug}#${ancre} : slot « animation » sans composant d'animation`);
      if (rendus.length !== liste.length) throw new Error(`${slug}#${ancre} : slot « animation » avec d'autres éléments que des animations`);
      rendus.forEach((c) => vus.add(c.nom));
      labos.push({ cle: ancre, ancre, numero, titre, consigne: espaces(observer.interieur), composants: rendus });
    }
    // Animations placées ailleurs dans l'étape (dans un encart).
    for (const c of composants(corps)) {
      if (vus.has(c.nom) || !estAnimation(imports.get(c.nom))) continue;
      const titreHors = TITRES_HORS_SLOT[c.nom];
      if (!titreHors) throw new Error(`${slug}#${ancre} : <${c.nom}> hors du slot « animation » : ajouter son titre à TITRES_HORS_SLOT ou l'exclure`);
      const avant = corps.slice(0, corps.indexOf(`<${c.nom}`));
      const p = /<p>((?:(?!<p>)[\s\S])*?)<\/p>\s*$/.exec(avant);
      if (!p) throw new Error(`${slug}#${ancre} : <${c.nom}> n'est pas précédé d'un paragraphe qui puisse servir de consigne`);
      labos.push({ cle: `${ancre}-${kebab(c.nom)}`, ancre, numero, titre: titreHors, consigne: `<p>${espaces(p[1])}</p>`, composants: [c], horsSlot: true });
    }
  }
  return { slug, titreModule, imports, labos };
}

/** Lit tous les modules. */
export function lireModules(racine = RACINE) {
  return readdirSync(join(racine, MODULES))
    .filter((f) => f.endsWith('.astro'))
    .sort()
    .map((f) => labosDuModule(f.replace(/\.astro$/, ''), readFileSync(join(racine, MODULES, f), 'utf8')))
    .filter((m) => m.labos.length > 0);
}

const js = (v) => JSON.stringify(v, null, 2);

function fichierDonnees(modules) {
  const labos = modules.flatMap((m) => m.labos.map((l) => ({
    id: `${m.slug}-${l.cle}`,
    module: m.slug,
    cle: l.cle,
    ancre: l.ancre,
    numero: l.numero,
    titre: l.titre,
    consigne: l.consigne,
    composants: l.composants.map((c) => c.nom),
    ...(l.horsSlot ? { horsSlot: true } : {}),
  })));
  return `// Fichier généré par scripts/labos/generer.mjs depuis les modules : ne pas
// modifier à la main (relancer le script). Types et fonctions : src/lib/labos.ts.
import type { Labo } from '../lib/labos';

/** Titre (le <h1>) de chaque module qui a au moins un labo. */
export const TITRES_MODULES: Record<string, string> = ${js(Object.fromEntries(modules.map((m) => [m.slug, m.titreModule])))};

export const LABOS: Labo[] = ${js(labos)};
`;
}

function fichierRoute(m) {
  const besoins = new Map(); // chemin → { defaut, noms }
  const ajouter = (nom) => {
    const imp = m.imports.get(nom);
    if (!imp) throw new Error(`${m.slug} : ${nom} n'est pas importé par le module`);
    const e = besoins.get(imp.chemin) ?? { defaut: null, noms: new Set() };
    if (imp.defaut) e.defaut = nom; else e.noms.add(imp.nom === nom ? nom : `${imp.nom} as ${nom}`);
    besoins.set(imp.chemin, e);
  };
  for (const l of m.labos) for (const c of l.composants) {
    ajouter(c.nom);
    for (const x of c.attributs.matchAll(/\{([A-Za-z_]\w*)\}/g)) ajouter(x[1]);
  }
  const lignes = [...besoins].map(([chemin, e]) => e.defaut
    ? `import ${e.defaut} from '${chemin}';`
    : `import { ${[...e.noms].join(', ')} } from '${chemin}';`);
  const rendus = m.labos.map((l) => {
    const balises = l.composants.map((c) => `<${c.nom}${c.attributs ? ' ' + c.attributs : ''} />`);
    return `  {labo.cle === '${l.cle}' && ${balises.length > 1 ? `<>${balises.join('')}</>` : balises[0]}}`;
  });
  return `---
// Fichier généré par scripts/labos/generer.mjs depuis src/pages/modules/${m.slug}.astro :
// ne pas modifier à la main (relancer le script).
import Labo from '../../components/Labo.astro';
import { cheminsLabos, type Labo as DonneesLabo } from '../../lib/labos';
${lignes.join('\n')}

export const getStaticPaths = () => cheminsLabos('${m.slug}');
const { labo } = Astro.props as { labo: DonneesLabo };
---
<Labo labo={labo}>
${rendus.join('\n')}
</Labo>
`;
}

/** Tous les fichiers générés : chemin relatif → contenu. */
export function generer(racine = RACINE) {
  const modules = lireModules(racine);
  const fichiers = { [DONNEES]: fichierDonnees(modules) };
  for (const m of modules) fichiers[`${ROUTES}/${m.slug}-[cle].astro`] = fichierRoute(m);
  return fichiers;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const fichiers = generer();
  const dossier = join(RACINE, ROUTES);
  if (!existsSync(dossier)) mkdirSync(dossier, { recursive: true });
  // Routes de modules disparus.
  for (const f of readdirSync(dossier)) if (/-\[cle\]\.astro$/.test(f) && !fichiers[`${ROUTES}/${f}`]) rmSync(join(dossier, f));
  for (const [chemin, contenu] of Object.entries(fichiers)) writeFileSync(join(RACINE, chemin), contenu);
  const n = (fichiers[DONNEES].match(/"id":/g) ?? []).length;
  console.log(`${n} labos, ${Object.keys(fichiers).length - 1} routes de modules.`);
}
