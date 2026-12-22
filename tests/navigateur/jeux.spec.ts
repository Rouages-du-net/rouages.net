import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { erreurs } from './outils';

// Les trois jeux maison, joués jusqu'au bout au clavier, puis audités par
// axe-core dans leur état final (panneaux et étapes révélés en cours de partie).

async function touches(page: Page, cible: Locator, touche: string, n: number) {
  await cible.focus();
  for (let i = 0; i < n; i++) await page.keyboard.press(touche);
}

test.use({ contextOptions: { reducedMotion: 'reduce' } });

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(violations.map((v) => `${v.id} : ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
}

test('le routeur : TTL, tables, panne', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/jeux/routeur/');
  const jeu = page.locator('[data-jeu-routeur]');
  const etat1 = jeu.locator('[data-etat1]');
  // Niveau 1 : la route la moins coûteuse compte un routeur de trop pour un TTL de 5.
  const passer = async (r: string, dernier = false) => {
    await jeu.getByRole('button', { name: `Vers ${r}` }).focus();
    await page.keyboard.press('Enter');
    if (!dernier) await expect(etat1).toContainText(`Tu es le routeur ${r}`);
  };
  await expect(etat1).toContainText('Tu es le routeur A');
  for (const r of ['B', 'D', 'E']) await passer(r);
  await passer('F', true);
  await expect(etat1).toContainText('Perdu');
  await expect(etat1).toContainText('Time Exceeded');
  await page.keyboard.press('Enter'); // « Renvoyer un paquet » a le focus
  await expect(etat1).toContainText('Tu es le routeur A');
  await expect(jeu.getByRole('button', { name: 'Vers B' })).toBeFocused();
  for (const r of ['C', 'E']) await passer(r);
  await passer('F', true);
  await expect(etat1).toContainText('Gagné');
  await expect(etat1).toContainText('TTL de 1');

  // Niveau 2 : une boucle, puis la bonne table.
  await jeu.getByRole('button', { name: 'Niveau 2' }).focus();
  await page.keyboard.press('Enter');
  const t2 = jeu.locator('[data-tables="2"]');
  await t2.locator('[data-routeur="A"]').selectOption('B');
  await t2.locator('[data-routeur="B"]').selectOption('A');
  await jeu.locator('[data-envoyer="2"]').click();
  await expect(jeu.locator('[data-etat2]')).toContainText('Boucle');
  for (const [r, v] of [['A', 'B'], ['B', 'D'], ['C', 'D'], ['D', 'E'], ['E', 'F']]) await t2.locator(`[data-routeur="${r}"]`).selectOption(v);
  await jeu.locator('[data-envoyer="2"]').focus();
  await page.keyboard.press('Enter');
  await expect(jeu.locator('[data-etat2]')).toContainText('Gagné');
  await expect(jeu.locator('[data-etat2]')).toContainText('coût 5');

  // Niveau 3 : la panne, puis le recalcul.
  await jeu.getByRole('button', { name: 'Niveau 3' }).click();
  await jeu.locator('[data-envoyer="3"]').click();
  await expect(jeu.locator('[data-etat3]')).toContainText('coupé');
  await jeu.locator('[data-protocole]').focus();
  await page.keyboard.press('Enter');
  await expect(jeu.locator('[data-table-a]')).toBeVisible();
  await jeu.locator('[data-envoyer="3"]').click();
  await expect(jeu.locator('[data-etat3]')).toContainText('Gagné');
  await expect(jeu.locator('[data-etat3]')).toContainText('coût 9');
  await audit(page);
  expect(err).toEqual([]);
});

test('casse le code : César, Vigenère, AES', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/jeux/casse-le-code/');
  const jeu = page.locator('[data-jeu-code]');
  await touches(page, jeu.locator('[data-curseur1]'), 'ArrowRight', 11);
  await expect(jeu.locator('[data-etat1]')).toContainText('Gagné');
  await expect(jeu.locator('[data-essai1]')).toContainText('RENDEZ-VOUS');

  await jeu.locator('[data-longueur="4"]').focus();
  await page.keyboard.press('Enter');
  await expect(jeu.locator('[data-etat2a]')).toContainText('hasard');
  await jeu.locator('[data-longueur="7"]').focus();
  await page.keyboard.press('Enter');
  await expect(jeu.locator('[data-etape-b]')).toBeVisible();
  const curseurs = jeu.locator('[data-curseurs2] input');
  const cle = 'BELLASO';
  for (let i = 0; i < cle.length; i++) await touches(page, curseurs.nth(i), 'ArrowRight', cle.charCodeAt(i) - 65);
  await expect(jeu.locator('[data-cle2]')).toHaveText('BELLASO');
  await expect(jeu.locator('[data-etat2b]')).toContainText('Gagné');

  await expect(jeu.locator('[data-aes1]')).toHaveText(/^[0-9a-f]{32}$/);
  await expect(jeu.locator('[data-etat3]')).toContainText('bits sur 128');
  await jeu.locator('[data-m2]').fill('ATTAQUE A L AUBE');
  await expect(jeu.locator('[data-etat3]')).toContainText('identiques');
  await audit(page);
  expect(err).toEqual([]);
});

test('entraîne ton neurone : à la main, apprentissage, XOR', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/jeux/neurone/');
  const n1 = page.locator('[data-niveau="1"]');
  await touches(page, n1.locator('[data-w="w1"]'), 'ArrowRight', 5);
  await touches(page, n1.locator('[data-w="w2"]'), 'ArrowRight', 15);
  await touches(page, n1.locator('[data-w="b"]'), 'ArrowLeft', 10);
  await expect(n1.locator('[data-legende]')).toContainText('Gagné');

  const n2 = page.locator('[data-niveau="2"]');
  await n2.locator('[data-action="exemple"]').focus();
  await page.keyboard.press('Enter');
  await expect(n2.locator('[data-calcul]')).toContainText('Exemple 1 sur 18');
  await n2.locator('[data-action="tout"]').focus();
  await page.keyboard.press('Enter');
  await expect(n2.locator('[data-legende]')).toContainText('Plus aucune erreur');

  const n3 = page.locator('[data-niveau="3"]');
  await n3.locator('[data-action="tout"]').focus();
  await page.keyboard.press('Enter');
  await expect(n3.locator('[data-legende]')).toContainText('100 passes, et toujours');
  await expect(n3.locator('table')).toContainText('Neurone OU');
  await audit(page);
  expect(err).toEqual([]);
});
