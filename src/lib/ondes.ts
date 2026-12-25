// Calculs du module « Les ondes : Wi-Fi, 4G, 5G » (src/pages/modules/ondes.astro).
// Fonctions pures, testées par tests/unit/ondes.test.ts. Sources : docs/sources/ondes.md.
// Bilingue : les fonctions qui écrivent du texte prennent une langue (français
// par défaut). Seul le type Langue est importé de src/i18n (voir docs/TRADUCTION.md).
import type { Langue } from '../i18n/navigateur';

/** Vitesse de la lumière dans le vide, en m/s (valeur exacte du SI). */
export const C = 299_792_458;

/** Longueur d'onde (m) d'une onde de fréquence f (Hz) : λ = c / f. */
export const longueurOnde = (f: number) => C / f;

/**
 * Affaiblissement en espace libre (dB) entre deux antennes isotropes,
 * Recommandation UIT-R P.525-5, équation (6) : 32,4 + 20 log f(MHz) + 20 log d(km).
 */
export const affaiblissementLibre = (fMHz: number, dKm: number) => 32.4 + 20 * Math.log10(fMHz) + 20 * Math.log10(dKm);

/** Quelques services radio réels, pour l'animation « Onde ». */
export interface Service { cle: string; nom: string; nomEn: string; f: number }
export const SERVICES: Service[] = [
  { cle: 'fm', nom: 'Radio FM (100 MHz)', nomEn: 'FM radio (100 MHz)', f: 100e6 },
  { cle: '4g700', nom: '4G et 5G, bande 700 MHz', nomEn: '4G and 5G, 700 MHz band', f: 700e6 },
  { cle: 'wifi24', nom: 'Wi-Fi 2,4 GHz', nomEn: 'Wi-Fi 2.4 GHz', f: 2.437e9 },
  { cle: '5g35', nom: '5G, bande 3,5 GHz', nomEn: '5G, 3.5 GHz band', f: 3.5e9 },
  { cle: 'wifi5', nom: 'Wi-Fi 5 GHz', nomEn: 'Wi-Fi 5 GHz', f: 5.5e9 },
  { cle: 'wifi6', nom: 'Wi-Fi 6 GHz', nomEn: 'Wi-Fi 6 GHz', f: 6.2e9 },
  { cle: '5g26', nom: '5G, bande 26 GHz', nomEn: '5G, 26 GHz band', f: 26e9 },
];
/** Nom d'un service radio dans la langue demandée. */
export const nomService = (s: Service, langue: Langue = 'fr') => (langue === 'en' ? s.nomEn : s.nom);

// ---------------------------------------------------------------------------
// Hasard reproductible (pour que l'animation et les tests voient la même chose)

