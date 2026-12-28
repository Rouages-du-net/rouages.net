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
  expect(PAGES_EN).toEqual(expect.arrayContaining(['/en/modules/couches/', '/en/modules/ondes/']));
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

test('module anglais « The material side of digital technology » : chaque animation parle anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/materialite/');
  await expect(page.locator('h1')).toHaveText('The material side of digital technology');
  const FRANCAIS = /\b(Étape|Suivant|Précédent|Recommencer|Échelle|monde|câbles?|centres de|téléphone|batterie|terres|estimations?|périmètre|partie prenante|déchets|recyclées|\d+ ans?|Fabrication|À retenir|À observer|Idées reçues)\b/;

  // Étape 0 : trajet du message, puis la coupure.
  const trajet = page.locator('[data-trajet]');
  await trajet.locator('[data-action="suivant"]').click();
  await expect(trajet.locator('.anim-legende')).toContainText('Step 2 of 6: Fibre on land.');
  for (let i = 0; i < 4; i++) await trajet.locator('[data-action="suivant"]').click();
  await expect(trajet.locator('.anim-legende')).toContainText('Step 6 of 6: A cable is cut, most often by an anchor or a trawl net');
  await trajet.locator('[data-action="recommencer"]').click();
  await expect(trajet.locator('.anim-legende')).toContainText('Step 1 of 6: Your phone.');
  await expect(trajet.locator('[data-detail]')).toHaveText('The message leaves through Wi-Fi or a 4G/5G mast.');
  await expect(trajet.locator('[data-action="recommencer"]')).toHaveText('↺ Start again');

  // Étape 1 : électricité des centres de données.
  const elec = page.locator('[data-electricite]');
  await expect(elec.locator('.barres li').last()).toHaveText(/950 TWh \(scenario: base case\)/);
  await expect(elec.locator('.barre.projection')).toHaveCount(1);
  await expect(elec.locator('.anim-legende')).toContainText('the world’s data centres used about 485 TWh');
  await elec.locator('input[value="france"]').check();
  await expect(elec.locator('.barres li').last()).toContainText('36.7 TWh (scenario: “Tendanciel”');
  await expect(elec.locator('.barre.projection')).toHaveCount(1);
  await expect(elec.locator('.anim-legende')).toContainText('In France, 352 data centres were counted in 2024');

  // Étape 2 : les pièces du téléphone.
  const tel = page.locator('[data-telephone]');
  await expect(tel.locator('[data-titre]')).toHaveText('The battery: Cobalt');
  await tel.locator('.piece[data-i="2"]').click();
  await expect(tel.locator('[data-titre]')).toHaveText('The capacitors: Tantalum (coltan)');
  await expect(tel.locator('[data-texte]')).toContainText('(as of 6 November 2026)');
  await expect(tel.locator('.boitier')).toHaveAttribute('aria-label', 'Parts of the phone');

  // Étape 3 : estimations, avec leur périmètre.
  const est = page.locator('[data-estimations]');
  await expect(est.locator('.anim-legende')).toContainText('These figures do not add up');
  await est.locator('select').selectOption('A question to ChatGPT');
  await expect(est.locator('.liste-est li')).toHaveCount(3);
  await expect(est.locator('.anim-legende')).toContainText('Three estimates, from 0.3 to 3 Wh');
  await expect(est.locator('.meta').last()).toHaveText('2025 · Sam Altman (OpenAI) · interested party · scope: not stated, method not published');
  await est.locator('select').selectOption('An hour of online video');
  await expect(est.locator('.anim-legende')).toHaveText('1 estimate for “An hour of online video”. Always look at who publishes, in which year, and what is counted.');

  // Étape 4 : déchets et durée d'usage.
  const dechets = page.locator('[data-dechets]');
  await expect(dechets.locator('.titre-flux')).toHaveText('The world’s electronic waste in 2022: 62 million tonnes');
  await dechets.locator('[data-duree]').fill('1');
  await expect(dechets.locator('[data-annees]')).toHaveText('1 year');
  await dechets.locator('[data-duree]').fill('5');
  await expect(dechets.locator('[data-empreinte]')).toHaveText('Manufacturing spread over 5 years: about 16 kg of CO₂e per year of use (simple sum: 80.2 kg to make a smartphone according to ADEME, divided by how long it is used).');

  for (const zone of ['[data-trajet]', '[data-electricite]', '[data-telephone]', '[data-estimations]', '[data-dechets]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi', '.sources']) {
    for (const texte of await page.locator(zone).allInnerTexts()) {
      const t = zone === '.sources' ? texte.replace(/[^\n]*\((in French|in Finnish)[^\n]*/g, '') : texte;
      expect(t, `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  }
  expect(err).toEqual([]);
});

test('module anglais « The material side of digital technology » : sans JavaScript, les replis sont en anglais', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/en/modules/materialite/');
  const replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['Landing station (Marseille)', 'If a cable is cut: traffic goes through other, busier cables', 'World (International Energy Agency, April 2026 report)', 'The capacitors: Tantalum (coltan)', 'A Google search: 0.3 Wh (2009, Google; scope:', 'In 2022, the world produced 62 million tonnes of electronic waste (7.8 kg per person)']) {
    expect(replis).toContain(attendu);
  }
  expect(replis).not.toMatch(/\b(Ton téléphone|câble|Monde|batterie|périmètre|déchets|millions de tonnes)\b/);
  await contexte.close();
});

test('parcours guidés anglais : la page dit ce qui est disponible et renvoie aux parcours français', async ({ page }) => {
  await page.goto('/en/paths/');
  await expect(page.locator('h1')).toHaveText('Guided paths');
  const lienFr = page.locator('main a[href="/parcours/"][hreflang="fr"]');
  await expect(lienFr).toHaveCount(1);
  await expect(lienFr.locator('span[lang="fr"]')).toHaveText('Parcours guidés');
  // Chaque parcours publié en anglais ne mène qu'à des modules anglais, avec le bandeau anglais.
  const parcours = await page.locator('.liste-parcours h2 a').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname));
  if (parcours.length === 0) await expect(page.locator('.vide')).toContainText('No guided path is available in English yet');
  for (const chemin of parcours) {
    expect(chemin).toMatch(/^\/en\/paths\/[a-z0-9-]+\/$/);
    await page.goto(chemin);
    const haltes = await page.locator('.titre-halte a').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
    for (const h of haltes) expect(h).toMatch(/^\/en\/modules\//);
    await page.locator('.commencer').click();
    await expect(page.locator('.bandeau-parcours:visible').first()).toContainText(`stop 1 of ${haltes.length}`);
    await expect(page.locator('.bandeau-parcours:visible').first()).toContainText('next:');
  }
  // Un parcours inconnu sur un module anglais ne casse rien.
  await page.goto('/en/modules/materialite/?parcours=couches#cables');
  if (!parcours.includes('/en/paths/couches/')) await expect(page.locator('.bandeau-parcours:visible')).toHaveCount(0);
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

test('module anglais « Network layers » : animations en anglais, liens vers les modules selon leur traduction', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/couches/');
  await expect(page.locator('h1')).toHaveText('Network layers: OSI and TCP/IP');
  const FRANCAIS = /\b(Étape|Suivant|Précédent|Recommencer|couches?|Requête|Hôte|Commutateur|Routeur|Serveur|Élément|Terminé|attendu|ta réponse|Oui|Non|À retenir|À observer|Idées reçues)\b/;

  // Étape 3 : encapsulation, pas à pas jusqu'au routeur.
  const enc = page.locator('[data-encapsulation]');
  await expect(enc.locator('.anim-legende')).toContainText('Step 1 of 12: Layer 7, application: your browser writes its request in HTTP');
  await expect(enc.locator('.boite-titre').first()).toHaveText('HTTP · layer 7');
  for (let i = 0; i < 6; i++) await enc.locator('[data-action="suivant"]').click();
  await expect(enc.locator('.anim-legende')).toContainText('lowers the TTL by 1: 64 becomes 63');
  await expect(enc.locator('[data-lieu="2"]')).toHaveText('🧭 Router');

  // Étape 4 : exercice.
  const classer = page.locator('[data-classer]');
  await expect(classer.locator('[data-nom]')).toHaveText('An optical fibre cable');
  await classer.locator('button[data-couche="1"]').click();
  await expect(classer.locator('[data-correction]')).toHaveText(/^✓ Yes\. Layer 1, physical/);
  await expect(classer.locator('[data-recap] li')).toHaveText('✓ An optical fibre cable: your answer, 1; expected: layer 1');
  await classer.locator('[data-action="element-suivant"]').click();
  await classer.locator('button[data-couche="7"]').click();
  await expect(classer.locator('[data-correction]')).toHaveText(/^✗ No\./);

  // Carte des couches : module traduit → /en/ ; sinon page française signalée.
  const carte = page.locator('.carte');
  await expect(carte.locator('a[href="/en/modules/entree-a-la-page/#nom"]')).toHaveText('From Enter to the page');
  const linux = carte.locator('a[href="/modules/linux/#ssh"]');
  await expect(linux).toHaveAttribute('hreflang', 'fr');
  await expect(linux.locator('span[lang="fr"]')).toHaveText('Linux');
  await expect(carte.locator('li').filter({ has: page.locator('a[href="/modules/linux/#ssh"]') })).toHaveText('Linux (in French): SSH, to log in remotely');

  for (const zone of ['[data-encapsulation]', '[data-classer]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi']) {
    for (const texte of await page.locator(zone).allInnerTexts()) expect(texte, `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
  }
  expect(err).toEqual([]);
});

test('modules anglais « IP addresses and masks » et « Client and server » : chaque animation parle anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  const FRANCAIS = /\b(Étape|Suivant|Précédent|Recommencer|Adresse|Masque|Préfixe|réseau|diffusion|octets?|serveur|écoute|personne|connexion refusée|Schéma|Hôte|Chemin|Requête|sous-entendu|dossier|fichier|introuvable|racine|chiffrée|espion|Disque|Modifier|Lisible|eleve|cours\.example|reseau|À retenir|À observer|Idées reçues)\b/;

  await page.goto('/en/modules/adresses-ip/');
  await expect(page.locator('h1')).toHaveText('IP addresses and masks');
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));

  // Étape 0 : IPv4 (nombre au format anglais, nature de l'adresse).
  const v4 = page.locator('[data-ipv4]');
  await expect(v4.locator('[data-nombre]')).toHaveText('3,221,226,001');
  await expect(v4.locator('[data-nature]')).toHaveText('Address reserved for examples and documentation (RFC 5737): it points to no real machine.');
  await v4.locator('[data-exemple="192.168.1.10"]').click();
  await expect(v4.locator('[data-nature]')).toContainText('Private address (RFC 1918)');
  await v4.locator('[data-octet="0"]').fill('300');
  await expect(v4.locator('[data-nature]')).toContainText('A byte goes from 0 to 255');
  await expect(v4.locator('.bit-ip').first()).toContainText(', byte 1, bit worth 128');

  // Étape 1 : IPv6 pas à pas.
  const v6 = page.locator('[data-ipv6]');
  await expect(v6.locator('.anim-legende')).toContainText('Step 1 of 4: Full form: 8 groups of 4 hexadecimal digits.');
  for (let i = 0; i < 3; i++) await v6.locator('[data-action="suivant"]').click();
  await expect(v6.locator('.anim-legende')).toContainText('Result, in lower case: 2001:db8::1.');
  await v6.locator('[data-exemple="2001:0db8:0000:0000:0001:0000:0000:0001"]').click();
  await v6.locator('[data-action="suivant"]').click();
  await v6.locator('[data-action="suivant"]').click();
  await expect(v6.locator('.anim-legende')).toContainText('(from group 3 to group 4). If there is a tie, take the first one.');

  // Étape 2 : masque.
  const ma = page.locator('[data-masque]');
  await expect(ma.locator('.anim-legende')).toContainText('Out of 256 addresses, the first is the network’s and the last is used for broadcast: 254 are left.');
  await ma.locator('[data-p]').fill('0');
  await expect(ma.locator('.resultats')).toContainText('4,294,967,296 (2³²)');
  await ma.locator('[data-m]').fill('255.0.255.0');
  await ma.locator('[data-m]').press('Enter');
  await expect(ma.locator('.anim-legende')).toContainText('255.0.255.0 is not a valid mask');

  // Encart : la carte de 1982.
  const carte = page.locator('[data-carte-1982]');
  await expect(carte.locator('svg title')).toHaveText('The internet in February 1982');
  for (let i = 0; i < 4; i++) await carte.locator('[data-action="suivant"]').click();
  await expect(carte.locator('.anim-legende')).toContainText('including number 12 to CYCLADES');

  for (const zone of ['[data-ipv4]', '[data-ipv6]', '[data-masque]', '[data-carte-1982]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi']) {
    for (const texte of await page.locator(zone).allInnerTexts()) {
      expect(texte.replace(/[^\n]*\(in French\)[^\n]*/g, ''), `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  }

  await page.goto('/en/modules/client-serveur/');
  await expect(page.locator('h1')).toHaveText('Client and server: protocols, ports, URLs');
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));

  // Étape 0 : dialogue.
  const dia = page.locator('[data-dialogue]');
  for (let i = 0; i < 5; i++) await dia.locator('[data-action="suivant"]').click();
  await expect(dia.locator('.anim-legende')).toContainText('the client gets “connection refused”');
  await expect(dia.locator('[data-etat-serveur]')).toHaveText('stopped');

  // Étape 1 : ports.
  const ports = page.locator('[data-ports]');
  await expect(ports.locator('li[data-port="443"] [data-etat]')).toHaveText('a program is listening');
  await ports.locator('[data-choix="443"]').click();
  await expect(ports.locator('.anim-legende')).toHaveText('HTTPS: the client connects to 203.0.113.10, port 443. A program is listening there and answers (encrypted web pages (HTTP inside TLS)). The conversation is encrypted.');
  await ports.locator('[data-choix="21"]').click();
  await expect(ports.locator('.anim-legende')).toContainText('no program is listening there on this server');

  // Étape 2 : lire une URL.
  const url = page.locator('[data-lire-url]');
  await url.locator('[data-ex="https://course.example/network/ports.html#ftp"]').click();
  await expect(url.locator('.parties')).toContainText('443 (implied): the server’s door');
  await expect(url.locator('.anim-legende')).toHaveText('The client contacts course.example on port 443 using HTTPS, and asks for /network/ports.html. The fragment “ftp” stays in the browser.');

  // Étape 3 : de l'URL au fichier.
  const arbo = page.locator('[data-arbo]');
  await arbo.locator('select').selectOption('https://course.example/network');
  await expect(arbo.locator('[data-code]')).toHaveText('301 Moved Permanently → /network/');
  await arbo.locator('select').selectOption('https://course.example/../etc/passwd');
  await expect(arbo.locator('[data-calcul]')).toHaveText('“..”: not allowed to climb above the root');

  // Étape 4 : trois chemins.
  const acces = page.locator('[data-acces]');
  await acces.locator('.fichier', { hasText: 'my-notes.txt' }).click();
  await expect(acces.locator('[data-voie="web"] [data-adresse]')).toHaveText('No web address');
  await acces.locator('.fichier', { hasText: 'ports.html' }).click();
  await acces.locator('[data-action="modifier"]').click();
  await expect(acces.locator('[data-voie="web"] [data-vu]')).toHaveText('The browser shows “Ports (fixed)”');

  // Étape 5 : transferts.
  const tr = page.locator('[data-transfert]');
  await tr.locator('[data-action="suivant"]').click();
  await expect(tr.locator('[data-espion]')).toContainText('PASS Password123');
  await tr.locator('[data-proto="sftp"]').click();
  await expect(tr.locator('[data-ports-info]')).toHaveText('SFTP — ports: 22 (SSH), a single connection');

  // Étape 6 : HTTP.
  const rq = page.locator('[data-requete]');
  await rq.locator('[data-ech="introuvable"]').click();
  await expect(rq.locator('[data-rep]')).toContainText('<h1>Page not found</h1>');

  for (const zone of ['[data-dialogue]', '[data-ports]', '[data-lire-url]', '[data-arbo]', '[data-acces]', '[data-transfert]', '[data-requete]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi']) {
    for (const texte of await page.locator(zone).allInnerTexts()) {
      expect(texte.replace(/[^\n]*\(in French\)[^\n]*/g, ''), `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  }
  expect(err).toEqual([]);
});

