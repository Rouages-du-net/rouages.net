# Relecture : Les IA qui prédisent (`/modules/ia-predire/`)

- Page : `src/pages/modules/ia-predire.astro`
- Animations : `src/components/animations/predire/Serie.astro`, `Correlation.astro`, `Boucle.astro` (calculs et données inventées : `src/lib/predire.ts` ; pas de test unitaire)
- Dossier de sources : `docs/sources/ia-predire.md`
- Date de vérification affichée : 1ᵉʳ novembre 2026 (`<MiseAJour date="2026-11-01" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif />` et `verifie="2026-11-29"` ; paragraphe sur le règlement européen « État au 29 novembre 2026 ».
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; 🔴, encarts et sources inchangés sur le fond).

## 1. Faits à vérifier

- [ ] **F1** · étape « Prévoir le temps », 🟢/🟡 : prévision physique puis IA entraînées sur la météo passée ; plus rapides, moins d'énergie ; besoin des données d'observation. Source : ECMWF 2025 ; Lam et al. 2023. → Vérifié : rien à changer (ton repris).
- [ ] **F2** · étape « Prévoir le temps », 🔴 : GraphCast (*Science*, 2023), réanalyses, centaines de variables, 10 jours, 0,25°, moins d'une minute, meilleur sur 90 % des 1 380 critères. Source : Lam et al. 2023 (résumé). → Vérifié (citation du résumé dans le dossier) : rien à changer.
- [ ] **F3** · étape « Prévoir le temps », 🔴 : 25 février 2025, AIFS opérationnel à l'ECMWF ; jusqu'à 20 % de mieux (trajectoire des cyclones) ; environ 1 000 fois moins d'énergie. Source : ECMWF 2025. → Vérifié : rien à changer.
- [ ] **F4** · étape « Prévoir le temps », histoire : Richardson 1922, six semaines de calcul, hausse de 145 mb en 6 h ; « usine à prévisions », 64 000 calculateurs. Source : Richardson 1922 (Internet Archive). → Vérifié (citations du dossier) : rien à changer.
- [ ] **F5** · étape « Prévoir le temps », histoire : 1950, Charney, Fjørtoft, von Neumann, quatre prévisions à 24 h, ENIAC à Aberdeen ; 24 h de calcul ; « rêve de Richardson » ; 100 000 cartes perforées. Source : *Tellus* 1950 (lu) ; Yang 2025. → Vérifié : rien à changer.
- [ ] **F6** · étape « Prévoir le temps », histoire : « Mrs K. von Neumann », Klára von Neumann, a enseigné la programmation de l'ENIAC et vérifié le programme. Source : remerciements de *Tellus* 1950 ; identification par Dyson (seconde main). → Corrigé le 29/11/2026 : source ajoutée, Computer History Museum 2022 (Klári von Neumann, programmeuse de l'ENIAC) ; l'identification reste de seconde main, cohérente.
- [ ] **F7** · étape « Prévoir le temps », mythe : l'ECMWF présente IA et physique comme complémentaires. Source : ECMWF 2025 (« We see the AIFS and IFS as complementary »). → Vérifié : rien à changer.
- [ ] **F8** · étape « Prévoir la consommation », 🟢/🟡 : l'électricité se stocke mal ; séries temporelles ; méthodes naïves aveugles à la vague de froid. Source : aucune pour « se stocke mal » (fait d'usage) ; animation. → Vérifié : fait d'usage, rien à changer (ton repris).
- [ ] **F9** · étape « Prévoir la consommation », 🔴 : régression a + b × week-end + c × (15 °C − température), moindres carrés ; RTE, 2 400 MW par degré en moins (2019). Source : code `ajuster` ; Connaissance des énergies (secondaire). → Corrigé le 29/11/2026 : formule précisée (« quand il fait moins de 15 °C », le code prend max(0, 15 − t)) ; voir V1 pour RTE.
- [ ] **F10** · étape « Prévoir la consommation », histoire : comparer à une méthode naïve. Source : aucune dans le dossier (bonne pratique de prévision). → À trancher : principe de méthode sans source (une référence de prévision, par exemple un manuel de séries temporelles, serait utile) ; laissé tel quel. → Décidé le 20/12/2026 (D13) : gardé tel quel (recommandation acceptée).
- [ ] **F11** · étape « Prédire n'est pas expliquer », 🟡/🔴 : corrélation, cause commune ; Pearson de −1 à 1 ; corrélation partielle ; essais contrôlés. Source : définitions ; code `correlation`, `residus`. → Vérifié : le code calcule bien une corrélation partielle (corrélation des résidus après régression linéaire sur la température) ; rien à changer.
- [ ] **F12** · étape « Prédire n'est pas expliquer », histoire : Messerli 2012, *NEJM*, r = 0,79, 23 pays, Suisse en tête, trois explications, niveau de vie jugé insuffisant, environ 400 g par an pour un Nobel de plus. Source : Messerli 2012 (lu). → Vérifié : rien à changer.
- [ ] **F13** · étape « Prédire les délits ? », 🟢/🟡 : les logiciels apprennent sur les délits enregistrés ; boucle de rétroaction ; renvoi vers « Les IA qui décident pour nous ». Source : Lum et Isaac 2016 ; Lum (AAAS 2017). → Vérifié : rien à changer (ton repris).
- [ ] **F14** · étape « Prédire les délits ? », 🔴 : Ensign et al. 2018, boucle qui s'emballe « quel que soit le taux réel » ; signalements des habitant·es atténuent sans supprimer ; corriger les entrées du modèle. Source : Ensign et al. 2018 (résumé). → Vérifié (résumé relu : « change the inputs… in a black-box manner ») : rien à changer.
- [ ] **F15** · étape « Prédire les délits ? », histoire : Mohler et al. 2015, Los Angeles et Kent, 1,4 à 2,2 fois plus de délits prédits que les analystes, baisse moyenne de 7,4 % ; deux cofondateurs de PredPol, cinq actionnaires sur sept. Source : Mohler et al. 2015 (lu). → Vérifié : rien à changer.
- [ ] **F16** · étape « Prédire les délits ? », histoire : Lum et Isaac 2016, Oakland, arrestations de 2010, deux quartiers, environ 200 fois plus d'arrestations ; enquête nationale ; personnes noires visées environ deux fois plus ; +20 % ; « prédit la police future ». Source : Lum et Isaac 2016 (lu) ; FAQ HRDAG. → Vérifié : rien à changer ; la page présente bien l'étude comme une application rétrospective (« aurait visé »), comme le demande le dossier.
- [ ] **F17** · étape « Prédire les délits ? », histoire : The Markup 2021, 5,9 millions de prévisions, 38 services, au moins 84 % ; réponse de l'entreprise. Source : The Markup 2021. → Vérifié : rien à changer ; les deux parties sont présentées.
- [ ] **F18** · étape « Prédire les délits ? », histoire : règlement européen, art. 5, depuis le 2 février 2025, évaluations de personnes « uniquement sur la base du profilage » ; pas les prévisions par lieux. Source : règlement (UE) 2024/1689. → Corrigé le 29/11/2026 : « État au 29 novembre 2026 » ; aucune modification de l'art. 5 trouvée (omnibus de juillet 2026, résumé seulement).
- [ ] **F19** · étape « Prédire les délits ? », mythe : les données de police disent où la police a cherché. Source : Lum et Isaac ; Lum (AAAS). → Vérifié : rien à changer.
- [ ] **F20** · bilan : cinq questions à poser à une prédiction. Source : reprend les étapes. → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · Le chiffre de RTE (2 400 MW par degré) ne reposait que sur une source secondaire (Connaissance des énergies). → Corrigé le 29/11/2026 : synthèse de RTE pour l'hiver 2018-2019 (« pour chaque degré en moins, la consommation peut augmenter jusqu'à 2 400 MW »), lue et ajoutée en source primaire ; texte : « RTE indiquait en 2018 et en 2019… notamment lors d'une vague de froid sévère et durable ».
- [ ] **V2** · Identification de « Mrs K. von Neumann » à Klára von Neumann : de seconde main (Dyson cité par un blog). → Corrigé le 29/11/2026 : deuxième source, CHM 2022 (Klári von Neumann programmait l'ENIAC) ; la page garde l'identification. → À trancher : une source qui fasse explicitement le lien avec l'article de 1950 (Dyson, *Turing's Cathedral*, p. 104) serait préférable ; Smithsonian non lu (403). → Décidé le 20/12/2026 (D35) : gardé ; Tellus (1950) et W. Martin (NOAA, AMS 2020), qui identifie Klára von Neumann, ajoutés aux sources (Dyson non lu).
- [ ] **V3** · Légende de `Boucle` en mode corrigé, taux égaux : « le modèle ne s'enferme plus dans A », alors que la patrouille reste en A 47 jours sur 60 (les 13 jours en B sont presque tous ceux d'exploration). → Corrigé le 29/11/2026 : « La patrouille passe encore en B un jour sur cinq : à présence égale, les deux quartiers ont à peu près le même taux de délits, et B ne passe plus pour calme. »
- [ ] **V4** · Dates du 1ᵉʳ novembre 2026 (vérification et « État au »). → Corrigé le 29/11/2026 : 29 novembre 2026 partout.

