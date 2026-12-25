# Relecture : Les ondes : Wi-Fi, 4G, 5G (`/modules/ondes/`)

- Page : `src/pages/modules/ondes.astro`
- Animations : `src/components/animations/ondes/Onde.astro`, `Constellation.astro`, `Canaux.astro`, `Csma.astro`, `Cellules.astro` (calculs : `src/lib/ondes.ts`, testés par `tests/unit/ondes.test.ts` ; parcours dans `tests/navigateur/interactions.spec.ts`)
- Dossier de sources : `docs/sources/ondes.md`
- Date de vérification affichée : 25 décembre 2026 (`<MiseAJour date="2026-12-25" evolutif=… />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (nombre de sites, expertises sanitaires en cours, attributions de fréquences à venir) ; « état au 25 décembre 2026 » dans les encarts « Qui décide ? » des étapes 5, 6 et 7.
- Préparée le 25 décembre 2026 (avec un assistant d'IA), en même temps que le module ; voir `docs/relecture/README.md`

## 1. Faits à vérifier

- [ ] **F1** · étape « Une onde », 🟢 et 🟡 : Wi-Fi à 2,4 GHz = 12 cm ; FM 100 MHz = 3 m ; 26 GHz ≈ 1 cm. Source : calcul λ = c/f.
- [ ] **F2** · étape « Une onde », 🔴 : formule de l'espace libre ; ×10 en fréquence = +20 dB. Source : UIT-R P.525-5, équation (6).
- [ ] **F3** · étape « Une onde », mythe : ondes radio non ionisantes, effet connu à forte puissance = échauffement. Sources : brochure ANFR ; décret 2002-775 (limites ICNIRP). Formulation « bien moins énergétiques » sans chiffre.
- [ ] **F4** · étape « Des bits sur une onde », 🔴 : 5G jusqu'à 1024-QAM (descendant) ; Wi-Fi 6 1024-QAM, Wi-Fi 7 4096-QAM. Sources : 3GPP TS 38.300 v17 § 5.1 ; Wi-Fi Alliance.
- [ ] **F5** · étape « Des bits sur une onde », histoire : équipe du CSIRO (cinq noms), radioastronomie, brevet australien de 1992, accordé aux États-Unis en 1996. Sources : The Conversation 2012 ; Patentology 2012 (dépôts 1992-1993).
- [ ] **F6** · étape « Des bits sur une onde », « Qui décide ? » : 205 M$ en 2009 (14 entreprises), plus de 220 M$ en 2012, plus de 430 M$ ; accusations (« patent troll » financé par l'État, absent de la première norme, tribunal texan) ; défense (brevet resté valide après réexamens) ; Wi-LAN ; reprise dans 802.11a/g. Sources : The Conversation ; Patentology ; iTnews. Voir V6.
- [ ] **F7** · étape « Bandes et canaux », 🟡 et 🔴 : bandes Wi-Fi françaises (2 400-2 483,5 ; 5 150-5 350 ; 5 470-5 725 ; 5 945-6 425 MHz) ; décision Arcep 2021-2184 ; décision UE 2021/1067 ; canaux 13 à 2,4 GHz, centres 2 407 + 5n ; canaux 1, 6, 11 sans chevauchement ; Wi-Fi 7 à 320 MHz. Sources : Arcep (2021 et consultation 2025) ; noyau Linux ; Extreme Networks ; Wi-Fi Alliance.
- [ ] **F8** · étape « Bandes et canaux », histoire et mythe : brevet US 2 292 387 (dates, nom légal, torpilles, rouleaux, 88 et 7 fréquences) ; EFF 1997, NIHF 2014 ; 802.11-1997 avec une radio à saut de fréquence ; Bluetooth 79 ou 40 canaux ; le Wi-Fi actuel repose sur l'OFDM. Sources : brevet ; NIHF ; IEEE ; Bluetooth SIG ; dossier `informatique.md`. Voir V2.
- [ ] **F9** · étape « Écouter avant de parler », 🔴 : DIFS, SIFS, fenêtre doublée (32 à 1 024 « selon la radio »), terminal caché, RTS/CTS. Sources : cours Purdue (CWmin 31, CWmax 1023 en 802.11b) ; arXiv 1607.07021 (dossier).
- [ ] **F10** · étape « Écouter avant de parler », histoire : Abramson, université d'Hawaï, îles, 1970, accusé de réception et délais différents, environ 18 %, en service en juin 1971, inspiration d'Ethernet puis du sans-fil. Sources : Abramson 1970, 1985 ; Computer History Museum.
- [ ] **F11** · étape « Écouter avant de parler », « Qui décide ? » : 802.11 approuvée le 26 juin 1997, ax en 2021, be en 2024 ; présidences Vic Hayes (jusqu'en 2000) et Dorothy Stanley (jusqu'en 2024) ; Wi-Fi Alliance 1999, nom en 2000. Sources : IEEE SA ; honor roll ; Wi-Fi Alliance.
- [ ] **F12** · étape « Cellules », 🟡 et 🔴 : 70 à 90 MHz par opérateur à 3,5 GHz ; le réseau décide le transfert sur rapports de mesure ; 54 698 sites 5G autorisés et 68 817 sites 4G au 1er septembre 2026 ; bandes 700 MHz, 2,1 GHz, 3,5 GHz ; 26 GHz absente. Sources : Arcep ; TS 38.300 § 9.2.3 ; observatoire ANFR. Voir V7.
- [ ] **F13** · étape « Cellules », histoire et « Qui décide ? » : CEPT, Groupe spécial mobile, début des années 1980 ; protocole d'accord 1987 ; ETSI janvier 1988 ; Paris puis Sophia Antipolis ; 3GPP 1998, sept organismes (pays associés). Sources : 3GPP (deux pages) ; ETSI. Les pays des organismes (Japon, États-Unis, Chine, Europe, Inde, Corée du Sud) sont de connaissance commune : à confirmer.
- [ ] **F14** · étape « Qui attribue les fréquences ? » : domaine public ; rôles de l'ANFR et de l'Arcep ; sept administrations, Arcom et Arcep ; sites de plus de 5 W ; enchères 5G de 2020 (dates, montants, répartition). Sources : Arcep (trois pages).
- [ ] **F15** · étape « Ta position » : précision de la localisation par les antennes (2009) ; L34-1 (acheminement, consentement, urgence, injonction du Premier ministre, un an, jamais le contenu). Sources : QE 28047 ; CPCE L34-1.
- [ ] **F16** · étape « Santé », 🟡 : CIRC 2B (2011) ; revue OMS 2024 (63 études, aucun lien, 10 ans) ; priorité de réévaluation (2024) ; Anses « peu probable » à 3,5 GHz, données insuffisantes à 26 GHz. Sources : CIRC ; Lancet Oncology ; texte des auteurs (UOW) ; Maire-info ; Siècle Digital. Voir V1.
- [ ] **F17** · étape « Santé », 🔴 : valeurs limites (28 ; 1,375 √f ; 61 V/m ; 2 W/kg) ; mesures 2024 (2 373 lieux, 0,48 et 1,2 V/m, 3,8 % > 6 V/m, points atypiques). Sources : décret 2002-775 ; ANFR (analyse 2024).
- [ ] **F18** · étape « Santé », « Qui décide ? » et mythe : associations (« stupéfiante » incertitude), moratoire de Lille ; avis EHS de 2018 ; loi 2015-136, art. 7 ; citation de Jonathan Samet (« pourrait y avoir un risque »). Sources : Maire-info ; QE 17569 ; Légifrance ; CIRC.
- [ ] **F19** · encarts « Vérifie toi-même » : `nmcli device wifi list` (colonnes CHAN, SIGNAL) ; `netsh wlan show interfaces` et `show networks mode=bssid` ; Cartoradio (antennes de plus de 5 W, mesures) ; mesure gratuite (environ 3 000 par an). Sources : nmcli ; Microsoft ; brochure ANFR. Voir V4.
- [ ] **F20** · glossaire : nouveaux termes `onde-radio`, `frequence`, `modulation`, `wifi`, `csma-ca`, `antenne-relais`, `anfr` ; définition d'`arcep` complétée (« attribue aux opérateurs leurs fréquences mobiles ») ; termes réutilisés : `bit`, `box`, `paquet`, `arcep`.
- [ ] **F21** · `src/data/profs.ts` : fiche « ondes » (1 h 30, SNT, thèmes « Internet » et « Localisation, cartographie et mobilité », intitulés recopiés du programme de 2019) et trois questions « Teste-toi » (ecouter, modulation, position).

## 2. Points de vigilance

- [ ] **V1** · ANSES : le site anses.fr a refusé l'accès (page anti-robots, non contournée). Ses avis de 2018, 2021 et 2022 sont cités d'après des relais (Maire-info, Siècle Digital, réponse ministérielle). La revue de 2024 est citée d'après le texte de ses auteurs, pas l'article. Proposition : lire les avis et l'article originaux et, si possible, les citer directement.
- [ ] **V2** · Hedy Lamarr : « les historiens de la radio citent d'autres travaux antérieurs ou parallèles » repose sur les métadonnées de Scholtz (1982) et Price (1983), non lus (comme dans `informatique.md`).
- [ ] **V3** · Canaux qui se chevauchent : la règle « 1, 6, 11 » et la distinction « même canal / canal voisin » viennent d'un billet d'entreprise (Extreme Networks), pas de la norme. À recouper avec une source primaire ou universitaire.
- [ ] **V4** · Commandes : vérifier en vrai les colonnes `CHAN` et `SIGNAL` de `nmcli device wifi list` et les champs de `netsh wlan show interfaces` (la page Microsoft lue date de Windows Server 2008 R2).
- [ ] **V5** · Précision de la localisation (« quelques centaines de mètres en ville, plusieurs kilomètres à la campagne ») : réponse ministérielle de 2009 ; les antennes sont plus denses aujourd'hui.
- [ ] **V6** · CSIRO : sujet controversé, présenté avec les deux parties ; la devise des montants n'est pas précisée par la source (le module écrit « dollars »). Vérifier l'équilibre.
- [ ] **V7** · Chiffres des sites : observatoire au 1er septembre 2026, le dernier trouvé (les éditions de novembre et décembre n'ont pas été trouvées). À mettre à jour à la relecture.
- [ ] **V8** · Wi-Fi 6 GHz : la décision (UE) 2025/913 et sa transposition française (consultation de septembre 2025) n'ont pas été suivies jusqu'à leur adoption. Le module ne parle que de la décision de 2021.
- [ ] **V9** · Équilibre de l'étape « Santé » : ni alarmiste ni dénigrante ? Les inquiétudes, l'EHS et la précaution légale sont présentées ; la réévaluation prévue du CIRC aussi.

## 3. Simplifications à valider

- [ ] **S1** · Animation `Constellation` : bruit gaussien blanc, pas d'échos ni d'OFDM ; symboles tirés au hasard (graine fixe).
- [ ] **S2** · Animation `Canaux` et étape 2 : un réseau Wi-Fi « occupe environ 20 MHz » (802.11b : environ 22 MHz ; canaux plus larges en 802.11n et suivants) ; forme du spectre dessinée en trapèze.
- [ ] **S3** · Animation `Cellules` : puissance d'émission 46 dBm, perte en espace libre à 1 km puis 35 dB par décade, pas d'évanouissements ni de délai de déclenchement (« time to trigger »), marge de 3 dB ; seul le principe est fidèle.
- [ ] **S4** · Animation `Csma` : tous les appareils ont toujours quelque chose à envoyer ; fenêtre de 16 à 1 024, trame de 10 créneaux, pas de DIFS ni d'ACK modélisés en temps ; après une réussite, l’appareil qui a parlé retire un compteur dans la fenêtre minimale.
- [ ] **S5** · Étape 3, 🟡 : « avec dix appareils actifs, chacun n'a qu'environ un dixième du temps » : vrai si tous émettent sans arrêt ; en pratique, beaucoup d'appareils sont silencieux.
- [ ] **S6** · Étape 4, 🟡 : « basses fréquences pour la portée, hautes fréquences pour le débit » : résumé (le débit dépend surtout de la largeur de bande disponible, plus grande en hautes fréquences).

## 4. Animations

- [ ] **A1** · `Onde` (étape 0) : 7 services, λ calculée, sinusoïde sur une règle de 30 cm, perte à 100 m comparée à la FM. Repli : liste des 7 services avec λ et perte.
- [ ] **A2** · `Constellation` (étape 1) : 4, 16 ou 64-QAM, 4 niveaux de bruit (σ 0,03 à 0,2), 12 symboles pas à pas, erreurs et bits faux comptés. Repli : principe et exemple chiffré (0, 1 et 7 erreurs sur 12).
- [ ] **A3** · `Canaux` (étape 2) : deux curseurs de 1 à 13, recouvrement en MHz, trois cas (même canal, recouvrement partiel, aucun). Repli : texte.
- [ ] **A4** · `Csma` (étape 3) : 2, 4 ou 8 appareils, 8 tours puis un bilan sur 200 tours (collisions, trames par appareil, part utile). Repli : principe et bilans chiffrés.
- [ ] **A5** · `Cellules` (étape 4) : 17 positions de 500 m, niveaux de trois antennes, bascules aux km 2,5 et 6,5. Repli : texte et kilomètres des bascules.
- [ ] **A6** · Aucune animation ne boucle ni n'a de mouvement continu.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Traduction anglaise (`src/pages/en/modules/ondes.astro`, animations comprises) relue par une personne anglophone : mêmes faits, mêmes sources, mêmes dates que le français (voir `docs/TRADUCTION.md`).
- [ ] Module validé : ajouter `'ondes': '<date>'` dans `src/data/relecture.ts`.
