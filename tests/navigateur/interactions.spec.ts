import { expect, test, type Locator } from '@playwright/test';
import { erreurs, lectureContinue } from './outils';

test.beforeEach(async ({ page }) => { await lectureContinue(page); });

async function jusquAuBout(anim: Locator) {
  const suivant = anim.locator('[data-action="suivant"]');
  for (let i = 0; i < 20 && !(await suivant.isDisabled()); i++) await suivant.click();
}

test.describe('frises', () => {
  for (const [module, region] of [['histoire-internet', 'afrique'], ['histoire-informatique', 'europe-est'], ['histoire-ia', 'asie']]) {
    test(`${module} : les filtres masquent les événements`, async ({ page }) => {
      const err = erreurs(page);
      await page.goto(`/modules/${module}/`);
      const frise = page.locator('[data-frise-histoire]');
      const total = await frise.locator('.evenements > li').count();
      expect(await frise.locator('.evenements > li:visible').count()).toBe(total);
      await frise.locator(`input[value="${region}"]`).check();
      const n = await frise.locator('.evenements > li:visible').count();
      expect(n).toBeGreaterThan(0);
      expect(n).toBeLessThan(total);
      await expect(frise.locator('[data-compte]')).toContainText(`${n} événement`);
      await frise.locator('[data-pionnieres]').check();
      expect(await frise.locator('.evenements > li:visible').count()).toBeLessThanOrEqual(n);
      expect(err).toEqual([]);
    });
  }
});

test('bases : paquets, compteur et conversion', async ({ page }) => {
  await page.goto('/modules/bases/');
  const paquets = page.locator('[data-paquets]');
  await jusquAuBout(paquets);
  await expect(paquets.locator('[data-ecriture]')).toContainText('1101');
  const compteur = page.locator('[data-compteur-rouages]');
  await compteur.locator('[data-valeur]').fill('15');
  await compteur.locator('[data-valeur]').dispatchEvent('change');
  await compteur.locator('[data-plus="1"]').click();
  await expect(compteur.locator('[data-ecrit]')).toHaveText(['16', '20', '10', '10000']);
  const conversion = page.locator('[data-conversion]');
  await jusquAuBout(conversion);
  await expect(conversion.locator('[data-resultat]')).toContainText('1101');
});

test('adresses IP : masque et IPv6', async ({ page }) => {
  await page.goto('/modules/adresses-ip/');
  const masque = page.locator('[data-masque]');
  await masque.locator('[data-prefixe="17"]').click();
  await expect(masque.locator('dd').nth(1)).toHaveText('255.255.128.0');
  await masque.locator('[data-m]').fill('255.0.255.0');
  await masque.locator('[data-m]').dispatchEvent('change');
  await expect(masque.locator('.anim-legende')).toContainText('pas un masque valide');
  const v6 = page.locator('[data-ipv6]');
  await jusquAuBout(v6);
  await expect(v6.locator('[data-resultat]')).toHaveText('2001:db8::1');
});

test('sous-réseaux : plan VLSM et exercices', async ({ page }) => {
  await page.goto('/modules/sous-reseaux/');
  const plan = page.locator('[data-plan-vlsm]');
  await jusquAuBout(plan);
  await expect(plan.locator('.attrib code')).toHaveText(['192.0.2.0/25', '192.0.2.128/26', '192.0.2.192/27', '192.0.2.224/31']);
  const ex = page.locator('[data-exercices]');
  const solution = (await ex.locator('[data-solution]').textContent())!;
  await ex.locator('[data-reponse]').fill(solution);
  await ex.locator('[data-form] button').click();
  await expect(ex.locator('[data-verdict]')).toHaveText('Juste !');
});

test('recherche : trouve une notion et renvoie à l’étape', async ({ page }) => {
  await page.goto('/recherche/?q=masque');
  await expect(page.locator('[data-etat]')).toContainText('pour « masque »');
  await expect(page.locator('.resultats .etapes a[href*="/modules/adresses-ip/#"]').first()).toBeVisible();
});

test('index des notions : notions, personnes, modules', async ({ page }) => {
  await page.goto('/notions/');
  expect(await page.locator('.entree').count()).toBeGreaterThan(50);
  expect(await page.locator('.personnes li').count()).toBeGreaterThan(100);
  await expect(page.locator('.entree', { hasText: 'Masque de sous-réseau' }).locator('.usages')).toContainText('Adresses IP et masques');
});

