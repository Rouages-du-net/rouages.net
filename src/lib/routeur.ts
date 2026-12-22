// Logique du jeu « Le routeur » (/jeux/routeur/) : un petit réseau de
// routeurs, des liens qui tombent en panne, des tables de routage.
//
// Ce que le jeu montre, sans le masquer :
//   - chaque routeur ne décide que du prochain saut (RFC 1812) ;
//   - chaque routeur qui fait suivre un paquet baisse son TTL de 1, et le
//     détruit s'il tombe à 0 en renvoyant un message ICMP « Time Exceeded »
//     (RFC 791, RFC 792, RFC 1812 § 5.3.1) ;
//   - un protocole à état de liens (comme OSPF, RFC 2328) donne à chaque
//     routeur la carte entière ; chacun calcule l'arbre des plus courts
//     chemins (algorithme de Dijkstra) et en déduit sa table.
// Simplifications : une seule destination à la fois, pas de préfixes ni de
// « plus long préfixe », pas de partage de charge entre routes de même coût.

export interface Lien {
  a: string;
  b: string;
  /** Coût administratif du lien (en OSPF, le « coût de sortie » d'une interface). */
  cout: number;
}

export interface Reseau {
  routeurs: string[];
  liens: Lien[];
}

/** Indices des liens coupés. */
export type Pannes = ReadonlySet<number>;

/** Voisins joignables d'un routeur, avec le coût du lien. */
export function voisins(reseau: Reseau, r: string, pannes: Pannes = new Set()): { voisin: string; cout: number; lien: number }[] {
  const res: { voisin: string; cout: number; lien: number }[] = [];
  reseau.liens.forEach((l, i) => {
    if (pannes.has(i)) return;
    if (l.a === r) res.push({ voisin: l.b, cout: l.cout, lien: i });
    else if (l.b === r) res.push({ voisin: l.a, cout: l.cout, lien: i });
  });
  return res;
}

/** Indice du lien entre deux routeurs (en panne ou non), ou -1. */
export function lienEntre(reseau: Reseau, a: string, b: string): number {
  return reseau.liens.findIndex((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a));
}

/**
 * Algorithme de Dijkstra : coût du plus court chemin depuis `source` vers
 * chaque routeur, et prédécesseur sur ce chemin. Égalités départagées par
 * ordre alphabétique, pour un résultat reproductible.
 */
export function dijkstra(reseau: Reseau, source: string, pannes: Pannes = new Set()): { dist: Map<string, number>; prec: Map<string, string> } {
  const dist = new Map<string, number>(reseau.routeurs.map((r) => [r, Infinity]));
  const prec = new Map<string, string>();
  const faits = new Set<string>();
  dist.set(source, 0);
  for (;;) {
    let u: string | null = null;
    for (const r of [...reseau.routeurs].sort()) {
      if (!faits.has(r) && dist.get(r)! < Infinity && (u === null || dist.get(r)! < dist.get(u)!)) u = r;
    }
    if (u === null) break;
    faits.add(u);
    for (const { voisin, cout } of voisins(reseau, u, pannes)) {
      const d = dist.get(u)! + cout;
      if (d < dist.get(voisin)!) {
        dist.set(voisin, d);
        prec.set(voisin, u);
      }
    }
  }
  return { dist, prec };
}

export interface Entree {
  destination: string;
  /** Prochain saut ; null si la destination est le routeur lui-même ou injoignable. */
  suivant: string | null;
  cout: number;
}

/** Table de routage d'un routeur, déduite de son arbre des plus courts chemins. */
export function tableRoutage(reseau: Reseau, r: string, pannes: Pannes = new Set()): Entree[] {
  const { dist, prec } = dijkstra(reseau, r, pannes);
  return reseau.routeurs.map((destination) => {
    const cout = dist.get(destination)!;
    if (destination === r || cout === Infinity) return { destination, suivant: null, cout };
    let n = destination;
    while (prec.get(n) !== r) n = prec.get(n)!;
    return { destination, suivant: n, cout };
  });
}

/** Prochain saut de chaque routeur vers `dest`, comme le calculerait un protocole à état de liens. */
export function prochainsSauts(reseau: Reseau, dest: string, pannes: Pannes = new Set()): Record<string, string | null> {
  return Object.fromEntries(
    reseau.routeurs.map((r) => [r, tableRoutage(reseau, r, pannes).find((e) => e.destination === dest)!.suivant]),
  );
}

