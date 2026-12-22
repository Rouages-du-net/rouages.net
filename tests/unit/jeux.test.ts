import { describe, expect, it } from 'vitest';
import {
  ARRIVEE, DEPART, PANNE_NIVEAU_3, RESEAU, acheminer, coutMinimal, dijkstra, lienEntre, prochainsSauts, recevoir, routeursMinimum, tableRoutage,
} from '../../src/lib/routeur';
import {
  CLAIR_CESAR, CLAIR_VIGENERE, CLE_CESAR, CLE_VIGENERE, IC_FRANCAIS, IC_HASARD, bitsDifferents, bloc16, blocAES, casserVigenere, colonnes,
  decalageProbable, depuisHex, hex, icMoyen, indiceCoincidence, longueurProbable, vigenere,
} from '../../src/lib/casse-le-code';
import { cesar, cleProbable } from '../../src/lib/securite';
import { MESSAGES, XOR, entrainer, frontiere, zonePositive, nombreErreurs, pasApprentissage, sortie, xorDeuxCouches } from '../../src/lib/neurone';

describe('le routeur', () => {
  it('calcule les plus courts chemins (Dijkstra)', () => {
    const { dist } = dijkstra(RESEAU, 'A');
    expect(Object.fromEntries(dist)).toEqual({ A: 0, B: 1, C: 2, D: 2, E: 3, F: 5 });
  });
  it('en déduit la table de routage d’un routeur', () => {
    const t = tableRoutage(RESEAU, 'A');
    expect(t.find((e) => e.destination === 'F')).toEqual({ destination: 'F', suivant: 'B', cout: 5 });
    expect(t.find((e) => e.destination === 'A')).toEqual({ destination: 'A', suivant: null, cout: 0 });
  });
  it('achemine saut par saut et baisse le TTL à chaque routeur', () => {
    const t = acheminer(RESEAU, prochainsSauts(RESEAU, ARRIVEE), DEPART, ARRIVEE, 64);
    expect(t).toEqual({ chemin: ['A', 'B', 'D', 'E', 'F'], ttls: [63, 62, 61, 60, 59], issue: 'arrive', cout: 5 });
  });
  it('le chemin le moins coûteux n’est pas celui qui a le moins de routeurs', () => {
    expect(routeursMinimum(RESEAU, 'A', 'F')).toBe(4);
    expect(acheminer(RESEAU, prochainsSauts(RESEAU, ARRIVEE), DEPART, ARRIVEE, 5).issue).toBe('ttl');
  });
  it('détruit un paquet qui tourne en boucle grâce au TTL', () => {
    const t = acheminer(RESEAU, { A: 'B', B: 'A' }, 'A', 'F', 64);
    expect(t.issue).toBe('ttl');
    expect(t.chemin).toHaveLength(64);
    expect(t.ttls.at(-1)).toBe(0);
  });
  it('signale l’absence de route et les liens coupés', () => {
    expect(acheminer(RESEAU, {}, 'A', 'F', 64).issue).toBe('sans-route');
    const pannes = new Set([PANNE_NIVEAU_3]);
    expect(acheminer(RESEAU, prochainsSauts(RESEAU, 'F'), 'A', 'F', 64, pannes).issue).toBe('lien-coupe');
  });
  it('trouve un chemin alternatif après une panne', () => {
    const pannes = new Set([lienEntre(RESEAU, 'D', 'E')]);
    const t = acheminer(RESEAU, prochainsSauts(RESEAU, 'F', pannes), 'A', 'F', 64, pannes);
    expect(t.chemin).toEqual(['A', 'B', 'D', 'F']);
    expect(t.cout).toBe(9);
    expect(coutMinimal(RESEAU, 'A', 'F', pannes)).toBe(9);
    const isole = new Set([lienEntre(RESEAU, 'D', 'F'), lienEntre(RESEAU, 'E', 'F')]);
    expect(coutMinimal(RESEAU, 'A', 'F', isole)).toBe(Infinity);
    expect(prochainsSauts(RESEAU, 'F', isole).A).toBeNull();
  });
  it('routage à la main : recevoir un paquet', () => {
    expect(recevoir('B', 5, 'F')).toEqual({ ttl: 4, issue: null });
    expect(recevoir('F', 2, 'F')).toEqual({ ttl: 1, issue: 'arrive' });
    expect(recevoir('F', 1, 'F')).toEqual({ ttl: 0, issue: 'ttl' });
  });
});

