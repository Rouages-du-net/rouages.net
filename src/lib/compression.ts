// Calculs du module « Faire tenir plus dans moins : la compression ».
// Tout est calculé pour de vrai, sur le texte ou l'image de l'animation ;
// les tailles en octets suivent des conventions simplifiées, dites dans le
// module (un caractère = un octet, une référence LZ77 = deux octets…).
// Testé par tests/unit/compression.test.ts. Sources : docs/sources/compression.md.

// --- Plages de répétitions (RLE) -------------------------------------------

export interface Plage { c: string; n: number }

/** Découpe un texte en plages de caractères identiques (« AAAB » → A×3, B×1). */
export function plages(texte: string): Plage[] {
  const res: Plage[] = [];
  for (const c of [...texte]) {
    const der = res[res.length - 1];
    if (der && der.c === c) der.n++;
    else res.push({ c, n: 1 });
  }
  return res;
}

/** Écriture compacte « 3A1B » ; un caractère et son compte par plage. */
export const ecrireRle = (p: Plage[]) => p.map((x) => `${x.n}${x.c}`).join('');

/** Taille RLE en octets : un octet de compte et un octet de caractère par plage (plages de 255 au plus). */
export const tailleRle = (p: Plage[]) => p.reduce((t, x) => t + 2 * Math.ceil(x.n / 255), 0);

export function decoderRle(p: Plage[]): string {
  return p.map((x) => x.c.repeat(x.n)).join('');
}

// --- Dictionnaire glissant (LZ77) -------------------------------------------

export type Jeton =
  | { type: 'lettre'; c: string; pos: number }
  | { type: 'ref'; recul: number; longueur: number; pos: number };

/**
 * Compression LZ77 gloutonne, à la manière de DEFLATE (RFC 1951) : à chaque
 * position, on cherche dans les `fenetre` caractères précédents la plus longue
 * répétition (au moins `min`, au plus `max` caractères, chevauchement permis).
 */
export function lz77(texte: string, fenetre = 32768, min = 3, max = 258): Jeton[] {
  const s = [...texte];
  const jetons: Jeton[] = [];
  let i = 0;
  while (i < s.length) {
    let meilleur = 0, recul = 0;
    for (let j = Math.max(0, i - fenetre); j < i; j++) {
      let l = 0;
      while (l < max && i + l < s.length && s[j + l] === s[i + l]) l++;
      // À longueur égale, on garde la répétition la plus proche (recul plus petit).
      if (l >= meilleur && l > 0) { meilleur = l; recul = i - j; }
    }
    if (meilleur >= min) {
      jetons.push({ type: 'ref', recul, longueur: meilleur, pos: i });
      i += meilleur;
    } else {
      jetons.push({ type: 'lettre', c: s[i], pos: i });
      i++;
    }
  }
  return jetons;
}

export function decoderLz77(jetons: Jeton[]): string {
  const s: string[] = [];
  for (const j of jetons) {
    if (j.type === 'lettre') s.push(j.c);
    else for (let k = 0; k < j.longueur; k++) s.push(s[s.length - j.recul]);
  }
  return s.join('');
}

/** Taille simplifiée : 1 octet par lettre, 2 octets par référence. */
export const tailleLz77 = (jetons: Jeton[]) => jetons.reduce((t, j) => t + (j.type === 'lettre' ? 1 : 2), 0);

// --- Codes de Huffman --------------------------------------------------------

export interface Noeud { poids: number; symbole?: string; gauche?: Noeud; droite?: Noeud; id: number }

/** Fréquence de chaque caractère, dans l'ordre de première apparition. */
export function frequences(texte: string): Map<string, number> {
  const f = new Map<string, number>();
  for (const c of [...texte]) f.set(c, (f.get(c) ?? 0) + 1);
  return f;
}

const plusLeger = (a: Noeud, b: Noeud) => a.poids - b.poids || a.id - b.id;

/**
 * Construction de Huffman (1952) pas à pas : on part d'une feuille par symbole
 * et l'on fusionne à chaque pas les deux arbres les plus légers. Renvoie la
 * forêt après chaque fusion (la première est la forêt de départ).
 * Égalités départagées par ordre de création, pour un résultat reproductible.
 */