test('module anglais « Radio waves » : chaque animation parle anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/ondes/');
  await expect(page.locator('h1')).toHaveText('Radio waves: Wi-Fi, 4G, 5G');
  const FRANCAIS = /\b(Étape|Suivant|Précédent|Recommencer|Reculer|Avancer|onde|ondes|règle|Fréquence|Bruit|symboles?|canal|voisin|appareils?|Compteur|Fenêtre|Tour|attend|Antenne|Kilomètre|téléphone|À retenir|À observer|Idées reçues)\b/;

  // Étape 0 : onde.
  const onde = page.locator('[data-onde]');
  await expect(onde.locator('.anim-legende')).toContainText('Wi-Fi 2.4 GHz: 2.4 waves fit on the 30 cm ruler (wavelength 12.3 cm)');
  await onde.locator('input[value="fm"]').check();
  await expect(onde.locator('.anim-legende')).toContainText('it would take 10 rulers of 30 cm for a single wave');
  await expect(onde.locator('[data-mesures]')).toHaveText('Frequency: 100 million oscillations per second · wavelength: 3.0 m · loss at 100 m: 52 dB');

  // Étape 1 : constellation.
  const qam = page.locator('[data-constellation]');
  await expect(qam.locator('.anim-legende')).toContainText('Step 1 of 12: Symbol 1: the transmitter sends');
  await expect(qam.locator('[data-bruit-sortie]')).toContainText('low (signal/noise');
  await expect(qam.locator('[data-compteurs]')).toContainText('4 bits per symbol');

  // Étape 2 : canaux.
  const canaux = page.locator('[data-canaux]');
  await expect(canaux.locator('.anim-legende')).toContainText('Channel 1 (centred on 2,412 MHz) and channel 3 (2,422 MHz): 10 MHz apart. The two networks overlap');

  // Étape 3 : écouter avant de parler.
  const csma = page.locator('[data-csma]');
  await expect(csma.locator('thead')).toHaveText('DeviceCounterWhat it doesWindow');
  await expect(csma.locator('[data-compteurs]')).toContainText('Turn 1 · successful frames:');
  for (let i = 0; i < 8; i++) await csma.locator('[data-action="suivant"]').click();
  await expect(csma.locator('.anim-legende')).toContainText('Summary of 200 turns to talk with 4 devices');

  // Étape 4 : cellules.
  const cellules = page.locator('[data-cellules]');
  await expect(cellules.locator('.anim-legende')).toContainText('Kilometre 0.0: the phone measures A');
  await expect(cellules.locator('.nom').first()).toHaveText('Antenna A (current)');
  for (let i = 0; i < 5; i++) await cellules.locator('[data-action="suivant"]').click();
  await expect(cellules.locator('.anim-legende')).toContainText('the network moves the call over to B, without cutting it off');

  for (const zone of ['[data-onde]', '[data-constellation]', '[data-canaux]', '[data-csma]', '[data-cellules]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi']) {
    for (const texte of await page.locator(zone).allInnerTexts()) expect(texte, `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
  }
  expect(err).toEqual([]);
});

test('modules anglais « Network layers » et « Radio waves » : sans JavaScript, les replis sont en anglais', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/en/modules/couches/');
  let replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['💻 Your computer, layer 7 (Application): Layer 7, application', 'Headers, from the outside in: Ethernet (layer 2): Destination MAC', 'Each item, its layer and why:', 'TLS (the HTTPS padlock): layers 5, 6 or 7.']) {
    expect(replis).toContain(attendu);
  }
  expect(replis).not.toMatch(/\b(couches?|En-têtes|Requête|ordinateur|Chaque élément)\b/);
  await page.goto('/en/modules/ondes/');
  replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['Wavelength (the speed of light divided by the frequency)', 'FM radio (100 MHz): wavelength 3.0 m, loss at 100 m 52 dB.', 'QAM sets both the amplitude and the phase', 'The 2.4 GHz Wi-Fi band runs from 2,400 to 2,483.5 MHz', 'Each device that wants to talk first listens', 'Three antennas, A, B and C', 'handover to antenna B at kilometre']) {
    expect(replis).toContain(attendu);
  }
  expect(replis).not.toMatch(/\b(onde|longueur|symboles?|canaux|appareils?|antennes|kilomètre)\b/);
  await contexte.close();
});

test('modules anglais « IP addresses and masks » et « Client and server » : sans JavaScript, les replis sont en anglais', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/en/modules/adresses-ip/');
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
  let replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['The address 192.0.2.17 is made of four bytes', 'An IPv6 address has 128 bits', 'The /24 mask can also be written 255.255.255.0', 'the whole internet fits on one page']) expect(replis).toContain(attendu);
  await page.goto('/en/modules/client-serveur/');
  replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['The server is a program that waits', 'A few well-known ports (IANA registry)', 'is the scheme (the protocol)', 'On the server, the site is a folder, /var/www/course.example', 'On the server, the student account contains:', 'What the eavesdropper sees:', 'Asking for a page that doesn’t exist']) expect(replis).toContain(attendu);
  expect(replis).not.toMatch(/\b(serveur|adresse|dossier|fichier|connexion refusée|espion|cours\.example|reseau|eleve)\b/);
  await contexte.close();
});

test('module anglais « History of the internet » : la frise et ses filtres parlent anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/histoire-internet/');
  await expect(page.locator('h1')).toHaveText('History of the internet');
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
  // Hors titres de sources en français, aucun mot français.
  const FRANCAIS = /[àâçèêëîôûœ«»]|\b(Étape|Région|Thème|toutes?|tous|seulement|pionnières|événements?|affichés?|Aucun|Source :|réseaux?|câbles?|le|la|les|des|une|dans|avec|pour|À retenir|À observer|Idées reçues)\b/;
  const frise = page.locator('[data-frise-histoire]');
  const compte = frise.locator('[data-compte]');
  const total = await frise.locator('.evenements > li').count();
  await expect(compte).toHaveText(`${total} events shown out of ${total}.`);
  await expect(frise.locator('legend')).toHaveText(['Region', 'Theme']);
  await expect(frise.locator('.evenements h3').first()).toHaveText('First transatlantic cable');
  // Une région, puis les pionnières, puis un seul événement, puis aucun.
  await frise.getByLabel('Africa').check();
  const africains = await frise.locator('.evenements > li:visible').count();
  expect(africains).toBeLessThan(total);
  await expect(compte).toHaveText(`${africains} events shown out of ${total}.`);
  await frise.getByLabel('only the women pioneers').check();
  await expect(compte).toHaveText('No event matches these filters.');
  await frise.getByLabel('Europe').check();
  await expect(compte).toHaveText('1 event shown.');
  await expect(frise.locator('.evenements > li:visible h3')).toHaveText('A browser for every terminal');
  await frise.getByLabel('only the women pioneers').uncheck();
  await frise.locator('input[value=""]').first().check();

  // Textes de la frise (sans la ligne « Source: », dont les titres d'origine peuvent être français).
  const textes = await frise.locator('.filtres, .evenements h3, .evenements .corps > p:not(.source), .etiquette').allInnerTexts();
  for (const x of textes) expect(x.replace(/Télétel|France Télécom/g, ''), 'frise : texte français oublié').not.toMatch(FRANCAIS);
  for (const x of await frise.locator('.source').allInnerTexts()) {
    expect(x).toMatch(/^Source: /);
    if (/annuaire|Louis Pouzin, 1024|Bordeaux/.test(x)) expect(x).toContain('in French)');
  }
  for (const zone of ['.en-bref', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi']) {
    for (const x of await page.locator(zone).allInnerTexts()) expect(x.replace(/Vrai ou faux|Télétel|Valérie|Minitel/g, ''), `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
  }
  expect(err).toEqual([]);
});

