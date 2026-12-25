import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { erreurs, largeur } from './outils';

// Quiz « Par où commencer ? » (/par-ou-commencer/, src/lib/orientation.ts) :
// rempli au clavier seulement. L'audit axe-core et la politique de sécurité
// du contenu passent sur la page avec les autres (accessibilite.spec.ts, csp.spec.ts) ;
// ici, l'audit porte en plus sur le résultat affiché.

test('le quiz se remplit au clavier et conseille un parcours et un niveau', async ({ page }) => {
  const err = erreurs(page);
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/par-ou-commencer/');
  await expect(page.locator('#resultat')).toBeHidden();
  // Question 1 : on entre dans le groupe, la flèche passe au choix suivant.
  await page.locator('input[name="motif"]').first().focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowDown'); // « Comprendre ce qu'on appelle l'IA »
  await expect(page.locator('input[name="motif"][value="ia"]')).toBeChecked();
  // Questions 2 à 5 : Tab passe au groupe suivant ; Espace coche le premier choix.
  for (const nom of ['ip', 'cadenas', 'apprendre', 'detail']) {
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(page.locator(`input[name="${nom}"][value="0"]`)).toBeChecked();
  }
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Voir mes conseils' })).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(page.locator('#resultat')).toBeVisible();
  await expect(page.locator('#resultat-titre')).toBeFocused();
  const conseils = page.locator('.conseils li:visible');
  await expect(conseils).toHaveCount(2);
  await expect(conseils.first().locator('a')).toHaveAttribute('href', '/parcours/ia-sans-mystere/');
  await expect(page.locator('#quiz-annonce')).toContainText('L\'IA sans mystère');
  await expect(page.locator('#niveau-conseille')).toHaveText('🟢 Découverte');
  // Rien n'est retenu tant qu'on n'a pas cliqué sur « Appliquer ».
  expect(await page.evaluate(() => localStorage.getItem('rouages-niveau'))).toBeNull();
  await page.locator('#appliquer-niveau').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#niveau-applique')).toContainText('C\'est fait');
  expect(await page.evaluate(() => localStorage.getItem('rouages-niveau'))).toBe('1');
  expect(await largeur(page)).toBeLessThanOrEqual(375);
  expect(err).toEqual([]);
});

test('le niveau appliqué est celui du sélecteur des modules', async ({ page }) => {
  await page.goto('/par-ou-commencer/');
  await page.locator('input[name="motif"][value="technique"]').check();
  for (const nom of ['ip', 'cadenas', 'apprendre', 'detail']) await page.locator(`input[name="${nom}"][value="2"]`).check();
  await page.getByRole('button', { name: 'Voir mes conseils' }).click();
  await expect(page.locator('#niveau-conseille')).toHaveText('🔴 Ingénieur');
  await page.getByRole('button', { name: 'Appliquer ce niveau' }).click();
  await page.goto('/modules/bases/');
  await expect(page.locator('html')).toHaveAttribute('data-niveau', '3');
  await expect(page.locator('.selecteur-niveau input[value="3"]').first()).toBeChecked();
});

test('sans JavaScript : pas de formulaire, tous les parcours avec leur public', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/par-ou-commencer/');
  await expect(page.locator('#quiz')).toBeHidden();
  const items = page.locator('#tous .liste li');
  expect(await items.count()).toBeGreaterThanOrEqual(6);
  await expect(items.first()).toContainText('Pour qui :');
  await expect(page.locator('#tous')).toContainText('Trois niveaux de lecture');
  await contexte.close();
});

for (const theme of ['light', 'dark'] as const) {
  test(`résultat accessible (${theme === 'light' ? 'clair' : 'sombre'})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto('/par-ou-commencer/');
    await page.locator('input[name="motif"][value="securite"]').check();
    await page.getByRole('button', { name: 'Voir mes conseils' }).click();
    await page.getByRole('button', { name: 'Appliquer ce niveau' }).click();
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
}