test('portes logiques : bon nombre d’entrées et sortie juste', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/ordinateur/');
  const anim = page.locator('[data-portes]');
  const fils = anim.locator('[data-schema] [data-fil]');
  const lampe = anim.locator('[data-lampe]');
  // Portes à deux entrées : fils A, B et sortie.
  for (const porte of ['et', 'ou', 'oux', 'nonet']) {
    await anim.locator(`[data-porte="${porte}"]`).click();
    await expect(fils).toHaveCount(3);
    await expect(anim.locator('.verite tbody tr')).toHaveCount(4);
  }
  // NON : une seule entrée, B débranché, table de deux lignes.
  await anim.locator('[data-porte="non"]').click();
  await expect(fils).toHaveCount(2);
  await expect(anim.locator('[data-entree="b"]')).toBeDisabled();
  await expect(anim.locator('.verite tbody tr')).toHaveCount(2);
  await expect(lampe).toHaveClass(/allumee/);
  await anim.locator('[data-entree="a"]').click();
  await expect(lampe).not.toHaveClass(/allumee/);
  await expect(anim.locator('[data-fil="a"]')).toHaveClass(/allume/);
  // ET avec A = 1, B = 1 : lampe allumée.
  await anim.locator('[data-porte="et"]').click();
  await anim.locator('[data-entree="b"]').click();
  await expect(lampe).toHaveClass(/allumee/);
  expect(err).toEqual([]);
});

test('gouvernance technique : tri des RFC, hum, racine, adresses', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/gouvernance-technique/');
  const tri = page.locator('[data-tri-rfc]');
  await expect(tri.locator('[data-carte]')).toContainText('RFC 791');
  await tri.locator('[data-statut="Internet Standard"]').click();
  await expect(tri.locator('.anim-legende')).toContainText('Oui');
  await tri.locator('[data-action="suivante"]').click();
  await expect(tri.locator('[data-carte]')).toContainText('RFC 1149');
  await tri.locator('[data-statut="Proposed Standard"]').click();
  await expect(tri.locator('.anim-legende')).toContainText('Expérimentale');
  const hum = page.locator('[data-hum]');
  await jusquAuBout(hum);
  await expect(hum.locator('[data-etat]')).toContainText('Consensus approximatif');
  const racine = page.locator('[data-racine]');
  await racine.locator('.lettre', { hasText: 'M' }).click();
  await expect(racine.locator('.anim-legende')).toContainText('WIDE Project');
  expect(await racine.locator('.pt.choisi').count()).toBe(3);
  const adresse = page.locator('[data-adresse]');
  await jusquAuBout(adresse);
  await expect(adresse.locator('.anim-legende')).toContainText('Ton appareil');
  expect(err).toEqual([]);
});

test('états et régulation : demande RGPD, guichet, calendrier, blocage', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/etats-regulation/');
  const demande = page.locator('[data-demande]');
  await demande.locator('[data-droit="portabilite"]').click();
  await demande.locator('[data-org]').fill('Exemple SA');
  await expect(demande.locator('[data-lettre]')).toContainText('article 20');
  await expect(demande.locator('[data-lettre]')).toContainText('À : Exemple SA');
  const guichet = page.locator('[data-guichet]');
  await jusquAuBout(guichet);
  await expect(guichet.locator('.anim-legende')).toContainText('1,2 milliard');
  expect(await guichet.locator('.a.objection').count()).toBe(4);
  const cal = page.locator('[data-calendrier]');
  await cal.locator('[data-curseur]').fill('2024');
  await expect(cal.locator('.anim-legende')).toContainText('aucune obligation');
  await cal.locator('[data-curseur]').fill('2029');
  await expect(cal.locator('.jalons li.applique')).toHaveCount(6);
  const blocage = page.locator('[data-blocage]');
  await blocage.locator('[data-bloquer="1"]').click();
  await expect(blocage.locator('[data-bord]')).toContainText('97 %');
  await expect(blocage.locator('[data-chemin] li.jamais')).toHaveCount(2);
  expect(err).toEqual([]);
});