test('module anglais « The journey of an email » : chaque animation parle anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/courriel/');
  await expect(page.locator('h1')).toHaveText('The journey of an email');
  const FRANCAIS = /[«»]|\b(Étape|Suivant|Précédent|Recommencer|serveurs?|messagerie|enveloppe|chiffré|connecté|bonjour|Rendez-vous|Ordinateur|Boîte|portable|banque|pirate|relais|Alignement|Usurpation|expéditeur|courrier|À retenir|À observer|Idées reçues)\b/;
  const suivant = async (zone: string, fois: number) => {
    for (let i = 0; i < fois; i++) {
      await page.locator(zone).locator('[data-action="suivant"]').click();
      expect(await page.locator(zone).innerText(), `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  };

  // Étape 0 : dialogue SMTP.
  const d = page.locator('[data-dialogue]');
  await expect(d.locator('[data-canal]')).toHaveText('port 587, in the clear');
  await suivant('[data-dialogue]', 2);
  await expect(d.locator('[data-canal]')).toHaveText('🔒 port 587, encrypted');
  await suivant('[data-dialogue]', 4);
  await expect(d.locator('[data-sortie]')).toContainText('S: 250 2.0.0 OK: message accepted, queued as 4F2A1');
  await expect(d.locator('.anim-legende')).toContainText('Step 7 of 7: The server accepts the message');

  // Étape 1 : MX.
  const m = page.locator('[data-mx]');
  await suivant('[data-mx]', 3);
  await expect(m.locator('[data-etat="mx1"]')).toHaveText('✅ 220, connected');
  await m.locator('[data-scenario="panne"]').click();
  await suivant('[data-mx]', 4);
  await expect(m.locator('[data-etat="mx1"]')).toHaveText('❌ no answer');
  await expect(m.locator('.anim-legende')).toContainText('And if no server answered?');

  // Étape 2 : en-têtes Received:.
  const r = page.locator('[data-received]');
  await suivant('[data-received]', 5);
  await expect(r.locator('[data-pile]')).toContainText('Received: from alex-laptop');
  await expect(r.locator('.trajet .ici')).toHaveText('📥 Sam’s mailbox');

  // Étape 3 : SPF, DKIM, DMARC, les trois scénarios.
  const c = page.locator('[data-controle]');
  for (const s of ['authentique', 'transfert', 'usurpation']) {
    await c.locator(`[data-scenario="${s}"]`).click();
    await suivant('[data-controle]', 3);
  }
  await expect(c.locator('[data-champ="from"]')).toHaveText('Your bank <alert@bank.example>');
  await expect(c.locator('.anim-legende')).toContainText('The bank publishes “v=DMARC1; p=reject” in the DNS');

  for (const zone of ['.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi']) {
    for (const texte of await page.locator(zone).allInnerTexts()) {
      expect(texte.replace(/[^\n]*\(in French\)[^\n]*/g, ''), `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  }
  expect(err).toEqual([]);
});

