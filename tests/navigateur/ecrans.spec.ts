import { expect, test } from '@playwright/test';
import { erreurs, pages } from './outils';

// Lecture « un écran par étape » (src/lib/ecrans.ts) : dans chaque module, le
// bouton « Étape suivante » mène bien à l'écran suivant, jusqu'au dernier, et
// chaque écran n'a qu'une seule barre Précédent / Suivant. Un élément
// d'animation qui porterait la classe .etape ou l'attribut data-ecran serait
// pris pour une étape : c'est ce que ce test attrape.
for (const url of pages().filter((u) => /^(\/en)?\/modules\/[^/]+\/$/.test(u))) {
  test(`${url} : Étape suivante, d'un bout à l'autre`, async ({ page }) => {
    await page.addInitScript(() => {
      try { localStorage.setItem('rouages-lecture', 'ecrans'); } catch { /* stockage indisponible */ }
    });
    const err = erreurs(page);
    await page.goto(url);
    const ecrans = page.locator('.ecran');
    const total = await ecrans.count();
    const ids = await ecrans.evaluateAll((es) => es.map((e) => e.id));
    expect(ids.every(Boolean), 'chaque écran a un id').toBe(true);
    for (let i = 0; i < total; i++) {
      expect(await ecrans.nth(i).locator(':scope > .ecran-nav').count(), `écran ${ids[i]} : une seule navigation`).toBe(1);
      expect(await ecrans.nth(i).locator('.ecran-nav').count(), `écran ${ids[i]} : pas de navigation imbriquée`).toBe(1);
    }
    for (let i = 0; i < total - 1; i++) {
      await page.locator('.ecran-actif > .ecran-nav a.suivant').click();
      await expect(page.locator('html')).toHaveAttribute('data-ecran-courant', String(i + 1));
      await expect(page).toHaveURL(new RegExp(`#${ids[i + 1]}$`));
    }
    expect(err).toEqual([]);
  });
}
