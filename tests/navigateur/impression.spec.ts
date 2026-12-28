import { expect, test } from '@playwright/test';
import { ACTIVITES } from '../../src/data/activites';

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

// Fiche d'activité de SNT : la feuille élève commence une nouvelle page, avec
// des lignes pour répondre ; navigation et sources de la page ne s'impriment pas
// (elles sont résumées dans la fiche) ; les liens internes affichent leur adresse.
test('une fiche d’activité s’imprime avec sa feuille élève, sans le corrigé', async ({ page }) => {
  await page.goto('/profs/client-serveur/activite/');
  await page.emulateMedia({ media: 'print' });
  const etat = await page.evaluate(() => {
    const visible = (e: Element | null) => !!e && getComputedStyle(e).display !== 'none';
    const lien = document.querySelector('.deroule a[href^="/labos/"]')!;
    return {
      entete: visible(document.querySelector('header.site')),
      sources: visible(document.querySelector('.sources')),
      saut: getComputedStyle(document.querySelector('.feuille-eleve')!).breakBefore,
      lignes: [...document.querySelectorAll('.feuille-eleve .lignes')].every(visible),
      adresse: getComputedStyle(lien, '::after').content,
      corrige: document.body.textContent!.includes('Réponse :'),
    };
  });
  expect(etat).toMatchObject({ entete: false, sources: false, saut: 'page', lignes: true, corrige: false });
  expect(etat.adresse).toContain('rouages.net');
});

// La feuille élève s'imprime sur une seule page A4, lignes de réponse et pied
// d'impression compris : on la photocopie pour la classe.
for (const { slug } of ACTIVITES) {
  test(`la feuille élève tient sur une page A4 : ${slug}`, async ({ page }) => {
    await page.goto(`/profs/${slug}/activite/`);
    // On n'imprime que la feuille : ce qui précède sort sur d'autres pages.
    await page.addStyleTag({
      content: '@media print { .activite > :not(.feuille-eleve) { display: none !important; } .feuille-eleve { break-before: auto !important; } }',
    });
    const pdf = await page.pdf({ preferCSSPageSize: true });
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? [];
    expect(pages.length).toBe(1);
  });
}
