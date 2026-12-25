import { describe, expect, it } from 'vitest';
import {
  TABLE_LUMINANCE, bitsCodes, codes, dct8, decoderLz77, decoderRle, differences, duree, ecrireRle, entropie,
  etapesHuffman, frequences, idct8, lisible, lz77, messages, passerEnJpeg, plages, scene, tableQualite,
  tailleLz77, tailleRle, tousLesMessages,
} from '../../src/lib/compression';

describe('plages (RLE)', () => {
  it('compte les répétitions et se décode à l’identique', () => {
    const p = plages('AAAAAAAABBBCCCCCCCCCC');
    expect(ecrireRle(p)).toBe('8A3B10C');
    expect(tailleRle(p)).toBe(6);
    expect(decoderRle(p)).toBe('AAAAAAAABBBCCCCCCCCCC');
  });
  it('code la ligne de fax du module en 5 plages', () => {
    const p = plages('B'.repeat(10) + 'N'.repeat(4) + 'B'.repeat(12) + 'N'.repeat(2) + 'B'.repeat(8));
    expect(ecrireRle(p)).toBe('10B4N12B2N8B');
    expect(tailleRle(p)).toBe(10);
  });
  it('double la taille d’un texte sans répétition', () => {
    expect(tailleRle(plages('banane'))).toBe(12);
  });
  it('coupe les plages au-delà de 255', () => {
    expect(tailleRle(plages('a'.repeat(300)))).toBe(4);
  });
});

describe('LZ77', () => {
  const phrases = [
    'un chasseur sachant chasser sait chasser sans son chien',
    'abababababab',
    'aaaaaaaaaa',
    'les rouages du net',
    'été, été, été !',
    '',
  ];
  for (const t of phrases) {
    it(`retrouve « ${t} » à l’identique`, () => expect(decoderLz77(lz77(t))).toBe(t));
  }
  it('trouve les répétitions, chevauchement compris', () => {
    const j = lz77('abababababab');
    expect(j.slice(0, 2).map((x) => x.type)).toEqual(['lettre', 'lettre']);
    expect(j[2]).toMatchObject({ type: 'ref', recul: 2, longueur: 10 });
    expect(tailleLz77(j)).toBe(4);
  });
  it('compresse le virelangue', () => {
    const t = 'un chasseur sachant chasser sait chasser sans son chien';
    const j = lz77(t);
    expect(j.some((x) => x.type === 'ref' && x.longueur >= 7)).toBe(true);
    expect(tailleLz77(j)).toBe(35);
    expect(j.filter((x) => x.type === 'ref').map((x) => x.type === 'ref' && [x.recul, x.longueur])).toEqual([[11, 3], [17, 7], [16, 4], [13, 12], [47, 4]]);
  });
});

describe('Huffman', () => {
  it('construit un code préfixe optimal sur l’exemple de Shannon (A ½, B ¼, C ⅛, D ⅛)', () => {
    const f = new Map([['A', 4], ['B', 2], ['C', 1], ['D', 1]]);
    const etapes = etapesHuffman(f);
    expect(etapes.length).toBe(4);
    const c = codes(etapes.at(-1)![0]);
    expect([...c.values()].map((x) => x.length).sort()).toEqual([1, 2, 3, 3]);
    expect(bitsCodes(f, c)).toBe(14); // 7/4 bit par symbole × 8
    expect(entropie(f)).toBeCloseTo(1.75, 10);
  });
  it('aucun code n’est le début d’un autre, et la moyenne reste au-dessus de l’entropie', () => {
    const t = 'abracadabra';
    const f = frequences(t);
    const c = codes(etapesHuffman(f).at(-1)![0]);
    const liste = [...c.values()];
    for (const a of liste) for (const b of liste) if (a !== b) expect(b.startsWith(a)).toBe(false);
    const moyenne = bitsCodes(f, c) / t.length;
    expect(moyenne).toBeGreaterThanOrEqual(entropie(f));
    expect(moyenne).toBeLessThan(entropie(f) + 1);
    expect(bitsCodes(f, c)).toBe(23);
  });
  it('un seul symbole : un bit par lettre', () => {
    const f = frequences('aaaa');
    expect(bitsCodes(f, codes(etapesHuffman(f).at(-1)![0]))).toBe(4);
    expect(entropie(f)).toBe(0);
  });
});

describe('pigeonnier', () => {
  it('il y a toujours un message de n bits de plus que de messages plus courts', () => {
    for (let n = 0; n <= 10; n++) {
      const m = messages(n);
      let plusCourts = 0;
      for (let k = 0; k < n; k++) plusCourts += 2 ** k;
      expect(m.plusCourts).toBe(plusCourts);
      expect(m.deNBits - m.plusCourts).toBe(1);
    }
    expect(tousLesMessages(3)).toEqual(['000', '001', '010', '011', '100', '101', '110', '111']);
  });
});

describe('JPEG', () => {
  it('reprend la table de la norme et la convention de qualité de libjpeg', () => {
    expect(TABLE_LUMINANCE.length).toBe(64);
    expect(tableQualite(50)).toEqual(TABLE_LUMINANCE);
    expect(tableQualite(100).every((v) => v === 1)).toBe(true);
    expect(tableQualite(1).every((v) => v === 255 || v > 200)).toBe(true);
    expect(tableQualite(75)[0]).toBe(8);
  });
  it('DCT puis DCT inverse redonne le bloc', () => {
    const bloc = Array.from({ length: 64 }, (_, i) => ((i * 37) % 255) - 128);
    const r = idct8(dct8(bloc));
    for (let i = 0; i < 64; i++) expect(r[i]).toBeCloseTo(bloc[i], 8);
  });
  it('un bloc uni ne garde qu’un coefficient', () => {
    const { gardes, retour } = passerEnJpeg(new Array(64).fill(200), 50);
    expect(gardes).toBe(1);
    for (const p of retour) expect(Math.abs(p - 200)).toBeLessThanOrEqual(8);
  });
  it('plus la qualité baisse, moins on garde de coefficients', () => {
    const bloc = Array.from({ length: 64 }, (_, i) => (i % 8) * 30 + ((i >> 3) % 2) * 20);
    const g = [95, 75, 50, 20, 5].map((q) => passerEnJpeg(bloc, q).gardes);
    for (let k = 1; k < g.length; k++) expect(g[k]).toBeLessThanOrEqual(g[k - 1]);
    expect(g[0]).toBeGreaterThan(g.at(-1)!);
  });
});

describe('vidéo', () => {
  it('seule la balle change d’une image à l’autre', () => {
    const s = scene();
    expect(s.length).toBe(8);
    const d = differences(s[0], s[1]);
    expect(d.length).toBeGreaterThan(0);
    expect(d.length).toBeLessThanOrEqual(8);
    expect(d.length).toBeLessThan(s[0].length / 10);
    // Repli du module : 240 + 7 × 8 = 296 pixels envoyés au lieu de 1 920.
    for (let k = 1; k < s.length; k++) expect(differences(s[k - 1], s[k]).length).toBe(8);
    expect(s[0].length).toBe(240);
  });
});

describe('tailles et durées', () => {
  it('convertit et calcule', () => {
    expect(duree(1e6, 8)).toBe(1);
    expect(lisible(31_752_000)).toBe('32 Mo');
    expect(lisible(2_500_000)).toBe('2,5 Mo');
    expect(lisible(830)).toBe('830 o');
  });
});
