# Relecture : Les IA qui surveillent (`/modules/ia-surveiller/`)

- Page : `src/pages/modules/ia-surveiller.astro`
- Animations : `src/components/animations/surveiller/Alarme.astro`, `Signalements.astro` (calculs et données : `src/lib/surveiller.ts` ; pas de test unitaire)
- Dossier de sources : `docs/sources/ia-surveiller.md`
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif />` et `verifie="2026-11-29"` ; « État au 29 novembre 2026 » dans l'histoire de l'étape 1 et en tête du 🟡 de l'étape 2.
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; 🔴, encarts et sources inchangés sur le fond).

## 1. Faits à vérifier

- [ ] **F1** · étape « Repérer la fraude », 🟢 : chaque paiement par carte passe par un logiciel qui estime s'il est suspect. Source : aucune source directe (pratique bancaire) ; communiqué OSMP 2026 (outils de détection des banques). → Vérifié : fait d'usage, cohérent avec l'OSMP ; rien à changer (ton repris).
- [ ] **F2** · étape « Repérer la fraude », 🟡 : environ un paiement sur 2 900 ; un bon détecteur déclenche surtout des fausses alertes. Source : OSMP, rapport 2024 (dossier : 1 sur 2 870). → Corrigé le 29/11/2026 : voir V1 (« environ un paiement par carte sur 3 400 en 2025 »).
- [ ] **F3** · étape « Repérer la fraude », 🔴 : précision et rappel ; le seuil les fait varier en sens contraire ; lien vers « Les IA qui classent ». Source : définitions ; code `alarme`. → Vérifié : rien à changer.
- [ ] **F4** · étape « Repérer la fraude », histoire : 2024, 7,3 millions de paiements frauduleux sur 21 milliards ; fraude totale juste sous 1,2 Md€ ; manipulation 32 % ; l'IA des réseaux criminels. Source : OSMP 2024 ; communiqué du 9 septembre 2025. → Corrigé le 29/11/2026 : voir V1 (chiffres de 2025 ; la phrase sur l'IA des criminels reste attribuée au rapport sur 2024).
- [ ] **F5** · étape « Repérer la fraude », mythe : 99,9 % de réussite → 100 honnêtes bloqués pour une trentaine de fraudes sur 100 000. Source : calcul. → Vérifié : 0,1 % de 100 000 = 100 ; 29 fraudes en 2025 (34 en 2024) restent « une trentaine » ; rien à changer.
- [ ] **F6** · étape « Des caméras qui signalent », 🟢 : expérimentation pour les Jeux de 2024 ; signalements à des agent·es. Source : loi du 19 mai 2023 (via décision 2023-850 DC). → Vérifié : rien à changer (ton repris).
- [ ] **F7** · étape « Des caméras qui signalent », 🟡 : pas de reconnaissance faciale (la loi l'interdit) ; huit situations fixées par décret ; signalement à une personne. Source : décision 2023-850 DC, § 42-45 ; rapport du comité (art. 3 du décret du 28 août 2023). → Vérifié : liste identique à celle citée par le comité ; rien à changer.
- [ ] **F8** · étape « Des caméras qui signalent », 🟡 : résultats inégaux ; confusion sac / personne assise, personnes sans domicile. Source : rapport du comité ; Sénat n° 374. → Vérifié : rien à changer.
- [ ] **F9** · étape « Des caméras qui signalent », 🔴 : RATP, 1 222 vraies intrusions dont 11 pertinentes ; Cannes, 37 194 alertes, 25 639 traitées, aucune intervention ; essais suivants plus concluants. Source : rapport du comité, § 2.3.5. → Vérifié (dossier) : rien à changer.
- [ ] **F10** · étape « Des caméras qui signalent », 🔴 : « globalement satisfaisantes », « inégales », « très insatisfaisantes » ; une seule entreprise ; intérêt « limité mais réel ». Source : rapport du comité. → Vérifié : rien à changer ; les mouvements de foule (« encore incertains ») ne sont pas cités, omission sans erreur.
- [ ] **F11** · étape « Des caméras qui signalent », histoire : loi du 19 mai 2023, jusqu'au 31 mars 2025 ; décision de mai 2023 (pas de reconnaissance faciale, pas de décision sur le seul signalement, évaluation avant pérennisation). Source : décision n° 2023-850 DC. → Vérifié : rien à changer.
- [ ] **F12** · étape « Des caméras qui signalent », histoire : rapport du comité de janvier 2025 (« ne heurte les libertés publiques… », « un choix politique ») ; rapport du Sénat de février 2025 (prolonger avant de pérenniser). Source : rapport du comité ; Sénat n° 374. → Vérifié : rien à changer.
- [ ] **F13** · étape « Des caméras qui signalent », histoire : première prolongation censurée en avril 2025. Source : Amnesty et presse ; décision « non ouverte » (dossier). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F14** · étape « Des caméras qui signalent », histoire : loi du 20 mars 2026 (JOP 2030), jusqu'au 31 décembre 2027, rapport au 30 septembre 2027, conforme. Source : décision n° 2026-902 DC. → Vérifié : rien à changer ; numéro de la loi non cité sur la page (non ouvert sur Légifrance).
- [ ] **F15** · étape « Des caméras qui signalent », histoire : trois propositions de loi (décembre 2025, transports ; adoptée par l'AN en février 2026, commerces, sans reconnaissance faciale ; mai 2026, généralisation), aucune définitivement votée ; Défenseure des droits ; Amnesty. Source : PPL n° 221, 402, 609 ; rapport du comité ; Amnesty. → Corrigé le 29/11/2026 : pages du Sénat relues ce jour (n° 221 et 609 en première lecture sans étape ultérieure, n° 402 renvoyée en commission) ; « État au 29 novembre 2026 ».
- [ ] **F16** · étape « Des caméras qui signalent », mythe : la VSA n'est pas de la reconnaissance faciale en France « pour l'instant ». Source : décision 2023-850 DC ; PPL n° 402 (§ V). → Vérifié : rien à changer.
- [ ] **F17** · étape « Ce que la loi interdit », 🟡 : depuis le 2 février 2025, art. 5 : notation sociale, prédiction d'infraction sur le seul profil, émotions au travail et à l'école, identification biométrique à distance en temps réel par la police (exceptions). Source : règlement (UE) 2024/1689, art. 5. → Corrigé le 29/11/2026 : « État au 29 novembre 2026 » ajouté en tête ; aucune modification de l'art. 5 trouvée (omnibus, résumé seulement).
- [ ] **F18** · étape « Ce que la loi interdit », 🔴 : haut risque, annexe III au 2 décembre 2027 après une modification de 2026. Source : dossier `ia-classer.md` ; aucune source dans `<Sources>`. → Corrigé le 29/11/2026 : précisé « l'omnibus numérique, publié au JO de l'UE le 24 juillet 2026 », source Lewis Silkin ajoutée à `<Sources>`. → À trancher : texte du JO non lu (EUR-Lex vide ce jour). → Décidé le 20/12/2026 (D46) : confirmé sur EUR-Lex par un agent (JO du 24/07/2026 ; annexe III au 2/12/2027) ; rien à changer.
- [ ] **F19** · étape « Ce que la loi interdit », mythe : pas de note sociale individuelle nationale en Chine ; système surtout pour les entreprises ; pas anodin pour autant. Source : MIT Technology Review 2022 ; MERICS 2022 (deux sources indépendantes). → Vérifié : rien à changer. → À trancher : analyses de 2022 ; la loi chinoise sur le crédit social annoncée en 2022 a pu évoluer depuis (non recherché). → Décidé le 20/12/2026 (D62) : « Ce sont des analyses de 2022 » ; loi toujours non adoptée en janvier 2026 (NPC Observer, ajouté) ; aucune analyse MERICS plus récente trouvée.
- [ ] **F20** · bilan : cinq questions. Source : reprend les étapes. → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · Chiffres de fraude de 2024 alors que l'OSMP a publié son rapport sur 2025 le 7 septembre 2026. → Corrigé le 29/11/2026 : rapport 2025 (T5, T6) et communiqué du 7 septembre 2026 lus et ajoutés à `<Sources>` ; page : « environ 6,6 millions de paiements… sur environ 22,4 milliards (hors retraits) », « plus bas niveau historique », « environ 1,24 milliard d'euros », manipulation « 516 millions d'euros, 41,6 % » ; 🟡 : « un paiement par carte sur 3 400 en 2025 » ; `FRAUDES` passe de 34 à 29 dans `src/lib/surveiller.ts` et le texte de `Alarme` lit cette constante au lieu de « 34 » écrit en dur.
- [ ] **V2** · Censure d'avril 2025 : décision non ouverte, sans date exacte ni motif. → Corrigé le 29/11/2026 : décision n° 2025-878 DC du 24 avril 2025 lue (art. 15, prorogation au 1ᵉʳ mars 2027, cavalier, art. 45) ; texte : « Une première prolongation (jusqu'au 1ᵉʳ mars 2027)… censurée… le 24 avril 2025, comme « cavalier législatif » » ; source ajoutée.
- [ ] **V3** · Commentaire de `src/lib/surveiller.ts` : données VSA attribuées au rapport du Sénat n° 374, alors qu'elles viennent du rapport du comité (§ 2.3.5), dont les chiffres diffèrent (dossier, « écarts »). → Corrigé le 29/11/2026 : commentaire aligné sur le comité.
- [ ] **V4** · Repli de `Signalements` : « des bancs, des seaux » n'est pas la formulation du rapport. → Corrigé le 29/11/2026 : « du mobilier urbain, du matériel de nettoyage ou des personnes assises ».
- [ ] **V5** · Dates d'état au 25 novembre 2026. → Corrigé le 29/11/2026 : 29 novembre 2026 partout, et « État au » ajouté à l'étape 2 (loi qui bouge).

## 3. Simplifications à valider

- [ ] **S1** · Détecteur de fraude inventé (deux lois normales d'écart-type 1, écarts 2 à 5). → Vérifié : dit dans la note de l'animation et le dossier ; seule la fréquence vient de l'OSMP ; rien à changer.
- [ ] **S2** · « Exact » (vrai positif) contre « utile » (pertinent au plan opérationnel) : deux notions distinctes. → Vérifié : le 🔴 et l'animation les séparent ; rien à changer.
- [ ] **S3** · Chiffres VSA d'un seul logiciel (Wintics) et d'exploitants aux indicateurs différents. → Vérifié : le 🔴 le dit et la note de l'animation reprend la mise en garde du comité ; rien à changer.

## 4. Animations

- [ ] **A1** · `Alarme` (étape 0) : seuil 1 à 5, qualité 2 à 5 ; fraudes repérées, manquées, honnêtes bloqués ; grille « sur 100 alertes ». Recalculé avec 29 fraudes : seuil moyen (3) → 14 repérées, 135 bloqués, 10 % d'alertes justes ; seuil 4 → 5 repérées, 3 bloqués. → Corrigé le 29/11/2026 : repli (« environ 29… la moitié des fraudes (14)… une alerte sur dix »), note (1 sur 3 400 en 2025), seuil de légende et textes calculés depuis `FRAUDES`.
- [ ] **A2** · `Signalements` (étape 1) : intrusion RATP 79 %, SNCF 74 % ; surdensité RATP 88 % (SNCF non détaillée) ; objets RATP 22 %, SNCF 33 % ; cas utiles 11, 1, 2. Recalculé à partir de `CAS` : conforme au comité et au repli. → Corrigé le 29/11/2026 : formulation des confusions dans le repli (V4).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-surveiller': '<date>'` dans `src/data/relecture.ts`.
