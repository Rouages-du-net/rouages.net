// Logique du jeu « Entraîne ton neurone » (/jeux/neurone/) : un perceptron à
// deux entrées (Rosenblatt, 1958), sa règle d'apprentissage, et sa limite :
// une seule frontière droite ne sépare pas le « ou exclusif » (XOR).
// Le neurone et la passe d'apprentissage viennent de src/lib/minilm.ts.

import { neurone, passePerceptron, type Point } from './minilm';

export type { Point };
export interface Poids {
  w1: number;
  w2: number;
  b: number;
}

export const sortie = (p: Poids, x: number, y: number) => neurone(p.w1, p.w2, p.b, x, y);

/** Nombre de points mal classés. */
export const nombreErreurs = (p: Poids, points: Point[]) => points.filter((q) => sortie(p, q.x, q.y) !== q.classe).length;

/**
 * Règle d'apprentissage du perceptron sur un seul exemple :
 * erreur = attendu − sortie (−1, 0 ou +1), puis
 * w1 += pas × erreur × x ; w2 += pas × erreur × y ; b += pas × erreur.
 */
export function pasApprentissage(p: Poids, q: Point, pas: number): { poids: Poids; sortie: 0 | 1; erreur: number } {
  const s = sortie(p, q.x, q.y);
  const erreur = q.classe - s;
  return {
    poids: { w1: p.w1 + pas * erreur * q.x, w2: p.w2 + pas * erreur * q.y, b: p.b + pas * erreur },
    sortie: s,
    erreur,
  };
}

/**
 * Répète des passes sur tous les exemples, au plus `maxPasses` fois (jamais
 * de boucle infinie : sur des données non séparables, la règle ne s'arrête
 * pas d'elle-même). S'arrête dès qu'une passe ne fait plus aucune erreur.
 */
export function entrainer(p: Poids, points: Point[], pas: number, maxPasses: number): { poids: Poids; passes: number; converge: boolean; erreurs: number[] } {
  let poids = { ...p };
  const erreurs: number[] = [];
  for (let i = 1; i <= maxPasses; i++) {
    const r = passePerceptron(poids, points, pas);
    poids = { w1: r.w1, w2: r.w2, b: r.b };
    erreurs.push(r.erreurs);
    if (r.erreurs === 0) return { poids, passes: i, converge: true, erreurs };
  }
  return { poids, passes: maxPasses, converge: nombreErreurs(poids, points) === 0, erreurs };
}

/** Le « ou exclusif » : 1 si exactement une des deux entrées vaut 1. */
export const XOR: Point[] = [
  { x: 0, y: 0, classe: 0 },
  { x: 0, y: 1, classe: 1 },
  { x: 1, y: 0, classe: 1 },
  { x: 1, y: 1, classe: 0 },
];

/**
 * XOR avec deux couches : un neurone « OU » et un neurone « ET » en couche
 * cachée, puis un neurone de sortie « OU mais pas ET ». Poids choisis à la
 * main (il en existe bien d'autres).
 */
export function xorDeuxCouches(x: number, y: number): { ou: 0 | 1; et: 0 | 1; sortie: 0 | 1 } {
  const ou = neurone(1, 1, -0.5, x, y);
  const et = neurone(1, 1, -1.5, x, y);
  return { ou, et, sortie: neurone(1, -2, -0.5, ou, et) };
}

/**
 * Deux nuages de messages : x = part de mots en MAJUSCULES, y = nombre de
 * liens (ramené entre 0 et 1). Données inventées pour le jeu.
 */
export const MESSAGES: Point[] = [
  { x: 0.05, y: 0.1, classe: 0 }, { x: 0.12, y: 0.25, classe: 0 }, { x: 0.2, y: 0.05, classe: 0 },
  { x: 0.08, y: 0.45, classe: 0 }, { x: 0.3, y: 0.2, classe: 0 }, { x: 0.25, y: 0.4, classe: 0 },
  { x: 0.4, y: 0.1, classe: 0 }, { x: 0.15, y: 0.6, classe: 0 }, { x: 0.45, y: 0.3, classe: 0 },
  { x: 0.7, y: 0.65, classe: 1 }, { x: 0.85, y: 0.5, classe: 1 }, { x: 0.6, y: 0.85, classe: 1 },
  { x: 0.9, y: 0.9, classe: 1 }, { x: 0.75, y: 0.35, classe: 1 }, { x: 0.5, y: 0.75, classe: 1 },
  { x: 0.95, y: 0.7, classe: 1 }, { x: 0.65, y: 0.55, classe: 1 }, { x: 0.35, y: 0.95, classe: 1 },
];

type XY = [number, number];

/** Segment de la frontière w1·x + w2·y + b = 0 dans le carré [0, 1]², ou null s'il n'y passe pas. */
export function frontiere(p: Poids): [XY, XY] | null {
  const pts: XY[] = [];
  const dedans = (v: number) => v >= -1e-9 && v <= 1 + 1e-9;
  if (Math.abs(p.w2) > 1e-9) for (const x of [0, 1]) { const y = -(p.w1 * x + p.b) / p.w2 + 0; if (dedans(y)) pts.push([x, y]); }
  if (Math.abs(p.w1) > 1e-9) for (const y of [0, 1]) { const x = -(p.w2 * y + p.b) / p.w1 + 0; if (dedans(x)) pts.push([x, y]); }
  const uniques = pts.filter((a, i) => pts.findIndex((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9) === i);
  return uniques.length >= 2 ? [uniques[0], uniques[1]] : null;
}

/** Polygone (dans [0, 1]²) où le neurone répond 1, sommets dans l'ordre. */
export function zonePositive(p: Poids): XY[] {
  const coins: XY[] = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const f = frontiere(p);
  const zone = [...coins.filter(([x, y]) => p.w1 * x + p.w2 * y + p.b > 0), ...(f ?? [])];
  const cx = zone.reduce((s, q) => s + q[0], 0) / (zone.length || 1);
  const cy = zone.reduce((s, q) => s + q[1], 0) / (zone.length || 1);
  return zone.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
}