test('se protéger : phrase de passe, al-Kindi, faille, sauvegarde', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/se-proteger/');
  const phrase = page.locator('[data-phrase]');
  await phrase.locator('[data-curseur]').fill('9');
  await expect(phrase.locator('[data-bits]')).toHaveText('81 bits d’entropie.');
  expect((await phrase.locator('[data-mots]').textContent())!.split(' ')).toHaveLength(9);
  const kano = page.locator('[data-kano]');
  await kano.locator('[data-ex="soleil"]').click();
  await expect(kano.locator('[data-envoi]')).toHaveText(/^GET \/range\/[0-9A-F]{5}$/);
  const kindi = page.locator('[data-kindi]');
  await kindi.locator('[data-curseur]').fill('7');
  await expect(kindi.locator('.anim-legende')).toContainText('les pics coïncident');
  await expect(kindi.locator('[data-texte]')).toContainText('UN MESSAGE CHIFFRE');
  const faille = page.locator('[data-faille]');
  await faille.locator('[data-maj]').uncheck();
  await faille.locator('[data-action="suivant"]').click();
  await faille.locator('[data-action="suivant"]').click();
  await expect(faille.locator('[data-pc]')).toContainText('rançon');
  const sauve = page.locator('[data-sauve]');
  await sauve.locator('[data-coche="disque"]').check();
  await sauve.locator('[data-coche="cloud"]').check();
  await sauve.locator('[data-action="attaque"]').click();
  await expect(sauve.locator('.anim-legende')).toContainText('règle 3-2-1 : 3 copies');
  expect(err).toEqual([]);
});

test('client et serveur : ports, URL, fichiers, transferts, HTTP', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/client-serveur/');
  const ports = page.locator('[data-ports]');
  await ports.locator('[data-choix="443"]').click();
  await expect(ports.locator('.anim-legende')).toContainText('Un programme y écoute');
  await ports.locator('[data-choix="21"]').click();
  await expect(ports.locator('.anim-legende')).toContainText('connexion refusée');
  const url = page.locator('[data-lire-url]');
  await url.locator('[data-saisie]').fill('http://cours.example:8080/test/?a=1#bas');
  await expect(url.locator('.anim-legende')).toContainText('port 8080');
  await expect(url.locator('.anim-legende')).toContainText('« bas » reste dans le navigateur');
  const arbo = page.locator('[data-arbo]');
  await arbo.locator('select').selectOption('https://cours.example/reseau');
  await expect(arbo.locator('[data-code]')).toContainText('301');
  await arbo.locator('select').selectOption('https://cours.example/../etc/passwd');
  await expect(arbo.locator('[data-code]')).toContainText('403');
  await arbo.locator('select').selectOption('https://cours.example/reseau/');
  await expect(arbo.locator('li.trouve')).toHaveText(/index\.html/);
  const tr = page.locator('[data-transfert]');
  await tr.locator('[data-action="suivant"]').click();
  await expect(tr.locator('[data-espion]')).toContainText('PASS');
  await tr.locator('[data-proto="sftp"]').click();
  await tr.locator('[data-action="suivant"]').click();
  await expect(tr.locator('[data-espion]')).not.toContainText('PASS');
  const req = page.locator('[data-requete]');
  await req.locator('[data-ech="introuvable"]').click();
  await expect(req.locator('[data-code]')).toHaveText('404');
  expect(err).toEqual([]);
});

test('client et serveur : un fichier, trois chemins', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/client-serveur/');
  const acces = page.locator('[data-acces]');
  await acces.locator('.fichier', { hasText: 'ports.html' }).click();
  await expect(acces.locator('[data-voie="web"] [data-adresse]')).toHaveText('https://cours.example/reseau/ports.html');
  await expect(acces.locator('[data-voie="sftp"] [data-adresse]')).toHaveText('sftp://eleve@cours.example/home/eleve/public_html/reseau/ports.html');
  await acces.locator('[data-action="modifier"]').click();
  await expect(acces.locator('[data-voie="web"] [data-vu]')).toContainText('(corrigé)');
  await expect(acces.locator('[data-voie="ftps"] [data-vu]')).toContainText('(corrigé)');
  await acces.locator('.fichier', { hasText: 'notes-perso.txt' }).click();
  await expect(acces.locator('[data-voie="web"]')).toHaveClass(/ferme/);
  await expect(acces.locator('[data-voie="sftp"]')).not.toHaveClass(/ferme/);
  expect(err).toEqual([]);
});