/** Générateur pseudo-aléatoire mulberry32 : renvoie une fonction qui donne des nombres dans [0, 1[. */
export function alea(graine: number): () => number {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tirage gaussien (moyenne 0, écart type 1), méthode de Box et Muller. */
export function gauss(r: () => number): number {
  const u = Math.max(r(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

// ---------------------------------------------------------------------------
// Modulation d'amplitude en quadrature (QAM)

export interface Point { i: number; q: number; bits: string }

/** Code de Gray sur n bits : deux voisins ne diffèrent que d'un bit. */
const gray = (k: number) => k ^ (k >> 1);

/**
 * Constellation carrée de M symboles (M = 4, 16, 64…), étiquetée en code de
 * Gray sur chaque axe, normalisée pour que la puissance moyenne vaille 1.
 */
export function constellation(m: number): Point[] {
  const cote = Math.round(Math.sqrt(m));
  if (cote * cote !== m || cote < 2) throw new Error(`QAM carrée seulement : ${m}`);
  const nb = Math.log2(cote);
  const niveaux = Array.from({ length: cote }, (_, k) => 2 * k - (cote - 1));
  const norme = Math.sqrt((2 * (m - 1)) / 3);
  const etiquette = (k: number) => gray(k).toString(2).padStart(nb, '0');
  const points: Point[] = [];
  for (let y = cote - 1; y >= 0; y--)
    for (let x = 0; x < cote; x++)
      points.push({ i: niveaux[x] / norme, q: niveaux[y] / norme, bits: etiquette(x) + etiquette(y) });
  return points;
}

export const bitsParSymbole = (m: number) => Math.log2(m);

/** Point de la constellation le plus proche (décision du récepteur). */
export function plusProche(points: Point[], i: number, q: number): Point {
  let meilleur = points[0];
  let d = Infinity;
  for (const p of points) {
    const e = (p.i - i) ** 2 + (p.q - q) ** 2;
    if (e < d) { d = e; meilleur = p; }
  }
  return meilleur;
}

export interface Symbole { envoye: Point; i: number; q: number; decode: Point; bitsFaux: number }

/**
 * Envoie `n` symboles tirés au hasard à travers un bruit gaussien d'écart type
 * `bruit` (sur chaque axe), puis les décode au plus proche.
 */
export function transmettre(m: number, bruit: number, n: number, graine = 1): Symbole[] {
  const points = constellation(m);
  const r = alea(graine);
  return Array.from({ length: n }, () => {
    const envoye = points[Math.floor(r() * points.length)];
    const i = envoye.i + bruit * gauss(r);
    const q = envoye.q + bruit * gauss(r);
    const decode = plusProche(points, i, q);
    const bitsFaux = [...envoye.bits].filter((b, k) => b !== decode.bits[k]).length;
    return { envoye, i, q, decode, bitsFaux };
  });
}

/** Rapport signal sur bruit (dB) pour une puissance de signal 1 et un bruit d'écart type σ par axe. */
export const snrDb = (bruit: number) => 10 * Math.log10(1 / (2 * bruit * bruit));

// ---------------------------------------------------------------------------
// Canaux Wi-Fi de la bande 2,4 GHz

/** Fréquence centrale (MHz) du canal n (1 à 13) : 2407 + 5n (norme IEEE 802.11, reprise par Linux). */
export const centreCanal = (n: number) => 2407 + 5 * n;

/** Largeur occupée par un canal Wi-Fi moderne (OFDM), en MHz. */
export const LARGEUR_CANAL = 20;

/** Recouvrement (MHz) de deux canaux de largeur `largeur` : 0 s'ils ne se chevauchent pas. */
export const recouvrement = (a: number, b: number, largeur = LARGEUR_CANAL) =>
  Math.max(0, largeur - Math.abs(centreCanal(a) - centreCanal(b)));

// ---------------------------------------------------------------------------
// « Écouter avant de parler » : accès au canal CSMA/CA (simplifié)

export interface Tour {
  /** Compteurs d'attente de chaque appareil au début du tour (en créneaux). */
  avant: number[];
  /** Créneaux de silence écoulés avant que quelqu'un parle. */
  attente: number;
  /** Appareils qui émettent en même temps (un seul : réussite ; plusieurs : collision). */
  emetteurs: number[];
  /** Fenêtre de contention de chaque appareil après le tour. */
  fenetres: number[];
}

export interface Simulation { tours: Tour[]; reussites: number[]; collisions: number; creneauxSilence: number; creneauxOccupes: number }

/** Paramètres : fenêtre de départ et maximale (en créneaux), durée d'une trame (en créneaux). */
export const CW_MIN = 16;
export const CW_MAX = 1024;
export const DUREE_TRAME = 10;

/**
 * Simule `nbTours` prises de parole de `n` appareils qui ont tous quelque chose
 * à envoyer. Chacun tire un compteur dans [0, fenêtre − 1] ; le canal libre,
 * tous décomptent ; celui qui atteint 0 émet. Si deux atteignent 0 ensemble,
 * collision : pas d'accusé de réception, ils doublent leur fenêtre et retirent.
 * Les autres gardent ce qui reste de leur compteur (ils l'ont « gelé »).
 */
export function simulerCsma(n: number, nbTours: number, graine = 7): Simulation {
  const r = alea(graine);
  const fenetre = Array(n).fill(CW_MIN);
  const tirer = (k: number) => Math.floor(r() * fenetre[k]);
  const compteur = fenetre.map((_, k) => tirer(k));
  const tours: Tour[] = [];
  const reussites = Array(n).fill(0);
  let collisions = 0, creneauxSilence = 0, creneauxOccupes = 0;
  for (let t = 0; t < nbTours; t++) {
    const avant = [...compteur];
    const attente = Math.min(...compteur);
    for (let k = 0; k < n; k++) compteur[k] -= attente;
    const emetteurs = compteur.flatMap((c, k) => (c === 0 ? [k] : []));
    creneauxSilence += attente;
    creneauxOccupes += DUREE_TRAME;
    if (emetteurs.length === 1) {
      const k = emetteurs[0];
      reussites[k]++;
      fenetre[k] = CW_MIN;
      compteur[k] = tirer(k);
    } else {
      collisions++;
      for (const k of emetteurs) {
        fenetre[k] = Math.min(CW_MAX, fenetre[k] * 2);
        compteur[k] = tirer(k);
      }
    }
    tours.push({ avant, attente, emetteurs, fenetres: [...fenetre] });
  }
  return { tours, reussites, collisions, creneauxSilence, creneauxOccupes };
}

/** Part du temps où le canal transporte une trame reçue sans collision. */
export function efficacite(s: Simulation): number {
  const utiles = s.reussites.reduce((a, b) => a + b, 0) * DUREE_TRAME;
  return utiles / (s.creneauxSilence + s.creneauxOccupes);
}

/** Part maximale du canal utilisée par ALOHA pur (Abramson, 1970) : 1 / (2e). */
export const ALOHA_MAX = 1 / (2 * Math.E);

// ---------------------------------------------------------------------------
// Cellules et passage d'une antenne à l'autre (modèle simplifié)

export interface Antenne { nom: string; x: number }

export const ANTENNES: Antenne[] = [
  { nom: 'A', x: 0 },
  { nom: 'B', x: 4 },
  { nom: 'C', x: 8 },
];

/** Puissance d'émission (dBm) et exposant d'affaiblissement (3,5 : milieu urbain, hypothèse du modèle). */
export const P_EMISSION = 46;
export const EXPOSANT = 3.5;
/** Distance (km) entre la route et la ligne des antennes. */
export const ECART_ROUTE = 0.3;
/** Marge (dB) qu'une voisine doit dépasser avant qu'on change d'antenne (hystérésis). */
export const MARGE = 3;

/**
 * Puissance reçue (dBm) à `dKm` d'une antenne émettant à fMHz : on part de
 * l'affaiblissement en espace libre à 1 km (UIT-R P.525), puis on le fait
 * croître de 10 × EXPOSANT dB par décade de distance au lieu de 20.
 */
export function puissanceRecue(fMHz: number, dKm: number): number {
  const d = Math.max(dKm, 0.01);
  return P_EMISSION - (affaiblissementLibre(fMHz, 1) + 10 * EXPOSANT * Math.log10(d));
}

export interface Position { x: number; niveaux: number[]; servie: number; bascule: boolean }

/**
 * Trajet d'un téléphone de x = 0 à x = 8 km, par pas de `pas` km, sur une route
 * qui passe à ECART_ROUTE km des antennes. Le réseau
 * bascule vers une voisine dès qu'elle dépasse l'antenne actuelle de MARGE dB.
 */
export function trajet(fMHz = 1800, pas = 0.5, antennes = ANTENNES): Position[] {
  const fin = antennes[antennes.length - 1].x;
  const positions: Position[] = [];
  let servie = 0;
  for (let k = 0; k * pas <= fin + 1e-9; k++) {
    const x = Math.round(k * pas * 100) / 100;
    const niveaux = antennes.map((a) => puissanceRecue(fMHz, Math.hypot(x - a.x, ECART_ROUTE)));
    const meilleure = niveaux.indexOf(Math.max(...niveaux));
    const bascule = meilleure !== servie && niveaux[meilleure] > niveaux[servie] + MARGE;
    if (bascule) servie = meilleure;
    positions.push({ x, niveaux, servie, bascule });
  }
  return positions;
}

/** Format français à `d` décimales. */
export const fr = (x: number, d = 0) => x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });

/** Nombre à `d` décimales dans le format de la langue (« 12,3 » ou « 12.3 »). */
export const nombre = (x: number, d = 0, langue: Langue = 'fr') =>
  x.toLocaleString(langue === 'en' ? 'en-GB' : 'fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });

/** Longueur d'onde lisible : « 12,3 cm », « 3 m », « 1,15 cm » (en anglais : « 12.3 cm »). */
export function lisibleLongueur(m: number, langue: Langue = 'fr'): string {
  if (m >= 1) return `${nombre(m, m < 10 ? 1 : 0, langue)} m`;
  const cm = m * 100;
  return `${nombre(cm, cm < 10 ? 2 : 1, langue)} cm`;
}
