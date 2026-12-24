import { expect, test, type Page } from '@playwright/test';
import { erreurs, lectureContinue, pages } from './outils';

// Version anglaise (docs/TRADUCTION.md). Sur le site compilé :
// - chaque page /en/ est en anglais (lang="en") et a son équivalent français,
//   relié dans les deux sens par <link rel="alternate" hreflang> et par le lien
//   visible « Français » / « English » ;
// - les animations des modules traduits parlent anglais (aucun libellé
//   français oublié dans un script) ;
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
  expect(PAGES_EN).toEqual(expect.arrayContaining(['/en/', '/en/glossary/', '/en/modules/entree-a-la-page/', '/en/modules/ordinateur/', '/en/search/']));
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

test('module anglais « How a computer works » : chaque animation parle anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/ordinateur/');
  await expect(page.locator('h1')).toHaveText('How a computer works');
  const FRANCAIS = /\b(Étape|Suivant|Précédent|Recommencer|octets?|caractères?|Somme|retenue|Mettre|Effacer|Adresse|Valeur|Écrire|Lire|tics?|Démarrer|Chercher|Décoder|Exécuter|CHARGE|AJOUTE|RANGE|SAUTE|case|Lampe|porte|Sortie|Défi|accumulateur|traduit|À retenir|À observer|Idées reçues)\b/;

  // Étape 0 : octet (départ 01000001 = 65 = « A »), puis encodage UTF-8.
  const octet = page.locator('[data-octet]');
  await expect(octet.locator('[data-caractere]')).toHaveText('“A”');
  await octet.locator('[data-poids="64"]').click();
  await expect(octet.locator('[data-caractere]')).toHaveText('(not printable in ASCII)');
  await octet.locator('[data-poids="1"]').click();
  await octet.locator('[data-poids="32"]').click();
  await expect(octet.locator('[data-caractere]')).toHaveText('a space');
  await expect(octet.locator('[data-total]')).toHaveText('4 characters, 5 bytes in UTF-8. The characters in colour take several bytes.');

  // Étape 1 : transistor.
  const transistor = page.locator('[data-transistor]');
  await expect(transistor.locator('.etat')).toContainText('No voltage on the gate');
  await transistor.locator('[data-grille]').click();
  await expect(transistor.locator('[data-grille]')).toHaveText('Turn off the gate voltage');
  await expect(transistor.locator('.etat')).toContainText('That’s a 1.');
  await expect(transistor.locator('.echelle')).toContainText('208,000,000,000');
  await expect(transistor.locator('.echelle')).toContainText('Laptop processor.');

  // Étape 2 : portes logiques et défi.
  const portes = page.locator('[data-portes]');
  await expect(portes.locator('.anim-legende')).toHaveText('AND gate, two inputs: on if A and B are both on. With A = 0 and B = 0, the lamp is off.');
  await portes.locator('[data-porte="non"]').click();
  await expect(portes.locator('[data-lampe]')).toHaveAttribute('aria-label', 'Lamp on');
  await expect(portes.locator('[data-entree="b"]')).toHaveAttribute('title', 'The NOT gate has only one input: B is not connected.');
  await expect(portes.locator('.verite thead')).toHaveText('AOutput');
  await portes.locator('summary').click();
  await portes.locator('.reponses button').first().click();
  await expect(portes.locator('[data-resultat]')).toHaveText(/^(Well done: it is indeed the AND gate\.|Not quite: the AND gate gives 0 0 0 1\.)$/);

  // Étape 3 : additionneur (15 + 1 : dépassement).
  const add = page.locator('[data-additionneur]');
  await expect(add.locator('.anim-legende')).toHaveText('Choose two numbers (click on the bits), then start the sum.');
  await add.locator('[data-action="exemple"][data-a="15"]').click();
  await expect(add.locator('.anim-legende')).toContainText('Overflow: 15 + 1 = 16', { timeout: 10_000 });

  // Étape 4 : verrou et mémoire vive.
  const mem = page.locator('[data-memoire]');
  await mem.locator('[data-impulsion="mettre"]').click();
  await expect(mem.locator('[data-verrou-texte]')).toContainText('Pulse received: Q switches to 1.');
  await mem.locator('[data-action="ecrire"]').click();
  await expect(mem.locator('.anim-legende')).toContainText('Writing: address 0 (0000) selects a single cell');
  await mem.locator('[data-action="lire"]').click();
  await expect(mem.locator('.anim-legende')).toContainText('Reading: cell 0 holds 5.');

  // Étape 5 : horloge.
  const horloge = page.locator('[data-horloge]');
  await expect(horloge.locator('.anim-legende')).toContainText('Start the clock, at a human pace.');
  await horloge.locator('[data-action="demarrer"]').click();
  await expect(horloge.locator('.anim-legende')).toContainText('At every tick');
  await horloge.locator('[data-action="demarrer"]').click();
  await expect(horloge.locator('[data-action="demarrer"]')).toHaveText('▶ Start');

  // Étape 6 : mini-processeur (mnémoniques anglais, journal, réglages).
  const proc = page.locator('[data-proc]');
  await expect(proc.locator('.anim-legende')).toHaveText('Ready. The program counter points to cell 0.');
  await expect(proc.locator('tr[data-case="0"] .sens')).toHaveText('LOAD 14');
  await expect(proc.locator('tr[data-case="14"] .sens')).toHaveText('(data 2)');
  await expect(proc.locator('[data-vitesse-valeur]')).toHaveText('3 ticks per second');
  await proc.locator('[data-action="phase"]').click();
  await expect(proc.locator('.anim-legende')).toContainText('Fetch: I read cell 0');
  await proc.locator('[data-action="phase"]').click();
  await expect(proc.locator('.anim-legende')).toContainText('Decode: the first 4 bits (0001) mean “LOAD”');
  await proc.locator('[data-action="phase"]').click();
  await expect(proc.locator('.anim-legende')).toContainText('Execute: the accumulator receives the contents of cell 14, which is 2.');
  await expect(proc.locator('[data-reg="ri"]')).toHaveText('00011110 = LOAD 14');
  await proc.locator('[data-programme]').selectOption('rebours');
  await expect(proc.locator('.description')).toContainText('a loop, thanks to jumps');
  await expect(proc.locator('tr[data-case="1"] .sens')).toHaveText('JUMP IF ZERO 5');

  // Étape 7 : du langage aux instructions.
  const trad = page.locator('[data-traduction]');
  await expect(trad.locator('.anim-legende')).toContainText('Step 1 of 3: You write a readable line');
  await trad.locator('[data-action="suivant"]').click();
  await expect(trad.locator('pre[data-cible="mini"]').first()).toContainText('LOAD 14     ; accumulator ← cell 14 (which holds 2)');
  await trad.locator('input[value="riscv"]').check();
  await expect(trad.locator('.anim-legende')).toContainText('For a real RISC-V processor');
  const fleche = await trad.locator('.etage[data-etage="2"]').evaluate((e) => getComputedStyle(e, '::before').content);
  expect(fleche).toBe('"↓ translated into"');

  for (const zone of ['[data-octet]', '[data-transistor]', '[data-portes]', '[data-additionneur]', '[data-memoire]', '[data-horloge]', '[data-proc]', '[data-traduction]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi', '.sources']) {
    for (const texte of await page.locator(zone).allInnerTexts()) {
      const t = zone === '.sources' ? texte.replace(/[^\n]*\((in French|in Russian|French version)[^\n]*/g, '') : texte;
      expect(t, `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  }
  expect(err).toEqual([]);
});

test('module anglais « How a computer works » : sans JavaScript, les replis sont en anglais', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/en/modules/ordinateur/');
  const replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['A byte is 8 bits', 'A MOS transistor has three terminals', 'Truth tables (1 = on, 0 = off)', 'Each column is a “full adder”', 'A latch is made of two gates', 'A 3 GHz processor beats 3 billion ticks per second', 'cell 0 holds “LOAD 14”', 'they are “LOAD 14”, “ADD 15”, “STORE 13”']) {
    expect(replis).toContain(attendu);
  }
  expect(replis).not.toMatch(/\b(octets?|transistor MOS|retenue|verrou|milliards|case|CHARGE|AJOUTE|RANGE)\b/);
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