test('linux : arborescence, terminal, droits, accès et rebonds', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/linux/');
  const arbo = page.locator('[data-arborescence]');
  await arbo.locator('.noeud', { hasText: 'etc/' }).click();
  await arbo.locator('.noeud', { hasText: 'passwd' }).click();
  await expect(arbo.locator('[data-fiche-chemin]')).toHaveText('Fichier /etc/passwd');
  const term = page.locator('[data-terminal-linux]');
  await term.locator('[data-essai="cd ../bob"]').click();
  await expect(term.locator('[data-sortie]')).toContainText('Permission non accordée');
  await expect(term.locator('[data-invite]')).toHaveText('alice@machine:~$');
  await term.locator('[data-essai="cd /etc"]').click();
  await expect(term.locator('[data-invite]')).toHaveText('alice@machine:/etc$');
  await term.locator('[data-commande]').fill('cd ~/cours');
  await term.locator('[data-commande]').press('Enter');
  await expect(term.locator('[data-invite]')).toHaveText('alice@machine:~/cours$');
  await expect(term.locator('[data-explication]')).toContainText('dossier personnel');
  const droits = page.locator('[data-droits]');
  await droits.locator('[data-modele="755"]').click();
  await expect(droits.locator('[data-ls]')).toContainText('-rwxr-xr-x');
  await droits.locator('[data-saisie]').fill('go-rx');
  await droits.locator('[data-saisie]').press('Enter');
  await expect(droits.locator('[data-octal]')).toHaveText('700');
  await expect(droits.locator('[data-symbolique]')).toHaveText('u=rwx,g=,o=');
  const qui = page.locator('[data-qui-peut]');
  await qui.locator('[data-compte]').selectOption('bob');
  await expect(qui.locator('[data-reponse]')).toContainText('Oui');
  await qui.locator('[data-compte]').selectOption('root');
  await qui.locator('[data-op]').selectOption('x');
  await expect(qui.locator('[data-reponse]')).toContainText('Non');
  const sudo = page.locator('[data-sudo]');
  await jusquAuBout(sudo);
  await expect(sudo.locator('[data-sortie]')).toContainText("n'est pas dans le fichier sudoers");
  const rebonds = page.locator('[data-rebonds]');
  await rebonds.locator('[data-mode="saut"]').click();
  await jusquAuBout(rebonds);
  await expect(rebonds.locator('[data-voit]')).toContainText('chiffrés');
  await expect(rebonds.locator('[data-sortie]')).toContainText('ProxyJump');
  expect(err).toEqual([]);
});

test('institutions : la carte met en évidence les liens d’un acteur', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/institutions/');
  const carte = page.locator('[data-carte-acteurs]');
  await carte.locator('[data-acteur="isoc"]').click();
  await expect(carte.locator('[data-titre]')).toContainText('ISOC');
  await expect(carte.locator('[data-liste]')).toContainText('IETF');
  await carte.locator('input[data-type="finance"]').uncheck();
  await expect(carte.locator('[data-liste]')).not.toContainText('47,1');
  await carte.locator('[data-acteur="isoc"]').press('Enter');
  await expect(carte.locator('[data-titre]')).toContainText('Choisis un acteur');
  await page.goto('/institutions/icann/');
  await expect(page.locator('h1')).toContainText('ICANN');
  await expect(page.locator('.liens')).toContainText('PTI');
  expect(err).toEqual([]);
});

test('clins d’œil : Konami, sudo, terminal', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/');
  for (const k of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) await page.keyboard.press(k);
  await expect(page.locator('html')).toHaveAttribute('data-phosphore', '');
  await expect(page.locator('[data-clin]')).toContainText('phosphore');
  await page.keyboard.press('Escape');
  await expect(page.locator('html')).not.toHaveAttribute('data-phosphore', '');
  await page.keyboard.type('sudo');
  await expect(page.locator('[data-clin]')).toContainText('sudoers');
  // Trois clics sur le logo, depuis une autre page : le premier ramène à l'accueil.
  await page.goto('/glossaire/');
  await page.locator('[data-logo]').click();
  await page.waitForURL('**/');
  await page.locator('[data-logo]').click();
  await page.locator('[data-logo]').click();
  await expect(page.locator('[data-clin]')).toContainText('418');
  await page.goto('/modules/linux/');
  const term = page.locator('[data-terminal-linux]');
  await term.locator('[data-commande]').fill('cowsay bonjour');
  await term.locator('[data-commande]').press('Enter');
  await expect(term.locator('[data-sortie]')).toContainText('< bonjour >');
  expect(err).toEqual([]);
});

