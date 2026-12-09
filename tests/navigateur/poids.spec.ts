import { expect, test } from '@playwright/test';
// @ts-expect-error : module JavaScript sans types.
import { pagesHtml, poidsPage } from '../../scripts/poids/mesurer.mjs';

// Plafonds de poids (fichiers de dist/, avant compression gzip du serveur).
// Mesure : `node scripts/poids/mesurer.mjs`. Si un plafond saute, alléger
// (image plus petite, module découpé) plutôt que relever le plafond ; voir
// « Performance » dans docs/STACK.md.
const KO = 1024;
const PLAFONDS = {
  html: 260 * KO, // un module très long, glossaire compris
  css: 80 * KO,
  js: 100 * KO, // JavaScript chargé par la page, morceaux importés compris
  image: 350 * KO, // chaque image, dans sa plus grande variante
  total: 900 * KO, // HTML + CSS + JS + toutes les images (hors polices, en cache)
};

type Poids = { page: string; html: number; css: number; js: number; images: number; total: number; plusGrosseImage: { src: string; octets: number } };

test('chaque page reste sous les plafonds de poids', () => {
  const pages: Poids[] = pagesHtml().map(poidsPage);
  expect(pages.length).toBeGreaterThan(50);
  const ko = (o: number) => `${Math.round(o / KO)} Ko`;
  const depassements: string[] = [];
  for (const p of pages) {
    for (const k of ['html', 'css', 'js', 'total'] as const) {
      if (p[k] > PLAFONDS[k]) depassements.push(`${p.page} : ${k} ${ko(p[k])} > ${ko(PLAFONDS[k])}`);
    }
    if (p.plusGrosseImage.octets > PLAFONDS.image) {
      depassements.push(`${p.page} : image ${p.plusGrosseImage.src} ${ko(p.plusGrosseImage.octets)} > ${ko(PLAFONDS.image)}`);
    }
  }
  expect(depassements).toEqual([]);
});