## 3. Simplifications à valider

- [ ] **S1** · Données inventées (pays imaginaire, glaces, deux quartiers) ; seul l'ordre de grandeur de 2,4 GW par degré vient de RTE. → Vérifié : dit dans les notes des trois animations ; rien à changer.
- [ ] **S2** · La méthode « corrigée » de la boucle (taux par jour de patrouille + exploration un jour sur cinq) illustre le principe d'Ensign et al. sans être leur intervention exacte. → Vérifié : le 🔴 dit « par exemple » ; dossier complété ; rien à changer.
- [ ] **S3** · Un seul gestionnaire et une seule variable météo (température) pour la consommation. → Vérifié : simplification annoncée (« un modèle qui tient compte du jour de la semaine et de la température ») ; rien à changer.
- [ ] **R92-1** · étape `meteo`, 🟢/🟡/🔴 : un paragraphe ajouté à chaque niveau pour annoncer le lien avec la suite (la météo, appuyée sur les lois physiques et les données du passé ; la température prévue resservira pour la consommation ; les étapes suivantes montrent ce qui se passe quand ces appuis manquent : corrélation sans mécanisme, prédiction qui modifie ses propres données). Aucun fait nouveau. → à relire

## 4. Animations

- [ ] **A1** · `Serie` (étape 1) : 28 jours connus, 7 à prévoir, quatre méthodes, vague de froid facultative. Rejoué : erreurs 8,23 / 4,81 / 2,77 / 0,56 GW sans vague, 27,17 / 19,10 / 19,10 / 0,76 GW avec vague ; le dernier jour connu est un dimanche (légende juste). Repli (8,2 ; 4,8 ; 2,8 ; 0,6 ; « 19 à 27 » ; 0,8) conforme. → Vérifié : rien à changer.
- [ ] **A2** · `Correlation` (étape 2) : 60 journées, corrélation 0,918, partielle 0,016 ; « interdire les glaces » laisse le total de coups de soleil inchangé. Repli (0,92 ; 0,02) conforme. → Vérifié : rien à changer.
- [ ] **A3** · `Boucle` (étape 3) : deux quartiers, 60 jours ; naïf : toujours A, 0 délit enregistré en B (taux égaux ou B double) ; corrigé : 13 jours en B (taux égaux), 46 (B double). Repli conforme (« la patrouille va toujours en A, et aucun délit n'est enregistré en B »). → Corrigé le 29/11/2026 : légende du cas corrigé à taux égaux (V3).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-predire': '<date>'` dans `src/data/relecture.ts`.