test('savoirs : couleurs de l’accès ouvert et article 30', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/savoirs/');
  const c = page.locator('[data-couleurs]');
  await c.locator('[data-modele="diamant"]').click();
  await expect(c.locator('[data-publier]')).toHaveText('Personne');
  const a = page.locator('[data-article30]');
  await a.locator('input[name="publication"]').fill('2026-03-10');
  await a.locator('input[value="shs"]').check();
  await expect(a.locator('[data-reponse]')).toContainText('10 mars 2027');
  await a.locator('input[name="fondsPublics"]').uncheck();
  await expect(a.locator('[data-reponse]')).toContainText('ne s’applique pas');
  expect(err).toEqual([]);
});

test('économie : tuyaux, enchère, argent', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/economie/');
  const t = page.locator('[data-tuyaux]');
  await t.locator('[data-chemin="peering"]').click();
  await expect(t.locator('[data-qui-paie]')).toContainText('poignée de main');
  const e = page.locator('[data-enchere]');
  for (let i = 0; i < 4; i++) await e.locator('[data-action="suivant"]').click();
  await expect(e.locator('[data-ms]')).toHaveText('130');
  await expect(e.locator('[data-acteur="b"]')).toHaveClass(/gagnant/);
  const a = page.locator('[data-argent]');
  await a.locator('[data-entreprise="3"]').click();
  await expect(a.locator('.anim-legende')).toContainText('57 %');
  expect(err).toEqual([]);
});

test('courriel : dialogue SMTP, MX en panne, Received:, contrôle DMARC', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/courriel/');
  const d = page.locator('[data-dialogue]');
  for (let i = 0; i < 2; i++) await d.locator('[data-action="suivant"]').click();
  await expect(d.locator('[data-canal]')).toHaveAttribute('data-canal', 'chiffre');
  const m = page.locator('[data-mx]');
  await m.locator('[data-scenario="panne"]').click();
  for (let i = 0; i < 3; i++) await m.locator('[data-action="suivant"]').click();
  await expect(m.locator('[data-etat="mx2"]')).toContainText('220');
  const r = page.locator('[data-received]');
  for (let i = 0; i < 3; i++) await r.locator('[data-action="suivant"]').click();
  // La ligne ajoutée par mx1 est en haut de la pile.
  await expect(r.locator('[data-pile] p').first()).toContainText('by mx1.example.net');
  const c = page.locator('[data-controle]');
  await c.locator('[data-scenario="usurpation"]').click();
  for (let i = 0; i < 3; i++) await c.locator('[data-action="suivant"]').click();
  await expect(c.locator('[data-cle="spf"]')).toHaveAttribute('data-resultat', 'pass');
  await expect(c.locator('[data-cle="dmarc"]')).toHaveAttribute('data-resultat', 'fail');
  expect(err).toEqual([]);
});

test('compression : plages, LZ77, Huffman, pigeonnier, JPEG, vidéo', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/compression/');
  const p = page.locator('[data-plages]');
  await p.locator('[data-fin]').click();
  await expect(p.locator('[data-code]')).toHaveText('10B 4N 12B 2N 8B');
  await p.locator('[data-texte]').fill('banane');
  await p.locator('[data-fin]').click();
  await expect(p.locator('.anim-legende')).toContainText('soit 12 cases');
  const d = page.locator('[data-dictionnaire]');
  await d.locator('[data-fin]').click();
  await expect(d.locator('.anim-legende')).toContainText('35 octets au lieu de 55');
  await expect(d.locator('.jeton.ref')).toHaveCount(5);
  await d.getByRole('button', { name: 'Sans répétition' }).click();
  await d.locator('[data-fin]').click();
  await expect(d.locator('.jeton.ref')).toHaveCount(0);
  const h = page.locator('[data-huffman]');
  await h.locator('[data-fin]').click();
  await expect(h.locator('.anim-legende')).toContainText('23 bits au lieu de 88');
  await expect(h.locator('table.codes tbody tr')).toHaveCount(5);
  const g = page.locator('[data-pigeonnier]');
  await jusquAuBout(g);
  await expect(g.locator('.puce.sans-case')).toHaveCount(1);
  const j = page.locator('[data-jpeg]');
  await expect(j.locator('.anim-legende')).toContainText('Qualité 50');
  await j.locator('[data-qualite]').fill('10');
  await expect(j.locator('.anim-legende')).toContainText('Qualité 10');
  const v = page.locator('[data-video]');
  await jusquAuBout(v);
  await expect(v.locator('.anim-legende')).toContainText('296 pixels au lieu de 1920');
  expect(err).toEqual([]);
});

