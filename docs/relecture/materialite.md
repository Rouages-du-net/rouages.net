# Relecture : La matérialité du numérique (`/modules/materialite/`)

- Page : `src/pages/modules/materialite.astro`
- Animations : `src/components/animations/materialite/Trajet.astro`, `Electricite.astro`, `Telephone.astro`, `Estimations.astro`, `Dechets.astro` (données : `src/data/materialite.ts`)
- Dossier de sources : `docs/sources/materialite.md` (§ 1 à 10) ; mise à jour du 25 novembre 2026 : `docs/sources/mises-a-jour-2026-11-25.md`, § 5
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif="procès de l’Eagle S, chiffres de l’AIE et des entreprises" />` et `verifie="2026-11-29"` ; « état au 29 novembre 2026 » pour l'Eagle S (voir V1).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés hors corrections notées ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « Où passe ton message ? », 🟢 : plus de 1,5 million de km de câbles sous-marins. Source : TeleGeography [C1] (« over 1.5 million kilometers of submarine cables in service », début 2026). → Corrigé le 29/11/2026 : « sont en service entre les continents » (périmètre du chiffre, point d'attention du dossier).
- [ ] **F2** · étape « Où passe ton message ? », 🟡 : câble de la taille d'un tuyau d'arrosage, posé sur le fond ; ≈ 200 pannes par an, deux tiers dues à la pêche et aux ancres ; une soixantaine de navires câbliers ; 51 jours de réparation en moyenne en 2024. Sources : [C1], [C2], `internet.md`. → Vérifié (dossier : « une soixantaine », pas un chiffre exact) : rien à changer.
- [ ] **F3** · étape « Où passe ton message ? », 🔴 : Google, Meta, Microsoft, Amazon « utilisaient 75 % de la capacité des câbles en 2025 ». Source : `internet.md` (75 % de la **capacité utilisée**). → Corrigé le 29/11/2026 : « représentaient 75 % de la capacité utilisée des câbles en 2025 ».
- [ ] **F4** · étape « Où passe ton message ? », 🔴 : 2Africa (45 000 km, plus de 33 pays) « achevé en 2025 ». Source : `internet.md` (cœur achevé le 19/11/2025). → Corrigé le 29/11/2026 : « le cœur du câble 2Africa… est achevé en novembre 2025 ».
- [ ] **F5** · étape « Où passe ton message ? », histoire : mer Rouge, février 2024, trois câbles, ancre d'un cargo touché par un missile houthi ; Eagle S, 25 décembre 2024, démenti russe ; cour d'appel d'Helsinki en août 2026. Sources : `internet.md`, [C4], [C5] (voir V1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F6** · étape « Où passe ton message ? », mythes : satellites = 0,37 % de la capacité internationale des États-Unis (FCC via TeleGeography) ; aucune panne due aux requins entre 2007 et 2014 (ICPC via TeleGeography). Source : [C1]. → Vérifié : rien à changer.
- [ ] **F7** · étape « L'usine à calcul », 🟢 : en 2025, près de 500 TWh, un peu plus de 1,5 % de l'électricité mondiale, plus de 15 % de hausse. Source : AIE, *Key Questions on Energy and AI* (avril 2026 ; `mises-a-jour-2026-11-25.md` § 5.1 : « almost 500 TWh, or slightly more than 1.5% » et « 485 TWh in 2025 »). → Corrigé le 29/11/2026 : « près de 500 TWh (485 selon l'AIE) », pour accorder la page avec l'animation (485) ; le rapport donne les deux valeurs.
- [ ] **F8** · étape « L'usine à calcul », 🟡 : l'IA n'est pas encore la majorité ; doublement d'ici 2030 ; concentration régionale. Source : AIE [D1], [D2]. → Vérifié : rien à changer.
- [ ] **F9** · étape « L'usine à calcul », 🔴 : eau prélevée, rejetée, consommée ; Google ≈ 41 milliards de litres consommés en 2025 (+34 %) ; sites refroidis à l'air ; eau « compensée ». Source : Google, rapport 2026 (`mises-a-jour-2026-11-25.md` § 5.2), [D8]. → Vérifié (dossier de mise à jour, [lu]) : rien à changer.
- [ ] **F10** · étape « L'usine à calcul », 🔴 : chiffres français = estimations de modèle ; ADEME et RTE ne mesurent pas la même chose. Source : [D5], [D7]. → Vérifié : rien à changer.
- [ ] **F11** · étape « L'usine à calcul », mythe : plus de la moitié des usages numériques des Français hébergés à l'étranger. Source : ADEME [D4][D5] (≈ 53 % ; 13,79 TWh à l'étranger contre 9,91 TWh en France en 2024). → Vérifié : rien à changer.
- [ ] **F12** · étape « Avant d'être allumé », 🟢 : la fabrication représente la grande majorité de l'empreinte carbone d'un smartphone. Source : ADEME Impact CO₂ (dans `<Sources>`, absent du dossier), Apple [M1]. → Corrigé le 29/11/2026 : Impact CO₂ ouvert (80,2 kg CO₂e, fabrication 79,3 kg, 99 %) et noté au dossier (§ 10) ; « (99 % selon l'ADEME) » ajouté.
- [ ] **F13** · étape « Avant d'être allumé », 🟡 : en France, fabrication 60 %, usage 40 % ; terminaux 50 % (ADEME et Arcep, données 2022). Source : [D4]. → Vérifié : rien à changer.
- [ ] **F14** · étape « Avant d'être allumé », 🔴 : 2,5 % (données 2020) puis 4,4 % (données 2022), surtout par changement de méthode. Source : [D4]. → Vérifié : rien à changer.
- [ ] **F15** · étape « Avant d'être allumé », mythes : le cobalt sert surtout aux batteries, de plus en plus celles des voitures ; les terres rares ne sont pas rares. Sources : USGS [M2][M6], Cobalt Institute [M3]. → Vérifié : rien à changer.
- [ ] **F16** · animation `Telephone` (données `PIECES`) : cobalt RDC 73 %, Indonésie 14 % ; Amnesty 2016, enfants « parfois de 7 ans » ; terres rares Chine 69 %, recyclage < 1 % ; tantale RDC 52 %, Rwanda 16 %, rapport de l'ONU via l'AP et démenti rwandais (« état au 6 novembre 2026 ») ; TSMC 129 millions de m³ en 2024, camions-citernes en 2021. Sources : [M2] à [M8], [D9], [D11]. → Vérifié (conforme au dossier et à ses formulations sûres) : rien à changer. → À trancher : la mention « état au 6 novembre 2026 » du coltan n'a pas été revérifiée ce jour (rapport de l'ONU lu seulement via l'AP).
- [ ] **F17** · étape « Une requête, combien ? », 🟢 : les chiffres publiés varient « de 1 à 100 ». Source : tableau du dossier § 5 (0,24 Wh à plusieurs dizaines de Wh ; eau 0,26 mL à 45 mL, facteur 170). → Corrigé le 29/11/2026 : « de 1 à plus de 100 ».
- [ ] **F18** · étape « Une requête, combien ? », 🟡 : cinq raisons (périmètre, année, électricité, tâche, qui publie). Source : dossier § 5 (« Pourquoi les chiffres varient »). → Vérifié : rien à changer.
- [ ] **F19** · étape « Une requête, combien ? », 🔴 : Freitag *et al.* 2,1 à 3,9 % ; Arcep « 3 à 4 % » ; Luccioni et Strubell sur les modèles « à tout faire ». Sources : [O11] (résumé seulement), [O14], [O10] (voir V3). → Corrigé le 29/11/2026 : voir V3 ; Freitag lu en résumé seulement (signalé dans le dossier).
- [ ] **F20** · étape « Une requête, combien ? », mythes : erreur de conversion du chiffre de la vidéo, corrigée en 2020 ; supprimer ses mails change peu. Sources : Carbon Brief [O3], BBC [O2]. → Vérifié : rien à changer.
- [ ] **F21** · animation `Estimations` (données `ESTIMATIONS`) : Google 0,3 Wh (2009) ; de Vries ≈ 3 Wh (2023) ; Epoch ≈ 0,3 Wh (2025) ; Altman 0,34 Wh ; Gemini 0,24 Wh, 0,26 mL ; Mistral 1,14 g, 45 mL ; agent « plusieurs dizaines de Wh » (barre à 40 Wh) ; vidéo 36 g. Sources : [O1] à [O9], [D2]. → Vérifié (conforme au tableau du dossier § 5) : rien à changer ; la barre « agent » à 40 Wh est une valeur choisie dans « plusieurs dizaines », que la donnée qualifie d'« ordre de grandeur lu sur un graphique ».
- [ ] **F22** · étape « Et après ? », 🟢 : 62 Mt en 2022, 7,8 kg par personne ; petite partie recyclée de façon documentée. Source : GEM 2024 [W1][W2]. → Vérifié : rien à changer.
- [ ] **F23** · étape « Et après ? », 🟡 : téléphones, ordinateurs portables et routeurs ≈ 8 % ; Europe 17,6 kg et 42,8 % ; Afrique < 1 %. Source : [W1]. → Vérifié : rien à changer.
- [ ] **F24** · étape « Et après ? », 🔴 : ≈ 18 Mt dans le secteur informel ; femmes enceintes et enfants ; réparateur·rices d'Accra, Lagos, Nairobi. Source : [W1] ; réparation : point d'attention du dossier (sans source propre, voir V4). → Vérifié pour les chiffres de l'ONU ; voir V4.
- [ ] **F25** · étape « Et après ? », histoire : Agbogbloshie, mythe démonté par van der Velden et Oteng-Ababio ; moins d'un demi-km² ; voitures et métaux ; rasé en juillet 2021 ; ≈ 10 000 ferrailleurs. Sources : [W3], [W5]. → Corrigé le 29/11/2026 : ajout « Les dangers, eux, étaient bien réels : câbles brûlés, plomb, mercure » (point d'attention du dossier : « ne pas nier les dangers ») ; faits conformes.
- [ ] **F26** · étape « Et après ? », mythe : 22,3 % recyclés = documentés. Source : [W1]. → Vérifié : rien à changer.
- [ ] **F27** · animation `Dechets` : 13,8 / 18 / 5,1 / 3,3 Mt ; smartphone 80,2 kg CO₂e (ADEME), 99 % fabrication ; 5 ans au lieu de 2 divise par 2,5. Sources : [W1], Impact CO₂. → Vérifié (Impact CO₂ ouvert ce jour ; 5 / 2 = 2,5) : rien à changer.
- [ ] **F28** · animation `Electricite` (données `ELEC_MONDE`, `ELEC_FRANCE`) : 415 (2024), 485 (2025), 950 (2030), 1 200 TWh (2035, « scénario de référence 2025 ») ; France 10 TWh (2024), 36,7 TWh (2035, Tendanciel). Sources : AIE 2025 et 2026, [D5] (voir S3). → Corrigé le 29/11/2026 : voir S3.
- [ ] **F29** · bilan : cinq points, dont « un peu plus de 1,5 % (2025) » et « 60 % ». Source : reprise des étapes. → Vérifié : rien à changer.
- [ ] **F30** · glossaire : `cable-sous-marin`, `datacenter`. → Vérifié : définitions justes ; rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Où passe ton message ? », histoire : « État au 6 novembre 2026 : la cour d'appel d'Helsinki a relancé la procédure en août 2026 » ; l'état de la procédure a pu changer (délai de recours devant la Cour suprême jusqu'au 26 octobre 2026). → Corrigé le 29/11/2026 : *The Record* relu (décision non définitive, recours possible devant la Cour suprême, officiers partis) ; aucune décision de la Cour suprême trouvée (presse et liste finlandaise des autorisations de recours) ; texte : « État au 29 novembre 2026 : le tribunal d'Helsinki s'était déclaré incompétent en octobre 2025, mais la cour d'appel a relancé la procédure le 27 août 2026. Cette décision pouvait encore être portée devant la Cour suprême, et les trois officiers ont quitté la Finlande. » → À trancher : vérifier sur le site de la Cour suprême finlandaise (KKO) si un recours a été admis.
- [ ] **V2** · étape « L'usine à calcul » et animation `Electricite` : le *World Energy Outlook 2026* de l'AIE (19/11/2026) donnerait jusqu'à 1 000 TWh en 2030 (presse) ; non lu. → À trancher : rapport toujours non lu (iea.org en 403 selon la mise à jour du 25/11) ; chiffres de la page laissés à ceux de *Key Questions on Energy and AI*.
- [ ] **V3** · étape « Une requête, combien ? », 🔴 : « Les chercheuses Sasha Luccioni et Emma Strubell ont montré… » : l'article (arXiv 2311.16863) a trois auteur·rices, dont Yacine Jernite (voir `<Sources>`). → Corrigé le 29/11/2026 : « Les chercheuses Sasha Luccioni et Emma Strubell, avec Yacine Jernite, ont montré… ».
- [ ] **V4** · étape « Et après ? », 🔴 : « des réparateur·rices très qualifié·es prolongent la vie des appareils » à Accra, Lagos, Nairobi : affirmation tirée d'un point d'attention du dossier, sans source citée. → À trancher : aucune source dédiée ouverte ce jour ; à sourcer (étude sur la réparation en Afrique de l'Ouest et de l'Est) ou à reformuler.
- [ ] **V5** · étape « L'usine à calcul », 🟢 et animation : la page disait « près de 500 TWh », l'animation « 485 TWh » ; deux valeurs du même rapport AIE. → Corrigé le 29/11/2026 : « près de 500 TWh (485 selon l'AIE) ».
- [ ] **V6** · `<Sources>` : l'ADEME Impact CO₂ et le rapport Google 2026 sont dans `<Sources>` mais pas dans le dossier principal (seulement dans la mise à jour du 25/11 pour Google). → Corrigé le 29/11/2026 : Impact CO₂ noté au dossier (§ 10).
- [ ] **V7** · `docs/SOURCES.md`, « Liens morts » : aucune entrée de `<Sources>` n'a de lien d'archive. → À trancher : non ajoutés.

## 3. Simplifications à valider

- [ ] **S1** · étape « Où passe ton message ? », 🟢 et animation `Trajet` : trajet Paris → Marseille → Lagos par un seul câble. Réalité : plusieurs chemins possibles, et Lagos n'est pas desservi seulement depuis Marseille ; l'animation se dit « schéma, pas une carte exacte ». → Vérifié : acceptable ; rien à changer.
- [ ] **S2** · étape « L'usine à calcul », 🟢 : « allumés jour et nuit ». Exact pour l'essentiel. → Vérifié : rien à changer.
- [ ] **S3** · animation `Electricite` : la barre 2035 (1 200 TWh) vient du scénario de référence de l'édition 2025, alors que 2030 (950 TWh) vient de l'édition 2026, qui ne donne plus pour 2035 qu'une fourchette (700 à 1 700 TWh). La légende le dit, mais le repli sans JavaScript disait « 1 200 TWh en 2035 dans le scénario de référence ». → Corrigé le 29/11/2026 : repli : « pour 2035, 1 200 TWh dans le scénario de référence de l'édition 2025, entre 700 et 1 700 TWh selon les scénarios de l'édition 2026 ». → À trancher : retirer la barre 2035 ou la remplacer par la fourchette 2026.
- [ ] **S4** · étape « Avant d'être allumé », animation `Telephone` : une pièce = une matière (batterie / cobalt, aimants / terres rares, condensateurs / tantale, puce / silicium et eau). Réalité : chaque pièce mêle beaucoup de matériaux. Acceptable. → Vérifié : rien à changer.
- [ ] **S5** · animation `Dechets` : empreinte de fabrication divisée par la durée d'usage. Réalité : calcul simple (sans batterie de rechange ni réparation), présenté comme tel. → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Trajet` (étape 0) : cinq étapes du trajet + coupure (51 jours). Repli : liste ordonnée des étapes et coupure, cohérente. → Vérifié : rien à changer.
- [ ] **A2** · `Electricite` (étape 1) : barres monde / France, projections hachurées. Repli : valeurs monde et France. → Corrigé le 29/11/2026 : voir S3.
- [ ] **A3** · `Telephone` (étape 2) : quatre pièces cliquables. Repli : liste de définitions des quatre pièces, identique aux données. → Vérifié : rien à changer.
- [ ] **A4** · `Estimations` (étape 3) : huit estimations avec année, auteur, périmètre, partie prenante. Repli : liste complète. → Vérifié : rien à changer.
- [ ] **A5** · `Dechets` (étape 4) : flux des 62 Mt, curseur de durée d'usage (1 à 8 ans). Repli : chiffres et exemple 5 ans contre 2 ans. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'materialite': '<date>'` dans `src/data/relecture.ts`.
