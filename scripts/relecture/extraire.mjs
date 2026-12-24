// Texte d'un module tel qu'un·e relecteur·rice doit le lire, extrait de la page
// construite (dist/modules/<slug>/index.html) : tous les niveaux, encarts
// dépliés, équivalent texte des animations (.anim-repli), réponses de
// « Teste-toi », sources avec leur adresse. Les commandes (boutons, sélecteurs,
// scènes animées), les bulles du glossaire et ce qui est caché sans JavaScript
// (attribut hidden) sont écartés, comme dans la version imprimable
// (src/styles/impression.css).
//
// Sans dépendance : un petit analyseur HTML suffit pour le HTML produit par
// Astro. Utilisé par scripts/relecture/etat.mjs et scripts/relecture/texte.mjs.

const VIDES = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const BRUTS = new Set(['script', 'style', 'textarea', 'title']);
const ENTITES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', rsquo: '’', lsquo: '‘', laquo: '«', raquo: '»',
  hellip: '…', mdash: '—', ndash: '–', eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç', times: '×', rarr: '→', larr: '←',
};

export const decoder = (t) =>
  t
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITES[n] ?? m);

function attributs(source) {
  const a = {};
  for (const m of source.matchAll(/([^\s=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    a[m[1].toLowerCase()] = decoder(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return a;
}

/** Arbre minimal : { tag, attrs, enfants } pour un élément, chaîne pour un texte. */
export function analyser(html) {
  const racine = { tag: '#racine', attrs: {}, enfants: [] };
  const pile = [racine];
  const re = /<!--[\s\S]*?-->|<!\w[^>]*>|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+|</g;
  let m;
  while ((m = re.exec(html))) {
    const haut = pile[pile.length - 1];
    if (m[0].startsWith('<!')) continue;
    if (m[1]) {
      const tag = m[1].toLowerCase();
      const i = pile.map((n) => n.tag).lastIndexOf(tag);
      if (i > 0) pile.length = i;
    } else if (m[2]) {
      const tag = m[2].toLowerCase();
      const noeud = { tag, attrs: attributs(m[3]), enfants: [] };
      haut.enfants.push(noeud);
      if (BRUTS.has(tag)) {
        const fin = html.toLowerCase().indexOf(`</${tag}`, re.lastIndex);
        const stop = fin === -1 ? html.length : fin;
        noeud.enfants.push(html.slice(re.lastIndex, stop));
        re.lastIndex = fin === -1 ? html.length : html.indexOf('>', fin) + 1;
      } else if (!VIDES.has(tag) && !m[3].trim().endsWith('/')) {
        pile.push(noeud);
      }
    } else {
      haut.enfants.push(decoder(m[0]));
    }
  }
  return racine;
}

const classes = (n) => (n.attrs.class ?? '').split(/\s+/).filter(Boolean);
const a = (n, c) => classes(n).includes(c);
// Le bloc « Sources » du bas de page (composant Sources), pas une liste d'animation de même classe.
const estSources = (n) => n.tag === 'aside' && a(n, 'sources');

/** Premier élément (parcours en profondeur) qui vérifie le prédicat. */
export function trouver(n, pred) {
  if (typeof n === 'string') return null;
  if (pred(n)) return n;
  for (const e of n.enfants) {
    const r = trouver(e, pred);
    if (r) return r;
  }
  return null;
}

export function tous(n, pred, liste = []) {
  if (typeof n === 'string') return liste;
  if (pred(n)) liste.push(n);
  for (const e of n.enfants) tous(e, pred, liste);
  return liste;
}

// Écarté : outils de lecture, scènes animées (rejouées dans la page), bulles du glossaire.
const ECARTES_TAGS = new Set(['script', 'style', 'svg', 'button', 'template', 'form', 'nav', 'input', 'select', 'textarea', 'canvas', 'img', 'title', 'noscript']);
const ECARTES_CLASSES = [
  'visuellement-cache', 'bulle', 'reglages', 'frise', 'pour-profs', 'numero', 'tag', 'ecran-nav', 'clin-bulle', 'voir',
  'anim-scene', 'anim-commandes', 'anim-legende', 'pied-impression', 'selecteur-niveau', 'mode-lecture', 'agrafe',
];
function ecarte(n) {
  if (ECARTES_TAGS.has(n.tag)) return true;
  if ('hidden' in n.attrs || n.attrs['aria-hidden'] === 'true') return true;
  return ECARTES_CLASSES.some((c) => a(n, c));
}

const BLOCS = new Set(['p', 'li', 'dt', 'dd', 'figcaption', 'pre', 'blockquote', 'tr', 'caption', 'div', 'section', 'aside', 'article', 'details', 'ul', 'ol', 'dl', 'table', 'thead', 'tbody', 'figure', 'header', 'footer', 'fieldset', 'legend', 'label', 'main']);
const TITRES = { h1: 1, h2: 2, h3: 3, h4: 4, h5: 4, h6: 4 };

const propre = (t) => t.replace(/[\s\u00a0]+/g, (s) => (s.includes('\u00a0') && !/[\n\t ]/.test(s) ? '\u00a0' : ' ')).trim();

/**
 * Blocs de texte d'une partie de page, dans l'ordre :
 * { type: 'titre', niveau, texte } ou { type: 'para', texte, sources?: true }.
 */
export function blocs(noeud) {
  const sortie = [];
  let tampon = '';
  let dansSources = false;
  let prefixe = '';
  const vider = () => {
    const t = propre(tampon);
    tampon = '';
    if (t) sortie.push(dansSources ? { type: 'para', texte: t, sources: true } : { type: 'para', texte: t });
  };
  const titre = (niveau, texte) => {
    vider();
    const t = propre(prefixe ? `${prefixe} · ${texte}` : texte);
    prefixe = '';
    if (t) sortie.push({ type: 'titre', niveau, texte: t });
  };
  const texteDe = (n) => {
    const avant = sortie.length;
    const ancien = tampon;
    tampon = '';
    parcourir(n, true);
    const t = tampon;
    tampon = ancien;
    sortie.length = avant;
    return t;
  };

  function parcourir(n, enLigne = false) {
    if (typeof n === 'string') { tampon += n; return; }
    if (ecarte(n)) return;
    if (!enLigne) {
      if (n.tag in TITRES) { titre(TITRES[n.tag], texteDe({ ...n, tag: 'span' })); return; }
      if (a(n, 'etiquette') || a(n, 'etiquette-repere')) { titre(3, texteDe({ ...n, tag: 'span' })); return; }
      if (n.tag === 'summary') { titre(3, texteDe({ ...n, tag: 'span' })); return; }
      if (a(n, 'anim-repli')) { titre(3, 'Animation : version texte'); }
      else if (a(n, 'animation') && !trouver(n, (e) => a(e, 'anim-repli'))) { titre(3, 'Animation'); }
      if (estSources(n)) { vider(); dansSources = true; }
    }
    // Frise d'histoire : l'année d'un événement précède son titre.
    if (!enLigne && a(n, 'annee')) { prefixe = propre(texteDe({ ...n, tag: 'span' })); return; }
    const bloc = !enLigne && BLOCS.has(n.tag);
    // Une définition (dt, dd) tient en un paragraphe : « terme — définition ».
    if (bloc && n.tag !== 'dd') vider();
    if (n.tag === 'br') tampon += ' ';
    if ((n.tag === 'td' || n.tag === 'th') && propre(tampon)) tampon += ' | ';
    if (n.tag === 'code' || n.tag === 'kbd') tampon += '`';
    for (const e of n.enfants) parcourir(e, enLigne);
    if (n.tag === 'code' || n.tag === 'kbd') tampon += '`';
    if (n.tag === 'a' && /^https?:/.test(n.attrs.href ?? '')) tampon += ` <${n.attrs.href}>`;
    if (n.tag === 'dt' && !enLigne) tampon += ' — ';
    else if (bloc) vider();
    if (!enLigne && estSources(n)) dansSources = false;
  }

  parcourir(noeud);
  vider();
  // Les puces de code (`) vides laissées par un code écarté.
  return sortie
    .map((b) => ({ ...b, texte: b.texte.replace(/``/g, '').replace(/ ([,.])(?=\s|$)/g, '$1').trim() }))
    .filter((b) => b.texte);
}

const MOT = /[\p{L}\p{N}]+(?:[’'\-.,][\p{L}\p{N}]+)*/gu;
export const compterMots = (t) => (t.match(MOT) ?? []).length;

/**
 * Ce qu'il faut savoir d'un module pour le relire : titre, blocs de texte,
 * mots du texte visible (tous niveaux, sans les sources), animations, sources.
 */
export function extraireModule(html) {
  const arbre = analyser(html);
  const main = trouver(arbre, (n) => n.tag === 'main') ?? arbre;
  const liste = blocs(main);
  const h1 = liste.find((b) => b.type === 'titre' && b.niveau === 1);
  const mots = liste.filter((b) => !b.sources).reduce((s, b) => s + compterMots(b.texte), 0);
  // Une animation : la zone .animation d'une étape, ou un .anim placé ailleurs (encart, bilan).
  const zones = tous(main, (n) => a(n, 'animation'));
  const dansZone = (n) => zones.some((z) => trouver(z, (e) => e === n));
  const isolees = tous(main, (n) => a(n, 'anim') && !dansZone(n));
  const aside = trouver(main, (n) => estSources(n));
  const sources = aside ? tous(aside, (n) => n.tag === 'li').length : 0;
  return { titre: h1?.texte ?? '', blocs: liste, mots, animations: zones.length + isolees.length, sources };
}