test('logiciel libre : quatre libertés, licences, pile de dépendances', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/libre/');
  const l = page.locator('[data-libertes]');
  await expect(l).toHaveAttribute('data-verdict', 'pas-libre');
  await l.locator('[data-situation="gpl-vendu"]').click();
  await expect(l).toHaveAttribute('data-verdict', 'libre');
  const c = page.locator('[data-licences]');
  await c.locator('[data-licence="gpl"]').click();
  const fermer = c.locator('[data-action-cle="fermer"]');
  await fermer.locator('[data-reponse="oui"]').click();
  await expect(fermer).toHaveAttribute('data-resultat', 'faux');
  await expect(fermer.locator('[data-correction]')).toContainText('copyleft');
  await c.locator('[data-licence="agpl"]').click();
  await expect(fermer.locator('[data-correction]')).toBeHidden();
  const service = c.locator('[data-action-cle="service"]');
  await service.locator('[data-reponse="non"]').click();
  await expect(service).toHaveAttribute('data-resultat', 'juste');
  const p = page.locator('[data-pile]');
  for (let i = 0; i < 4; i++) await p.locator('[data-action="suivant"]').click();
  await expect(p.locator('[data-couche="liblzma"]')).toHaveAttribute('data-etat', 'piegee');
  await expect(p.locator('[data-couche="sshd"]')).toHaveAttribute('data-etat', 'touchee');
  await p.locator('[data-pile-cle="left-pad"]').click();
  await expect(p.locator('[data-couche="left-pad"]')).toHaveAttribute('data-etat', 'normale');
  expect(err).toEqual([]);
});

test('ondes : longueur d’onde, QAM, canaux, CSMA/CA, cellules', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/ondes/');
  const o = page.locator('[data-onde]');
  await expect(o.locator('.anim-legende')).toContainText('12,3 cm');
  await o.getByLabel('Radio FM (100 MHz)').check();
  await expect(o.locator('.anim-legende')).toContainText('C’est la référence');
  const q = page.locator('[data-constellation]');
  await q.getByLabel('64-QAM').check();
  await expect(q.locator('[data-points] rect')).toHaveCount(64);
  await jusquAuBout(q);
  await expect(q.locator('.anim-legende')).toContainText('Bilan : 72 bits en 12 symboles');
  const c = page.locator('[data-canaux]');
  await c.locator('[data-voisin]').fill('1');
  await expect(c.locator('.anim-legende')).toContainText('Même canal');
  await c.locator('[data-voisin]').fill('6');
  await expect(c.locator('.anim-legende')).toContainText('Aucun recouvrement');
  const m = page.locator('[data-csma]');
  await m.getByLabel('8', { exact: true }).check();
  await jusquAuBout(m);
  await expect(m.locator('.anim-legende')).toContainText('Bilan de 200 prises de parole avec 8 appareils : 46 collisions');
  await expect(m.locator('tbody tr')).toHaveCount(8);
  const g = page.locator('[data-cellules]');
  await jusquAuBout(g);
  await expect(g.locator('.anim-legende')).toContainText('Kilomètre 8');
  await expect(g.locator('.ligne.servie .nom')).toHaveText('Antenne C (en cours)');
  expect(err).toEqual([]);
});

