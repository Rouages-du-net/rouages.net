import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { lectureContinue, pages } from './outils';

// Audit automatique d'accessibilité (axe-core, règles WCAG 2.2 A et AA) de
// chaque page, encarts ouverts, en thème clair et en thème sombre. Un audit
// automatique ne remplace pas un test avec un lecteur d'écran, mais il bloque
// les régressions : contrastes, noms accessibles, cibles trop petites, ARIA.
for (const theme of ['light', 'dark'] as const) {
  test.describe(`accessibilité (${theme === 'light' ? 'clair' : 'sombre'})`, () => {
    test.use({ colorScheme: theme });
    for (const url of pages()) {
      test(url, async ({ page }) => {
        await lectureContinue(page);
        await page.goto(url);
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        const resume = violations.map((v) => `${v.id} (${v.impact}) : ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
        expect(resume, 'défauts d’accessibilité').toEqual([]);
      });
    }
  });
}
