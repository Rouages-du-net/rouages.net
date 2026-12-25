import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { erreurs, largeur, lectureContinue } from './outils';

// Bandeau des parcours guidés (src/components/BandeauParcours.astro) : il
// n'apparaît que sur un module ouvert avec ?parcours=<id>, au début et à la fin
// de la halte, et mène à la halte suivante. Les pages /parcours/ elles-mêmes
// sont auditées avec toutes les autres (pages.spec.ts, accessibilite.spec.ts).

test('sans parcours dans l’adresse, aucun bandeau', async ({ page }) => {
  await page.goto('/modules/se-proteger/');
  await expect(page.locator('.bandeau-parcours:visible')).toHaveCount(0);
});

test('un parcours inconnu ne casse rien', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/se-proteger/?parcours=inconnu');
  await expect(page.locator('.bandeau-parcours:visible')).toHaveCount(0);
  expect(err).toEqual([]);
});

test('le bandeau suit la halte et mène à la suivante', async ({ page }) => {
  const err = erreurs(page);
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/modules/se-proteger/?parcours=se-proteger#mot-de-passe');
  const bandeau = page.locator('#mot-de-passe .bandeau-parcours');
  await expect(bandeau).toBeVisible();
  await expect(bandeau).toContainText('Parcours « Se protéger en ligne » · halte 1 sur 5');
  // La fin de la halte (étape « arnaques ») porte le même bandeau.
  await expect(page.locator('#arnaques .bandeau-parcours')).toHaveCount(1);
  expect(await largeur(page)).toBeLessThanOrEqual(375);
  await bandeau.locator('.bp-suite a').click();
  await expect(page).toHaveURL(/\/modules\/courriel\/\?parcours=se-proteger#preuves$/);
  await expect(page.locator('#preuves .bandeau-parcours')).toContainText('halte 2 sur 5');
  // Retour dans le module se-proteger, à une autre halte du même parcours.
  await page.locator('#preuves .bandeau-parcours .bp-suite a').click();
  await expect(page.locator('#qui-voit .bandeau-parcours')).toContainText('halte 3 sur 5');
  expect(err).toEqual([]);
});

test('module entier : bandeau en haut et avant les sources, dernière halte', async ({ page }) => {
  await page.goto('/modules/entree-a-la-page/?parcours=du-transistor-a-la-page');
  await expect(page.locator('main > .bandeau-parcours')).toContainText('halte 5 sur 5');
  await expect(page.locator('#bilan > .bandeau-parcours')).toContainText('Revenir au parcours');
});

for (const theme of ['light', 'dark'] as const) {
  test(`bandeau accessible (${theme === 'light' ? 'clair' : 'sombre'})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await lectureContinue(page);
    await page.goto('/modules/bases/?parcours=du-transistor-a-la-page');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.bandeau-parcours:visible')).toHaveCount(2);
    const { violations } = await new AxeBuilder({ page })
      .include('.bandeau-parcours')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
}
