import { expect, test } from '@playwright/test';

// Version imprimable d'un module : encarts ouverts, animations remplacées par
// leur version texte, navigation masquée, niveau choisi conservé, pied
// d'impression avec l'adresse et la licence.
test('un module s’imprime en entier, au niveau choisi', async ({ page }) => {
  await page.addInitScript(() => {
    try { localStorage.setItem('rouages-niveau', '2'); localStorage.setItem('rouages-lecture', 'ecrans'); } catch {}
  });
  await page.goto('/modules/adresses-ip/');
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
  const etat = await page.evaluate(() => {
    const visible = (e: Element) => getComputedStyle(e).display !== 'none';
    return {
      fermes: document.querySelectorAll('main details:not([open]):not(.reponse)').length,
      // Les réponses de « Teste-toi » restent repliées : la feuille sert d'exercice.
      reponses: document.querySelectorAll('main details.reponse:not([open])').length,
      scenes: [...document.querySelectorAll('.anim-scene')].filter(visible).length,
      replis: [...document.querySelectorAll('.anim-repli')].every(visible),
      ecransCaches: [...document.querySelectorAll('.ecran')].filter((e) => !visible(e)).length,
      entete: visible(document.querySelector('header.site')!),
      reglages: [...document.querySelectorAll('.reglages')].some(visible),
      pied: visible(document.querySelector('.pied-impression')!),
      niveau: document.documentElement.dataset.niveau,
    };
  });
  expect(etat).toMatchObject({ fermes: 0, reponses: 3, scenes: 0, replis: true, ecransCaches: 0, entete: false, reglages: false, pied: true, niveau: '2' });
  // Après l'impression, la page redevient telle qu'on l'avait laissée.
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({ media: 'screen' });
  expect(await page.locator('main details[open]').count()).toBe(0);
  await expect(page.locator('.pied-impression')).toBeHidden();
});