test('cloud : voyage d’une photo, partage, qui gère quoi, élasticité', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/cloud/');
  const v = page.locator('[data-voyage]');
  await jusquAuBout(v);
  await expect(v.locator('.anim-legende')).toContainText('Étape 6 sur 6');
  await expect(v.locator('[data-lisible]')).toContainText('Région injoignable');
  const p = page.locator('[data-partage]');
  await jusquAuBout(p);
  await expect(p.locator('.anim-legende')).toContainText('serverless');
  const q = page.locator('[data-quigere]');
  await q.getByRole('button', { name: 'SaaS' }).click();
  await q.locator('[data-couche="donnees"] input[value="toi"]').check();
  await q.locator('[data-couche="appli"] input[value="toi"]').check();
  await q.locator('[data-corriger]').click();
  await expect(q.locator('[data-couche="donnees"] [data-correction]')).toContainText('Oui, toi');
  await expect(q.locator('[data-couche="appli"] [data-correction]')).toContainText('Non : c’est le fournisseur');
  const e = page.locator('[data-elasticite]');
  await expect(e.locator('[data-legende]')).toContainText('96 heures de serveur payées, 2 heure(s) saturée(s)');
  await e.getByLabel('Mise à l’échelle automatique').check();
  await expect(e.locator('[data-legende]')).toContainText('79 heures de serveur payées, 1 heure(s) saturée(s)');
  await e.getByLabel('Automatique, pic de 10 h prévu').check();
  await expect(e.locator('[data-legende]')).toContainText('88 heures de serveur payées, 0 heure(s) saturée(s)');
  expect(err).toEqual([]);
});

test('question au cours : définition du glossaire et passages des modules', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/question/?q=' + encodeURIComponent('Pourquoi mon adresse IP change-t-elle ?'));
  await expect(page.locator('[data-etat]')).toContainText('passage');
  await expect(page.locator('[data-liste-def] dt')).toContainText(['Adresse IP']);
  await expect(page.locator('.passages li').first()).toBeVisible();
  // Les passages renvoient vers des pages du site, jamais vers l'accueil ou le glossaire.
  for (const href of await page.locator('.passages .titre').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname))) {
    expect(href).not.toMatch(/^\/(glossaire\/)?$/);
  }
  expect(err).toEqual([]);
});

test('couches : encapsulation (routeur : TTL et MAC), exercice de classement', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/couches/');
  const e = page.locator('[data-encapsulation]');
  for (let i = 0; i < 7; i++) await e.locator('[data-action="suivant"]').click();
  // Étape 8 : nouvelle trame après le routeur, TTL à 63 et MAC du serveur surlignées.
  await expect(e.locator('.anim-compteur')).toHaveText('8 / 12');
  await expect(e.locator('[data-colis] .change')).toContainText(['00:00:5e:00:53:50']);
  await expect(e.locator('[data-colis] .boite-ip')).toContainText('63');
  const c = page.locator('[data-classer]');
  await c.locator('[data-couche="1"]').click();
  await expect(c.locator('[data-correction]')).toHaveAttribute('data-verdict', 'juste');
  await c.locator('[data-action="element-suivant"]').click();
  await expect(c.locator('[data-nom]')).toHaveText('Une adresse MAC');
  await c.locator('[data-couche="3"]').click();
  await expect(c.locator('[data-correction]')).toHaveAttribute('data-verdict', 'faux');
  await expect(c.locator('[data-recap] li')).toHaveCount(2);
  expect(err).toEqual([]);
});

test('labos : la légende dit ce que montre l’animation (freinage, robot, longueur d’onde)', async ({ page }) => {
  const err = erreurs(page);
  await page.goto('/modules/ia-agir/');
  const f = page.locator('[data-freinage]');
  const curseur = f.locator('input[type=range]');
  const legende = f.locator('.anim-legende');
  // Le temps annoncé, une fois le curseur placé dessus, doit suffire à s'arrêter.
  for (const n of [0, 1]) {
    await f.locator('input[type=radio]').nth(n).check();
    await curseur.fill('5');
    const temps = (await legende.innerText()).match(/au plus tard ([\d,]+) s/)![1].replace(',', '.');
    await curseur.fill(temps);
    await expect(legende).toContainText('La voiture s’arrête');
  }
  const r = page.locator('[data-ligne]');
  await r.locator('[data-g]').fill('0.4');
  for (const retard of ['0', '8']) {
    await r.locator('[data-r]').fill(retard);
    await expect(r.locator('.anim-legende')).toContainText('mais lentement');
  }
  await page.goto('/modules/ondes/');
  const o = page.locator('[data-onde]');
  await o.locator('input[value="4g700"]').check();
  await expect(o.locator('.anim-legende')).toContainText('il faudrait 1,4 règle de 30 cm');
  await o.locator('input[value="fm"]').check();
  await expect(o.locator('.anim-legende')).toContainText('il faudrait 10 règles de 30 cm');
  expect(err).toEqual([]);
});