test('module anglais « History of the internet » : sans JavaScript, la frise complète est en anglais', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/en/modules/histoire-internet/');
  const frise = page.locator('[data-frise-histoire]');
  await expect(frise.locator('[data-filtres]')).toBeHidden();
  const fr = await contexte.newPage();
  await fr.goto('/modules/histoire-internet/');
  await expect(frise.locator('.evenements > li:visible')).toHaveCount(await fr.locator('.evenements > li').count());
  await expect(frise.locator('.evenements h3').last()).toHaveText('The core of 2Africa');
  await expect(frise.locator('.source').first()).toHaveText(/^Source: atlantic-cable\.com/);
  await contexte.close();
});

test('module anglais « Technical governance » : chaque animation parle anglais', async ({ page }) => {
  await lectureContinue(page);
  const err = erreurs(page);
  await page.goto('/en/modules/gouvernance-technique/');
  await expect(page.locator('h1')).toHaveText('Technical governance: who writes the network’s rules?');
  const FRANCAIS = /[«»]|\b(Étape|Suivant|Précédent|Recommencer|Qui|Comment|couches?|règles?|norme|Oui|Non(?!-binary)|Bilan|suivante|groupe|inscriptions|États-Unis|Chine|Autres|Enquête|Femmes|Registre|Siège|Fondé|Lettre|lettres|opérateurs|environ|Personne|À retenir|À observer|Idées reçues)\b/;
  const propre = async (zone: string) => {
    for (const texte of await page.locator(zone).allInnerTexts()) {
      expect(texte.replace(/[^\n]*\(in French\)[^\n]*/g, ''), `${zone} : texte français oublié`).not.toMatch(FRANCAIS);
    }
  };
  const suivant = async (zone: string, fois: number) => {
    for (let i = 0; i < fois; i++) {
      await page.locator(zone).locator('[data-action="suivant"]').click();
      await propre(zone);
    }
  };

  // Étape 0 : couches.
  const couches = page.locator('[data-couches]');
  for (const b of await couches.locator('.couche').all()) {
    await b.click();
    await propre('[data-couches]');
  }
  await expect(couches.locator('[data-titre]')).toHaveText('Cables and radio waves: optical fibre, 4G, Wi-Fi');

  // Étape 1 : parcours d'une RFC, puis tri.
  const rfc = page.locator('[data-parcours-rfc]');
  await suivant('[data-parcours-rfc]', 7);
  await expect(rfc.locator('[data-qui]')).toHaveText('Who decides: nobody: usage does.');
  const tri = page.locator('[data-tri-rfc]');
  await expect(tri.locator('[data-carte]')).toHaveText('RFC 791 (1981): “Internet Protocol”');
  for (let i = 0; i < 7; i++) {
    await tri.locator('[data-statut="Internet Standard"]').click();
    await propre('[data-tri-rfc]');
    if (i === 1) await expect(tri.locator('.anim-legende')).toContainText('No: it is “Experimental”.');
    if (i < 6) await tri.locator('[data-action="suivante"]').click();
  }
  await expect(tri.locator('.anim-legende')).toContainText('Final score: 1 out of 7. Of nearly 9,900 RFCs published');

  // Étape 2 : hum.
  await suivant('[data-hum]', 4);
  await expect(page.locator('[data-hum] [data-etat]')).toHaveText('Rough consensus: A is adopted');

  // Étape 3 : la salle, toutes les vues.
  const salle = page.locator('[data-salle]');
  await expect(salle.locator('.anim-legende')).toHaveText('Montreal, November 2025: the top country is the United States, with 37.7% of registrations. Where the meeting is held makes a big difference to who comes.');
  for (const v of ['125', '126', '127', 'regions', 'secteurs', 'genre']) {
    await salle.locator('select').selectOption(v);
    await propre('[data-salle]');
  }
  await expect(salle.locator('.barres')).toContainText('9.3%');

  // Étape 4 : adresse et tableau des registres.
  await suivant('[data-adresse]', 4);
  await expect(page.locator('[data-adresse] .anim-legende')).toContainText('Your device: 192.168.1.12 (private address)');

  // Étape 5 : racine.
  const racine = page.locator('[data-racine]');
  await expect(racine.locator('.lettre.hors-us')).toHaveCount(3);
  await racine.getByRole('button', { name: 'Letter M' }).click();
  await expect(racine.locator('.anim-legende')).toHaveText('Letter M: run by WIDE Project (Japan), about 34 instances.');

  // Étape 6 : cartes.
  await page.locator('[data-couper] summary').first().click();
  await expect(page.locator('[data-couper] details').first()).toContainText('to ensure that the Internet works, not for its coordination role');

  for (const zone of ['[data-racine]', '[data-couper]', '.niveaux', '.reperes', '.encarts', '.frise', '.teste-toi']) await propre(zone);
  expect(err).toEqual([]);
});

