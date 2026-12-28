# Relecture : Le voyage d'un e-mail (`/modules/courriel/`)

- Page : `src/pages/modules/courriel.astro`
- Animations : `src/components/animations/courriel/Dialogue.astro`, `Mx.astro`, `Received.astro`, `Controle.astro` (données dans le préambule de chaque composant)
- Dossier de sources : `docs/sources/courriel.md`
- Date de vérification affichée : 24 décembre 2026 (`<MiseAJour date="2026-12-24" evolutif="chiffres du spam, règles des grandes messageries" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (« état au 24 décembre 2026 » : règles de Gmail, chiffres de Kaspersky)
- Préparée le 24 décembre 2026 (avec un assistant d'IA), en même temps que le module ; voir `docs/relecture/README.md`
- Termes ajoutés au glossaire : `smtp`, `mx`, `starttls`, `spf`, `dkim`, `dmarc`, `imap`, `spam` (`src/data/glossaire.ts`)
- Questions « Teste-toi » : `src/data/profs.ts`, fiche `courriel`

## 1. Faits à vérifier

- [ ] **F1** · étape « Écrire et envoyer », 🟡 et 🔴 : soumission sur le port 587 (RFC 6409) ; commandes et codes SMTP (RFC 5321) ; format du message (RFC 5322) ; AUTH et code 235 (RFC 4954) ; STARTTLS (RFC 3207). Source : dossier, étape 0 [lu].
- [ ] **F2** · étape « Écrire et envoyer », 🔴 : RFC 8314 (2018) : TLS implicite sur 465, les deux mécanismes pendant une transition, sécurité équivalente s'ils sont bien configurés. Source : dossier, étape 0 [lu].
- [ ] **F3** · étape « Trouver le serveur du destinataire », 🟡 et 🔴 : recherche MX, préférence la plus petite d'abord, MX implicite de préférence 0, enregistrement A ou AAAA, port 25 ; nouvel essai après au moins 30 minutes, abandon après 4 à 5 jours en général ; MX en 1986 (RFC 974, Craig Partridge). Source : RFC 5321 § 5.1 et 4.5.4.1, RFC 974 [lu].
- [ ] **F4** · étape « Trouver le serveur du destinataire », vérifie toi-même : `dig MX gmail.com +short` et `nslookup -type=mx gmail.com`. Source : aucune (usage courant) ; lancer les deux commandes.
- [ ] **F5** · étape « De serveur en serveur », 🟡 et 🔴 : lignes `Received:` ajoutées en haut, jamais modifiées ni supprimées ; nom annoncé et adresse IP « SHOULD » ; boucles au-delà d'au moins 100 lignes ; ESMTPS et ESMTPSA (RFC 3848). Source : RFC 5321 § 4.4 et 6.3, RFC 3848 [lu].
- [ ] **F6** · étape « De serveur en serveur », 🔴 : attaque par effacement de « 250 STARTTLS » (RFC 3207) ; DANE (RFC 7672, 2015) et MTA-STS (RFC 8461, 2018). Source : dossier, étape 2 (RFC 7672 et 8461 lues en en-tête seulement).
- [ ] **F7** · étape « Prouver qui envoie », 🔴 : SPF (RFC 7208, 2014) porte sur le MAIL FROM ; DKIM (RFC 6376, 2011), clé sous `_domainkey` ; DMARC publié en 2015 comme RFC 7489 (Independent Submission, informationnelle ; Murray Kucherawy et Elizabeth Zwicky), devenu norme de l'IETF en mai 2026 (RFC 9989) ; politique sous `_dmarc` ; « SHOULD NOT reject … solely » sur `p=reject`. Source : dossier, étape 3 [lu].
- [ ] **F8** · étape « Prouver qui envoie », 🟡 : Gmail, depuis février 2024 : SPF ou DKIM pour tous, SPF + DKIM + DMARC au-delà de 5 000 messages par jour (état au 24 décembre 2026). Source : Google, Email sender guidelines (dossier [résumé]).
- [ ] **F9** · étape « Spam et hameçonnage », 🟢 et 🔴 : 44,99 % de spam en 2025 ; 554 millions de tentatives d'ouvrir un lien frauduleux bloquées ; rapport du 11 février 2026. Source : Kaspersky, Securelist (dossier [résumé]).
- [ ] **F10** · étape « Spam et hameçonnage », 🔴 : Gmail, 1er février 2024 : taux de signalement < 0,3 %, désabonnement en un clic pour les gros expéditeurs. Source : Google (dossier [résumé]).
- [ ] **F11** · étape « Spam et hameçonnage », histoire : 3 mai 1978, DEC-20, Gary Thuerk, envoi par Carl Gartley, 320 destinataires acceptés, plainte de l'agence qui gère l'ARPANET. Source : B. Templeton (dossier [lu], source unique, secondaire).
- [ ] **F12** · étape « Relever son courrier », 🟡 et 🔴 : POP proposé en 1984 par Joyce K. Reynolds (RFC 918), qui codirigera l'édition des RFC ; POP3 (RFC 1939) ; IMAP par Mark Crispin (RFC 1064, 1988) ; IMAP4rev2 (RFC 9051, 2021) ; ports 993 et 995 (RFC 8314). Source : dossier, étape 5 [lu].
- [ ] **F13** · étape « Relever son courrier », 🟡 : Hotmail, plus de 9 millions de membres au rachat par Microsoft, fin 1997. Source : communiqué Microsoft du 31 décembre 1997 (dossier [résumé]).
- [ ] **F14** · étape « Qui peut lire tes e-mails ? », 🟡 et 🔴 : PGP publié gratuitement en 1991 en réaction au *Senate Bill 266* ; S/MIME 4.0 (RFC 8551, 2019) ; Whitten et Tygar (1999) : douze participant·es, trois envoient le secret en clair ; Efail (2018) et ses auteur·es. Source : dossier, étape 6 [lu].
- [ ] **F15** · étape « Qui a inventé l'e-mail ? », 🟡 : CTSS MAIL en 1965 (Tom Van Vleck et Noel Morris) ; Q32 de la SDC en 1963 ; Ray Tomlinson fin 1971, @ ; citation « inventée indépendamment de nombreuses fois » (traduction). Source : T. Van Vleck ; Internet Hall of Fame (dossier [lu]).
- [ ] **F16** · étape « Qui a inventé l'e-mail ? », 🟡 : RFC 561 (1973, Bhushan, Pogran, Tomlinson, White : From, Subject, Date) ; RFC 772 (1980, S. Sluizer et J. Postel) ; RFC 821 (1982) ; Karlsruhe, 3 août 1984, message de Laura Breeden (CSNET), avec la nuance du KIT ; Pékin, 1987. Source : RFC [lu] ; KIT (dossier [résumé]) ; `src/data/histoire-internet.ts`.
- [ ] **F17** · étape « Qui a inventé l'e-mail ? », 🔴 : revendication d'Ayyadurai (1978, 14 ans, programme EMAIL, droit d'auteur de 1982, « histoire falsifiée ») ; réponse de Thomas Haigh (MIT 1965, des dizaines de milliers d'utilisateur·rices en 1980, système interne sans influence apparente ; droit d'auteur ≠ invention ; excuses du *Washington Post*) ; jugement du 6 septembre 2017 (question sans « une seule et unique vraie réponse »). Source : site d'Ayyadurai ; Haigh (SIGCIS) ; opinion du tribunal (dossier [lu]).
- [ ] **F18** · étape « Qui a inventé l'e-mail ? », histoire : « courriel », mot-valise diffusé par l'OQLF à partir de 1997, recommandé en France au *JO* du 20 juin 2003. Source : fiche OQLF (dossier [résumé]) ; texte du *JO* non lu.

## 2. Points de vigilance

- [ ] **V1** · étape « Qui a inventé l'e-mail ? » : date du programme d'Ayyadurai : 1978 selon lui, 1980 selon Haigh. La page attribue 1978 à Ayyadurai (« affirme ») et ne donne pas la date de Haigh. → à relire
- [ ] **V2** · étape « Qui a inventé l'e-mail ? » : la page dit « Selon Haigh, le *Washington Post* … a ensuite publié une mise au point de son service de médiation » (attribution ajoutée à l'intégration, une seule source) (« an apology from the newspaper's Ombudsman ») ; la chronique du médiateur n'a pas été lue. → à relire
- [ ] **V3** · étape « Spam et hameçonnage », histoire : le spam de DEC repose sur une seule source secondaire (Templeton). La page évite « le premier spam » (« on le cite souvent comme… »). → à relire
- [ ] **V4** · chiffres et règles de Kaspersky et de Google lus à travers un outil de résumé ([résumé]) : relire les deux pages avant validation. → à relire
- [ ] **V5** · étape « Prouver qui envoie » : RFC 9989 publiée en mai 2026, trouvée par la redirection du Datatracker ; vérifier sa page d'information sur rfc-editor.org (statut, date). → à relire
- [ ] **V6** · étape « Qui peut lire tes e-mails ? », tableau : « L'enveloppe (expéditeur, destinataire) et les lignes Received: » restent visibles avec un chiffrement de bout en bout : déduit de RFC 5321, pas d'une source qui le dit en toutes lettres. → à relire
- [ ] **V7** · étape « De serveur en serveur », vérifie toi-même : noms des menus (« Afficher l'original », « Source du message », « Afficher la source ») non sourcés ; ils varient selon les logiciels. → à relire
- [ ] **V8** · aucune capture d'archive (`archive`) pour les sources du module, sauf Kaspersky (reprise d'`ia-classer`) : lancer `python3 scripts/sources/archiver.py`. → à faire

## 3. Simplifications à valider

- [ ] **S1** · étape « Écrire et envoyer », 🟢 : « comme on dépose une lettre au bureau de poste » ; enveloppe et lettre (🟡). À valider.
- [ ] **S2** · étape « Prouver qui envoie », 🟢 : « SMTP est né dans un petit réseau de chercheur·ses qui se faisaient confiance » : formulation d'ensemble, appuyée par la RFC 7208 (« existing protocols place no restriction ») ; pas de source historique directe. À valider.
- [ ] **S3** · étape « Relever son courrier », 🟡 : « POP … télécharge les messages, souvent en les effaçant du serveur » : comportement par défaut fréquent des logiciels, non sourcé. À valider.
- [ ] **S4** · étape « Qui peut lire tes e-mails ? », 🟢 : « chaque serveur du chemin peut le lire, et les fournisseurs de messagerie d'Alex et de Sam le gardent dans leurs boîtes » : un relais peut lire le message (TLS de proche en proche) ; la durée de conservation n'est pas donnée. À valider.
- [ ] **S5** · glossaire `spam` : « près de la moitié des e-mails envoyés dans le monde en 2025, selon Kaspersky » ; glossaire `dmarc` : définition simplifiée (alignement). À valider.

## 4. Animations

- [ ] **A1** · `Dialogue` (étape 0) : sept étapes d'une soumission sur le port 587 (220, EHLO, STARTTLS, AUTH 235, MAIL FROM / RCPT TO, DATA 354 et point final, 250, QUIT 221). Repli : liste ordonnée avec le dialogue en texte. À valider.
- [ ] **A2** · `Mx` (étape 1) : deux scénarios (tout va bien : 4 étapes ; mx1 en panne : 5 étapes, dont la file d'attente de 30 minutes à 4-5 jours). Repli : les deux listes. À valider.
- [ ] **A3** · `Received` (étape 2) : six étapes ; lignes `Received:`, `DKIM-Signature` et `Authentication-Results` ajoutées en haut ; dates du mardi 24 novembre 2026. Repli : liste ordonnée avec les ajouts et les en-têtes d'origine. À valider.
- [ ] **A4** · `Controle` (étape 3) : trois scénarios × quatre contrôles (authentique : tout pass ; usurpation : SPF et DKIM pass, alignement et DMARC fail, `p=reject` ; transfert : SPF fail, DKIM pass, DMARC pass). Repli : les trois scénarios en texte. À valider.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Traduction anglaise (`src/pages/en/modules/courriel.astro`, animations comprises) relue par une personne anglophone : mêmes faits, mêmes sources, mêmes dates que le français (voir `docs/TRADUCTION.md`).
- [ ] Module validé : ajouter `'courriel': '<date>'` dans `src/data/relecture.ts`.
