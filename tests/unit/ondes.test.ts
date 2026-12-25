import { describe, expect, it } from 'vitest';
import {
  ALOHA_MAX, ANTENNES, CW_MAX, CW_MIN, MARGE, affaiblissementLibre, bitsParSymbole, centreCanal, constellation,
  efficacite, longueurOnde, recouvrement, simulerCsma, snrDb, trajet, transmettre,
} from '../../src/lib/ondes';

describe('onde', () => {
  it('donne les longueurs d’onde citées dans le module', () => {
    expect(longueurOnde(100e6)).toBeCloseTo(3, 1);
    expect(longueurOnde(2.4e9)).toBeCloseTo(0.125, 3);
    expect(longueurOnde(26e9)).toBeCloseTo(0.0115, 4);
  });
  it('suit la formule de l’UIT-R P.525 (espace libre)', () => {
    // 1 km, 1 000 MHz : 32,4 + 60 = 92,4 dB ; 10 fois la fréquence ajoute 20 dB.
    expect(affaiblissementLibre(1000, 1)).toBeCloseTo(92.4, 5);
    expect(affaiblissementLibre(10000, 1) - affaiblissementLibre(1000, 1)).toBeCloseTo(20, 5);
    expect(affaiblissementLibre(1000, 2) - affaiblissementLibre(1000, 1)).toBeCloseTo(6.02, 2);
  });
});

describe('constellation QAM', () => {
  it.each([4, 16, 64])('%i points, étiquettes distinctes, puissance moyenne 1', (m) => {
    const pts = constellation(m);
    expect(pts).toHaveLength(m);
    expect(new Set(pts.map((p) => p.bits)).size).toBe(m);
    expect(pts.every((p) => p.bits.length === bitsParSymbole(m))).toBe(true);
    const puissance = pts.reduce((t, p) => t + p.i * p.i + p.q * p.q, 0) / m;
    expect(puissance).toBeCloseTo(1, 10);
  });
  it('code de Gray : deux voisins ne diffèrent que d’un bit', () => {
    const pts = constellation(16);
    const pas = Math.min(...pts.flatMap((a) => pts.filter((b) => b !== a).map((b) => Math.hypot(a.i - b.i, a.q - b.q))));
    for (const a of pts) for (const b of pts) {
      if (Math.abs(Math.hypot(a.i - b.i, a.q - b.q) - pas) < 1e-9) {
        const diff = [...a.bits].filter((c, k) => c !== b.bits[k]).length;
        expect(diff).toBe(1);
      }
    }
  });
  it('refuse une constellation non carrée', () => {
    expect(() => constellation(8)).toThrow();
  });
  it('sans bruit, tout est bien décodé ; avec du bruit, la 64-QAM se trompe plus que la 4-QAM', () => {
    expect(transmettre(64, 0, 50).every((s) => s.decode === s.envoye)).toBe(true);
    const erreurs = (m: number) => transmettre(m, 0.14, 400, 3).filter((s) => s.decode !== s.envoye).length;
    expect(erreurs(4)).toBeLessThan(erreurs(16));
    expect(erreurs(16)).toBeLessThan(erreurs(64));
  });
  it('est reproductible (même graine, mêmes symboles)', () => {
    expect(transmettre(16, 0.1, 12, 3)).toEqual(transmettre(16, 0.1, 12, 3));
  });
  it('calcule le rapport signal sur bruit', () => {
    expect(snrDb(Math.sqrt(0.5))).toBeCloseTo(0, 10);
    expect(snrDb(0.1)).toBeCloseTo(16.99, 2);
  });
});

describe('canaux Wi-Fi 2,4 GHz', () => {
  it('place les canaux comme la norme (2 407 + 5n MHz)', () => {
    expect(centreCanal(1)).toBe(2412);
    expect(centreCanal(6)).toBe(2437);
    expect(centreCanal(13)).toBe(2472);
  });
  it('1, 6 et 11 ne se chevauchent pas ; 1 et 3 si', () => {
    expect(recouvrement(1, 6)).toBe(0);
    expect(recouvrement(6, 11)).toBe(0);
    expect(recouvrement(1, 3)).toBe(10);
    expect(recouvrement(4, 4)).toBe(20);
  });
});

describe('CSMA/CA simplifié', () => {
  it('chaque tour fait parler au moins un appareil, et les comptes tombent juste', () => {
    const s = simulerCsma(5, 200);
    expect(s.tours).toHaveLength(200);
    expect(s.tours.every((t) => t.emetteurs.length >= 1)).toBe(true);
    expect(s.reussites.reduce((a, b) => a + b, 0) + s.collisions).toBe(200);
  });
  it('double la fenêtre après une collision, sans dépasser le maximum', () => {
    const s = simulerCsma(8, 300);
    for (const t of s.tours) for (const f of t.fenetres) {
      expect(f).toBeGreaterThanOrEqual(CW_MIN);
      expect(f).toBeLessThanOrEqual(CW_MAX);
    }
    const collision = s.tours.find((t) => t.emetteurs.length > 1)!;
    for (const k of collision.emetteurs) expect(collision.fenetres[k]).toBeGreaterThan(CW_MIN);
  });
  it('plus d’appareils, c’est plus de collisions et une part plus petite pour chacun', () => {
    const deux = simulerCsma(2, 200), huit = simulerCsma(8, 200);
    expect(huit.collisions).toBeGreaterThan(deux.collisions);
    expect(Math.max(...huit.reussites)).toBeLessThan(Math.max(...deux.reussites));
    expect(efficacite(deux)).toBeGreaterThan(ALOHA_MAX);
  });
  it('ALOHA pur plafonne à 1/(2e), environ 18 %', () => {
    expect(ALOHA_MAX).toBeCloseTo(0.184, 3);
  });
});

describe('cellules et handover', () => {
  const pos = trajet();
  it('part de A et finit sur C, en passant par B', () => {
    expect(pos[0].servie).toBe(0);
    expect(pos.at(-1)!.servie).toBe(ANTENNES.length - 1);
    expect(pos.filter((p) => p.bascule).map((p) => p.servie)).toEqual([1, 2]);
  });
  it('ne bascule qu’avec une marge, donc après le milieu', () => {
    const premiere = pos.find((p) => p.bascule)!;
    expect(premiere.x).toBeGreaterThan(2);
    const avant = pos[pos.indexOf(premiere) - 1];
    expect(premiere.niveaux[1] - premiere.niveaux[0]).toBeGreaterThan(MARGE);
    expect(avant.niveaux[1] - avant.niveaux[0]).toBeLessThanOrEqual(MARGE);
  });
  it('donne des niveaux plausibles (entre −120 et −20 dBm)', () => {
    for (const p of pos) for (const n of p.niveaux) {
      expect(n).toBeLessThan(-20);
      expect(n).toBeGreaterThan(-120);
    }
  });
});