test('modules anglais « The journey of an email » et « Technical governance » : sans JavaScript, les replis sont en anglais', async ({ browser }) => {
  const contexte = await browser.newContext({ javaScriptEnabled: false });
  const page = await contexte.newPage();
  await page.goto('/en/modules/courriel/');
  let replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['C: EHLO alex-laptop', 'When the first server is down:', 'Original headers, written by Alex’s email program:', '(From: Your bank <alert@bank.example>; envelope: x@scammer.example; sending machine: 192.0.2.66; signature: d=scammer.example)']) {
    expect(replis).toContain(attendu);
  }
  expect(replis).not.toMatch(/[«»]|\b(serveur|enveloppe|courrier|Ordinateur|Boîte|bonjour)\b/);
  await page.goto('/en/modules/gouvernance-technique/');
  replis = (await page.locator('.anim-repli').allInnerTexts()).join('\n');
  for (const attendu of ['Domain names (.fr, .africa, rouages.net)', 'Proposed Standard (nobody: usage does): The RFC', 'RFC 1149, Transmission of IP Datagrams on Avian Carriers (1990): Experimental.', 'This is not a vote. The chair asks', 'Vienna, July 2026: 2,125 registrations, including United States 582', 'IANA (185.0.0.0/8 (16,777,216 addresses)): IANA, run today by PTI', 'served by 2,046 instances around the world (as of 29 November 2026):', 'K: RIPE NCC (Netherlands), about 169 instances.']) {
    expect(replis).toContain(attendu);
  }
  expect(replis).not.toMatch(/[«»]|\b(couche|règles|norme|inscriptions|dont|environ|Suède|Pays-Bas)\b/);
  await contexte.close();
});
