import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { erreurs, lectureContinue, pages } from './outils';

// La politique de sécurité du contenu de public/.htaccess (envoyée par Apache,
// pas par le serveur de test) est appliquée ici à chaque page, en mode bloquant :
// aucune ressource refusée, aucune erreur. Un script ou une police venus
// d'ailleurs, ou un nouveau besoin (eval, iframe…), font échouer ce test.
const htaccess = readFileSync('public/.htaccess', 'utf8');
const politique = htaccess.match(/Header always set Content-Security-Policy(?:-Report-Only)? "([^"]+)"/)?.[1] ?? '';

test('la politique est déclarée dans public/.htaccess', () => {
  expect(politique).toContain("default-src 'self'");
});

test.describe('politique de sécurité du contenu', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/*', async (route) => {
      const reponse = await route.fetch();
      const entetes = reponse.headers();
      if ((entetes['content-type'] ?? '').includes('text/html')) entetes['content-security-policy'] = politique;
      await route.fulfill({ response: reponse, headers: entetes });
    });
  });

  for (const url of [...pages(), '/recherche/?q=dns', '/en/search/?q=dns']) {
    test(url, async ({ page }) => {
      await lectureContinue(page);
      const err = erreurs(page);
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      if (url.includes('?q=')) await expect(page.locator('.pagefind-ui__result, ol li').first()).toBeVisible();
      expect(err).toEqual([]);
    });
  }
});