describe('casse le code', () => {
  it('chiffre et déchiffre Vigenère', () => {
    // Exemple classique : ATTACKATDAWN avec la clé LEMON.
    expect(vigenere('ATTACK AT DAWN', 'LEMON')).toBe('LXFOPV EF RNHR');
    expect(vigenere(vigenere('Bonjour, ça va ?', 'CLE'), 'CLE', -1)).toBe('BONJOUR, CA VA ?');
    expect(vigenere('ABC', 'A')).toBe('ABC');
  });
  it('mesure l’indice de coïncidence', () => {
    expect(indiceCoincidence('AAAA')).toBe(1);
    expect(indiceCoincidence('ABCD')).toBe(0);
    expect(IC_FRANCAIS).toBeGreaterThan(0.07);
    expect(IC_HASARD).toBeCloseTo(0.0385, 4);
    expect(colonnes('ABCDE', 2)).toEqual(['ACE', 'BD']);
  });
  it('le niveau 1 se casse par les fréquences', () => {
    const chiffre = cesar(CLAIR_CESAR, CLE_CESAR);
    expect(cleProbable(chiffre)).toBe(CLE_CESAR);
    expect(decalageProbable(chiffre)).toBe(CLE_CESAR);
  });
  it('le niveau 2 se casse : longueur de clé puis colonnes', () => {
    const chiffre = vigenere(CLAIR_VIGENERE, CLE_VIGENERE);
    expect(longueurProbable(chiffre)).toBe(7);
    expect(icMoyen(chiffre, 7)).toBeGreaterThan(icMoyen(chiffre, 6));
    expect(casserVigenere(chiffre)).toBe(CLE_VIGENERE);
  });
  it('AES : vecteur de test de la norme FIPS 197 (annexe C.1)', async () => {
    const c = await blocAES(depuisHex('000102030405060708090a0b0c0d0e0f'), depuisHex('00112233445566778899aabbccddeeff'));
    expect(hex(c)).toBe('69c4e0d86a7b0430d8cdb78070b4c55a');
  });
  it('AES : une lettre changée brouille environ la moitié des bits', async () => {
    const cle = depuisHex('2b7e151628aed2a6abf7158809cf4f3c');
    const a = await blocAES(cle, bloc16('ATTAQUE A L AUBE'));
    const b = await blocAES(cle, bloc16('ATTAQUE A L AUBF'));
    const n = bitsDifferents(a, b);
    expect(n).toBeGreaterThan(40);
    expect(n).toBeLessThan(88);
    expect(bitsDifferents(new Uint8Array([0b1010]), new Uint8Array([0b0110]))).toBe(2);
    expect(bloc16('é')).toHaveLength(16);
  });
});

describe('entraîne ton neurone', () => {
  it('applique la règle d’apprentissage sur un exemple', () => {
    const r = pasApprentissage({ w1: 0, w2: 0, b: 0 }, { x: 0.5, y: 1, classe: 1 }, 0.1);
    expect(r.sortie).toBe(0);
    expect(r.erreur).toBe(1);
    expect(r.poids).toEqual({ w1: 0.05, w2: 0.1, b: 0.1 });
    expect(pasApprentissage({ w1: 1, w2: 1, b: 0 }, { x: 1, y: 1, classe: 1 }, 0.1).erreur).toBe(0);
  });
  it('apprend à séparer les deux nuages', () => {
    expect(nombreErreurs({ w1: 1, w2: 1, b: -1 }, MESSAGES)).toBe(0);
    const r = entrainer({ w1: 0, w2: 0, b: 0 }, MESSAGES, 0.1, 100);
    expect(r.converge).toBe(true);
    expect(nombreErreurs(r.poids, MESSAGES)).toBe(0);
  });
  it('un seul neurone ne sait pas faire XOR', () => {
    const r = entrainer({ w1: 0, w2: 0, b: 0 }, XOR, 0.1, 200);
    expect(r.converge).toBe(false);
    expect(r.passes).toBe(200);
    // Aucun réglage d'une grille fine ne classe les quatre points.
    for (let w1 = -3; w1 <= 3; w1 += 0.25)
      for (let w2 = -3; w2 <= 3; w2 += 0.25)
        for (let b = -3; b <= 3; b += 0.25) expect(nombreErreurs({ w1, w2, b }, XOR)).toBeGreaterThan(0);
  });
  it('deux couches suffisent', () => {
    for (const p of XOR) expect(xorDeuxCouches(p.x, p.y).sortie).toBe(p.classe);
    expect(sortie({ w1: 1, w2: 1, b: -1.5 }, 1, 1)).toBe(1);
  });
});

describe('frontière du neurone', () => {
  it('trace la frontière dans le carré', () => {
    expect(frontiere({ w1: 1, w2: 1, b: -1 })).toEqual([[0, 1], [1, 0]]);
    expect(frontiere({ w1: 1, w2: 1, b: 5 })).toBeNull();
  });
  it('donne la zone où le neurone répond 1', () => {
    expect(zonePositive({ w1: 1, w2: 1, b: -1 })).toHaveLength(3);
    expect(zonePositive({ w1: 0, w2: 0, b: 1 })).toHaveLength(4);
    expect(zonePositive({ w1: 0, w2: 0, b: -1 })).toHaveLength(0);
  });
});