export function etapesHuffman(f: Map<string, number>): Noeud[][] {
  let id = 0;
  let foret: Noeud[] = [...f].map(([symbole, poids]) => ({ symbole, poids, id: id++ }));
  const etapes = [foret.slice()];
  while (foret.length > 1) {
    const tri = foret.slice().sort(plusLeger);
    const [a, b] = tri;
    const n: Noeud = { poids: a.poids + b.poids, gauche: a, droite: b, id: id++ };
    foret = foret.filter((x) => x !== a && x !== b);
    foret.push(n);
    etapes.push(foret.slice());
  }
  return etapes;
}

/** Codes binaires lus sur l'arbre : 0 à gauche, 1 à droite (un seul symbole : « 0 »). */
export function codes(racine: Noeud): Map<string, string> {
  const res = new Map<string, string>();
  const visiter = (n: Noeud, prefixe: string) => {
    if (n.symbole !== undefined) res.set(n.symbole, prefixe || '0');
    else { visiter(n.gauche!, prefixe + '0'); visiter(n.droite!, prefixe + '1'); }
  };
  visiter(racine, '');
  return res;
}

/** Nombre total de bits du texte codé avec ces codes. */
export function bitsCodes(f: Map<string, number>, c: Map<string, string>): number {
  let t = 0;
  for (const [s, n] of f) t += n * c.get(s)!.length;
  return t;
}

/** Entropie de Shannon (1948) des fréquences, en bits par symbole. */
export function entropie(f: Map<string, number>): number {
  const total = [...f.values()].reduce((a, b) => a + b, 0);
  if (!total) return 0;
  let h = 0;
  for (const n of f.values()) { const p = n / total; h -= p * Math.log2(p); }
  return h;
}

// --- Le pigeonnier : on ne peut pas tout compresser --------------------------

/** Nombre de messages de exactement n bits, et de messages strictement plus courts (vide compris). */
export const messages = (n: number) => ({ deNBits: 2 ** n, plusCourts: 2 ** n - 1 });

/** Tous les messages de n bits, dans l'ordre (« 000 », « 001 »…). */
export const tousLesMessages = (n: number) =>
  n === 0 ? [''] : Array.from({ length: 2 ** n }, (_, i) => i.toString(2).padStart(n, '0'));

// --- Transformée en cosinus discrète (JPEG) ---------------------------------

/** Table de quantification de la luminance donnée en exemple par la norme JPEG (UIT-T T.81, annexe K). */
export const TABLE_LUMINANCE = [
  16, 11, 10, 16, 24, 40, 51, 61,
  12, 12, 14, 19, 26, 58, 60, 55,
  14, 13, 16, 24, 40, 57, 69, 56,
  14, 17, 22, 29, 51, 87, 80, 62,
  18, 22, 37, 56, 68, 109, 103, 77,
  24, 35, 55, 64, 81, 104, 113, 92,
  49, 64, 78, 87, 103, 121, 120, 101,
  72, 92, 95, 98, 112, 100, 103, 99,
];

/**
 * Table mise à l'échelle selon une « qualité » de 1 à 100, comme la
 * bibliothèque libjpeg (convention logicielle, absente de la norme) :
 * facteur 5000/q sous 50, 200 − 2q au-dessus ; valeurs bornées de 1 à 255.
 */
export function tableQualite(qualite: number): number[] {
  const q = Math.max(1, Math.min(100, Math.round(qualite)));
  const echelle = q < 50 ? Math.floor(5000 / q) : 200 - 2 * q;
  return TABLE_LUMINANCE.map((v) => Math.max(1, Math.min(255, Math.floor((v * echelle + 50) / 100))));
}

const C = (k: number) => (k === 0 ? Math.SQRT1_2 : 1);

