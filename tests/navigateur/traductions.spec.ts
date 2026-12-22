import { expect, test, type Page } from '@playwright/test';
import { erreurs, lectureContinue, pages } from './outils';

// Version anglaise (docs/TRADUCTION.md). Sur le site compilé :
// - chaque page /en/ est en anglais (lang="en") et a son équivalent français,
//   relié dans les deux sens par <link rel="alternate" hreflang> et par le lien
//   visible « Français » / « English » ;
// - les animations du module pilote parlent anglais (aucun libellé français
//   oublié dans un script) ;
// - la recherche anglaise ne renvoie que des pages anglaises.
// Les autres contrôles (accessibilité, 375 px, sans JavaScript, poids) passent
// sur les pages anglaises comme sur les autres : elles sont dans pages().

const PAGES_EN = pages().filter((u) => u.startsWith('/en/'));

/** Liens hreflang de la page affichée : { fr, en, 'x-default' }. */
const alternates = (page: Page) =>
  page.evaluate(() =>
    Object.fromEntries(
      [...document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')].map((l) => [l.hreflang, new URL(l.href).pathname]),
    ),
  );

test('il y a des pages anglaises', () => {
  expect(PAGES_EN).toEqual(expect.arrayContaining(['/en/', '/en/glossary/', '/en/modules/entree-a-la-page/', '/en/search/']));
});

for (const url of PAGES_EN) {
  test(`${url} : en anglais, avec son équivalent français et ses hreflang`, async ({ page }) => {
    await page.goto(url);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_GB');
    const alt = await alternates(page);
    expect(alt.en, 'hreflang en').toBe(url);
    expect(alt.fr, 'hreflang fr').toBeTruthy();
    expect(alt['x-default'], 'hreflang x-default').toBe(alt.fr);
    // Lien visible vers la version française.
    const lien = page.locator('header nav a[hreflang="fr"]');
    await expect(lien).toHaveText('Français');
    await expect(lien).toHaveAttribute('href', alt.fr);

    // Et dans l'autre sens.
    await page.goto(alt.fr);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    const retour = await alternates(page);
    expect(retour).toEqual(alt);
    await expect(page.locator('header nav a[hreflang="en"]')).toHaveAttribute('href', url);
  });
}

test('une page française sans traduction n’a ni hreflang ni lien « English »', async ({ page }) => {
  await page.goto('/modules/linux/');
  expect(await alternates(page)).toEqual({});
  await expect(page.locator('header nav a[hreflang="en"]')).toHaveCount(0);
});

test('module anglais : chaque animation parle anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/entree-a-la-page/');
  // Aucun mot français d'interface dans les scènes, les repères et la navigation.
  const FRANCAIS = /\b(Étape|Suivant|Précédent|Recommencer|requêtes|Mémoire|À retenir|À observer|Idées reçues|navigateur|serveur)\b/;

  // Étape 0 : barre d'adresse.
  const barre = page.locator('[data-barre]');
  await barre.locator('[data-exemple="sleeping cat"]').click();
  await expect(barre.locator('.decision')).toHaveText('🔎 Search');
  await barre.locator('[data-exemple="rouages.net"]').click();
  await expect(barre.locator('.decision')).toHaveText('🌐 Address');
  await expect(barre.locator('.explication')).toContainText('Next step: find the IP address of “rouages.net”');

  // Étape 1 : DNS.
  const dns = page.locator('[data-dns]');
  await expect(dns.locator('.message')).toHaveText('Press “Next” to send the question.');
  await dns.locator('[data-action="suivant"]').click();
  await expect(dns.locator('.message')).toContainText('Your browser → DNS resolver: “What is the address of rouages.net?”');

  // Étape 2 : box et NAT (légende du pas à pas commun, src/lib/pasapas.ts).
  const box = page.locator('[data-box]');
  await expect(box.locator('.anim-legende')).toContainText('Step 1 of 4: The computer sends a packet.');
  await box.locator('[data-action="suivant"]').click();
  await expect(box.locator('.anim-legende')).toContainText('Step 2 of 4: The box rewrites the sender');

  // Étape 3 : TCP.
  const tcp = page.locator('[data-tcp]');
  for (let i = 0; i < 5; i++) await tcp.locator('[data-action="suivant"]').click();
  await expect(tcp.locator('.texte-recu')).toHaveText('Readable so far: “Here is the page of rouages.net”');

  // Étape 4 : pots de peinture.
  const pots = page.locator('[data-pots]');
  for (let i = 0; i < 4; i++) await pots.locator('[data-action="suivant"]').click();
  await expect(pots.locator('.verdict')).toHaveText('✔ The two final colours are identical.');

  // Étape 5 : voyage des paquets.
  const voyage = page.locator('[data-voyage]');
  await voyage.locator('[data-action="envoyer"]').click();
  await expect(voyage.locator('.sauts li').last()).toContainText('arrived with a TTL of 61!', { timeout: 15_000 });

  // Étape 6 : serveur mutualisé.
  const casiers = page.locator('[data-casiers]');
  await casiers.locator('select[name="chemin"]').selectOption('/horaires/');
  await casiers.locator('button[type="submit"]').click();
  await expect(casiers.locator('.anim-legende')).toContainText('the server answers 404, “not found”', { timeout: 10_000 });

  // Étape 7 : compteur de requêtes.
  const compteur = page.locator('[data-compteur]');
  await compteur.locator('[data-action="mesurer"]').click();
  await expect(compteur.locator('.anim-legende')).toContainText('Measured just now:', { timeout: 15_000 });

  // Étape 8 : affichage.
  const rendu = page.locator('[data-rendu]');
  for (let i = 0; i < 3; i++) await rendu.locator('[data-action="suivant"]').click();
  await expect(rendu.locator('.etiquette-apercu')).toHaveText('Layout (boxes)');

  for (const zone of ['[data-barre]', '[data-dns]', '[data-box]', '[data-tcp]', '[data-pots]', '[data-voyage]', '[data-casiers]', '[data-compteur]', '[data-rendu]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi', '.sources']) {
    for (const texte of await page.locator(zone).allInnerTexts()) {
      // Les titres de sources en français sont des titres d'origine : on ne regarde que leurs libellés.
      const t = zone === '.sources' ? texte.replace(/[^\n]*\((in French|French version)[^\n]*/g, '') : texte;
      expect(t, `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  }
  expect(err).toEqual([]);
});

test('module anglais : sans JavaScript, les replis sont en anglais', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/en/modules/entree-a-la-page/');
  const replis = (await page.locator('.anim-repli, [data-dns] .texte-etapes, [data-pots] .texte-etapes, [data-voyage] .texte-etapes').allInnerTexts()).join('\n');
  expect(replis).toContain('When you type rouages.net');
  expect(replis).toContain('Empty memory');
  expect(replis).toContain('The computer (private address 192.168.1.10)');
  expect(replis).not.toMatch(/\b(navigateur|serveur|adresse privée|Mémoire vide)\b/);
  await contexte.close();
});

test('recherche anglaise : seulement des pages anglaises', async ({ page }) => {
  await page.goto('/en/search/?q=resolver');
  const liens = page.locator('[data-resultats] a.titre');
  await expect(liens.first()).toBeVisible({ timeout: 15_000 });
  for (const href of await liens.evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname))) expect(href).toMatch(/^\/en\//);
  await expect(page.locator('[data-etat]')).toContainText('for “resolver”');
});

test('recherche française : aucune page anglaise', async ({ page }) => {
  await page.goto('/recherche/?q=DNS');
  const liens = page.locator('[data-resultats] a.titre');
  await expect(liens.first()).toBeVisible({ timeout: 15_000 });
  for (const href of await liens.evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname))) expect(href).not.toMatch(/^\/en\//);
});
