import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { LABOS_ECHANTILLON, erreurs, largeur, pagesLabos } from './outils';

// Chaque labo (/labos/<id>/), une fois, à 375 px : l'animation marche hors de
// son module (pas d'erreur, scène affichée, pas de défilement horizontal, pas
// d'identifiant en double) et le lien vers son étape mène à une ancre qui
// existe. L'échantillon LABOS_ECHANTILLON passe en plus dans toutes les
// suites (axe-core, sans JavaScript, 1000 px).
const labos = pagesLabos();

test('les labos sont construits, échantillon compris', () => {
  expect(labos.length).toBeGreaterThan(150);
  for (const u of LABOS_ECHANTILLON) expect(labos, u).toContain(u);
});

for (const url of labos) {
  test(`labo ${url}`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    const err = erreurs(page);
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    expect(await largeur(page), 'défilement horizontal').toBeLessThanOrEqual(375);
    expect(await page.locator('.anim-repli:visible').count(), 'repli visible avec JavaScript').toBe(0);
    const doublons = await page.evaluate(() => {
      const vus = new Map<string, number>();
      document.querySelectorAll('[id]').forEach((e) => vus.set(e.id, (vus.get(e.id) ?? 0) + 1));
      return [...vus].filter(([, n]) => n > 1).map(([id]) => id);
    });
    expect(doublons, 'identifiants en double').toEqual([]);
    const lien = await page.getByRole('link', { name: 'Retrouver ce labo dans son module' }).getAttribute('href');
    const [chemin, ancre] = (lien ?? '').split('#');
    const fichier = `dist${chemin}index.html`;
    expect(existsSync(fichier), fichier).toBe(true);
    expect(readFileSync(fichier, 'utf8'), `ancre #${ancre}`).toContain(`id="${ancre}"`);
    expect(err).toEqual([]);
  });
}

test('labo : bouton plein écran', async ({ page }) => {
  await page.goto(LABOS_ECHANTILLON[0]);
  const bouton = page.getByRole('button', { name: 'Plein écran' });
  await expect(bouton).toBeVisible();
  await bouton.click();
  await expect(page.getByRole('button', { name: 'Quitter le plein écran' })).toBeVisible();
  expect(await page.evaluate(() => document.fullscreenElement?.hasAttribute('data-labo'))).toBe(true);
  await page.getByRole('button', { name: 'Quitter le plein écran' }).click();
  await expect(bouton).toBeVisible();
});