/** DCT 8×8 directe (formule de T.81, A.3.3) sur 64 valeurs déjà centrées (−128). */
export function dct8(bloc: number[]): number[] {
  const res = new Array(64).fill(0);
  for (let v = 0; v < 8; v++)
    for (let u = 0; u < 8; u++) {
      let s = 0;
      for (let y = 0; y < 8; y++)
        for (let x = 0; x < 8; x++)
          s += bloc[y * 8 + x] * Math.cos(((2 * x + 1) * u * Math.PI) / 16) * Math.cos(((2 * y + 1) * v * Math.PI) / 16);
      res[v * 8 + u] = 0.25 * C(u) * C(v) * s;
    }
  return res;
}

/** DCT 8×8 inverse. */
export function idct8(coef: number[]): number[] {
  const res = new Array(64).fill(0);
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) {
      let s = 0;
      for (let v = 0; v < 8; v++)
        for (let u = 0; u < 8; u++)
          s += C(u) * C(v) * coef[v * 8 + u] * Math.cos(((2 * x + 1) * u * Math.PI) / 16) * Math.cos(((2 * y + 1) * v * Math.PI) / 16);
      res[y * 8 + x] = 0.25 * s;
    }
  return res;
}

/** Quantification : division par le pas, arrondi. C'est là, et seulement là, qu'on perd de l'information. */
export const quantifier = (coef: number[], table: number[]) => coef.map((c, i) => Math.round(c / table[i]));
export const dequantifier = (q: number[], table: number[]) => q.map((c, i) => c * table[i]);

/** Bloc 8×8 compressé puis décompressé (valeurs 0 à 255), et nombre de coefficients gardés (non nuls). */
export function passerEnJpeg(bloc: number[], qualite: number) {
  const table = tableQualite(qualite);
  const q = quantifier(dct8(bloc.map((p) => p - 128)), table);
  const retour = idct8(dequantifier(q, table)).map((p) => Math.max(0, Math.min(255, Math.round(p + 128))));
  return { q, retour, gardes: q.filter((c) => c !== 0).length };
}

// --- Vidéo : une image clé, puis des différences ----------------------------

/** Pixels qui changent d'une image à la suivante (indices). */
export function differences(a: number[], b: number[]): number[] {
  const d: number[] = [];
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i);
  return d;
}

/**
 * Petite scène de `n` images de l × h pixels : un décor fixe (sol, maison)
 * et une balle de 2 × 2 pixels qui avance de 2 pixels par image.
 * Valeurs : 0 ciel, 1 sol, 2 maison, 3 balle.
 */
export function scene(n = 8, l = 20, h = 12): number[][] {
  const fond = Array.from({ length: l * h }, (_, i) => {
    const x = i % l, y = Math.floor(i / l);
    if (y >= h - 3) return 1;
    if (x >= l - 6 && x < l - 2 && y >= h - 7) return 2;
    return 0;
  });
  return Array.from({ length: n }, (_, k) => {
    const img = fond.slice();
    const bx = 1 + 2 * k, by = h - 5;
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const x = bx + dx, y = by + dy;
      if (x < l) img[y * l + x] = 3;
    }
    return img;
  });
}

// --- Pourquoi compresser : tailles et durées ---------------------------------

/** Durée de transfert en secondes d'un fichier de `octets` à `mbps` mégabits par seconde. */
export const duree = (octets: number, mbps: number) => (octets * 8) / (mbps * 1e6);

/** « 1,2 Mo », « 830 o »… (unités décimales : 1 Mo = 1 000 000 octets). */
export function lisible(octets: number): string {
  const f = (x: number) => x.toLocaleString('fr-FR', { maximumFractionDigits: x < 10 ? 1 : 0 });
  if (octets >= 1e9) return `${f(octets / 1e9)} Go`;
  if (octets >= 1e6) return `${f(octets / 1e6)} Mo`;
  if (octets >= 1e3) return `${f(octets / 1e3)} ko`;
  return `${Math.round(octets)} o`;
}

/** « 3 min 12 s », « 0,4 s », « 12 ms ». */
export function lisibleDuree(s: number): string {
  if (s < 1) return `${Math.max(1, Math.round(s * 1000)).toLocaleString('fr-FR')} ms`;
  if (s < 60) return `${s.toLocaleString('fr-FR', { maximumFractionDigits: s < 10 ? 1 : 0 })} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`;
  return `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`;
}