export type Issue = 'arrive' | 'ttl' | 'sans-route' | 'lien-coupe';

export interface Trajet {
  /** Routeurs traversés, dans l'ordre (le premier est celui de l'expéditeur). */
  chemin: string[];
  /** TTL après chaque routeur du chemin. */
  ttls: number[];
  issue: Issue;
  /** Somme des coûts des liens empruntés. */
  cout: number;
}

/**
 * Achemine un paquet de routeur en routeur en suivant `suivant` (le prochain
 * saut vers la destination choisi par chaque routeur). L'expéditeur envoie le
 * paquet au premier routeur avec un TTL de `ttl`. Chaque routeur qui doit le
 * faire suivre baisse le TTL de 1 et le détruit s'il tombe à 0 ; le routeur
 * de destination remet le paquet au serveur qui lui est relié (il le fait
 * suivre lui aussi, donc il baisse aussi le TTL). Le trajet est borné par le
 * TTL : une boucle ne tourne jamais à l'infini.
 */
export function acheminer(
  reseau: Reseau,
  suivant: Record<string, string | null | undefined>,
  depart: string,
  dest: string,
  ttl: number,
  pannes: Pannes = new Set(),
): Trajet {
  const chemin = [depart];
  const ttls: number[] = [];
  let t = ttl;
  let cout = 0;
  let r = depart;
  for (;;) {
    t -= 1;
    ttls.push(t);
    if (t <= 0) return { chemin, ttls, issue: 'ttl', cout };
    if (r === dest) return { chemin, ttls, issue: 'arrive', cout };
    const s = suivant[r];
    if (!s) return { chemin, ttls, issue: 'sans-route', cout };
    const i = lienEntre(reseau, r, s);
    if (i < 0 || pannes.has(i)) return { chemin, ttls, issue: 'lien-coupe', cout };
    cout += reseau.liens[i].cout;
    r = s;
    chemin.push(r);
  }
}

/** Coût minimal entre deux routeurs (Infinity s'il n'y a plus de route). */
export function coutMinimal(reseau: Reseau, de: string, a: string, pannes: Pannes = new Set()): number {
  return dijkstra(reseau, de, pannes).dist.get(a)!;
}

/** Nombre minimal de routeurs à traverser de `de` à `a` (en comptant les deux). */
export function routeursMinimum(reseau: Reseau, de: string, a: string, pannes: Pannes = new Set()): number {
  const unitaire: Reseau = { routeurs: reseau.routeurs, liens: reseau.liens.map((l) => ({ ...l, cout: 1 })) };
  return coutMinimal(unitaire, de, a, pannes) + 1;
}

// ——— Le réseau du jeu ———
// L'ordinateur du joueur ou de la joueuse est relié au routeur A, le serveur
// au routeur F. Coûts choisis pour que le chemin le moins coûteux ne soit
// pas celui qui a le moins de sauts, et qu'aucune égalité ne brouille le jeu.

export const RESEAU: Reseau = {
  routeurs: ['A', 'B', 'C', 'D', 'E', 'F'],
  liens: [
    { a: 'A', b: 'B', cout: 1 },
    { a: 'A', b: 'C', cout: 2 },
    { a: 'B', b: 'D', cout: 1 },
    { a: 'C', b: 'D', cout: 2 },
    { a: 'C', b: 'E', cout: 6 },
    { a: 'D', b: 'E', cout: 1 },
    { a: 'D', b: 'F', cout: 7 },
    { a: 'E', b: 'F', cout: 2 },
  ],
};

export const DEPART = 'A';
export const ARRIVEE = 'F';
/** Le lien qui tombe en panne au niveau 3 : D – E, sur la meilleure route. */
export const PANNE_NIVEAU_3 = lienEntre(RESEAU, 'D', 'E');

/**
 * Niveau 1, routage à la main : le routeur `r` reçoit le paquet avec un TTL
 * de `ttl`. Il le baisse de 1 ; à 0, il le détruit. S'il est le routeur de
 * destination, il le remet au serveur ; sinon il attend qu'on choisisse le
 * prochain saut.
 */
export function recevoir(r: string, ttl: number, dest: string): { ttl: number; issue: 'ttl' | 'arrive' | null } {
  const t = ttl - 1;
  if (t <= 0) return { ttl: t, issue: 'ttl' };
  return { ttl: t, issue: r === dest ? 'arrive' : null };
}
