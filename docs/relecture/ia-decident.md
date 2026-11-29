# Relecture : Les IA qui décident pour nous (`/modules/ia-decident/`)

- Page : `src/pages/modules/ia-decident.astro`
- Animations : `src/components/animations/decider/Score.astro`, `Equite.astro`, `Controles.astro` (calculs : `src/lib/decider.ts` ; hasard : `src/lib/minilm.ts`, `gauss` de `src/lib/sagesse.ts`)
- Dossier de sources : `docs/sources/ia-decider.md`
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (« état au 25 novembre 2026 » pour le recours contre l'algorithme de la CNAF) → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif />`, `verifie="2026-11-29"`, « état au 29 novembre 2026 » (voir V3).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés).

## 1. Faits à vérifier

- [ ] **F1** · étape « Un score qui décide », 🟢 et 🟡 : grille inventée ; la plupart des algorithmes qui décident sont des calculs simples (somme de points, régression logistique) ; explication par « ce qu'il aurait fallu changer ». Source : CNAF 2026 (régression logistique « choisie pour sa lisibilité ») ; Wachter et al. 2017. → Vérifié : rien à changer.
- [ ] **F2** · étape « Un score qui décide », 🔴 : explications contrefactuelles de Wachter, Mittelstadt et Russell (2017), trois buts, limite des critères qu'on ne change pas. Source : arXiv 1711.00399 (résumé, dossier [9]). → Vérifié : rien à changer.
- [ ] **F3** · étape « Un score qui décide », histoire : CJUE, SCHUFA, décembre 2023 : le calcul d'un score est une décision individuelle automatisée si la banque s'y fie de manière déterminante. Source : arrêt C-634/21 (dispositif lu, `ia-classer.md` § 8). → Vérifié : rien à changer.
- [ ] **F4** · étape « Un score qui décide », mythes : un calcul peut reproduire une inégalité sans nommer personne. Source : exemples des étapes 1 et 2. → Vérifié : rien à changer.
- [ ] **F5** · étape « Juste, mais selon quelle définition ? », 🟢 et 🟡 : deux définitions de l'équité incompatibles quand les taux de base diffèrent ; choix politique. Source : Chouldechova 2017 ; Kleinberg et al. 2016. → Vérifié : rien à changer.
- [ ] **F6** · étape « Juste, mais selon quelle définition ? », 🔴 : formule TFP = p/(1−p) × (1−VPP)/VPP × (1−TFN) ; Kleinberg, Mullainathan et Raghavan « la même année ». Source : Chouldechova (formule, dossier) ; Kleinberg et al., arXiv 1609.05807 (19 septembre 2016) (voir V1). → Vérifié pour la formule (identique à celle de l'article) ; corrigé pour la date (V1).
- [ ] **F7** · étape « Juste, mais selon quelle définition ? », histoire : ProPublica, mai 2016, COMPAS (Northpointe), plus de 10 000 personnes du comté de Broward ; justesse comparable ; 45 % contre 23 % de faux « plus haut risque » ; 137 questions sans la race. Source : ProPublica, « Machine Bias » et « How We Analyzed… » (dossier). → Vérifié : rien à changer.
- [ ] **F8** · étape « Juste, mais selon quelle définition ? », histoire : Northpointe défend la même valeur prédictive ; les deux constats sont exacts en même temps. Source : ProPublica (réponse de Northpointe) ; Chouldechova (parité prédictive). → Vérifié : toutes les parties présentées ; rien à changer.
- [ ] **F9** · étape « Qui est contrôlé ? », 🟢, 🟡 et 🔴 : on ne sait si un dossier contient une erreur que si on l'a contrôlé ; boucle ; contrôles au hasard ; simulation générique. Source : dossier (« étiquettes sélectives ») ; code `boucle`. → Vérifié : rien à changer.
- [ ] **F10** · étape « Qui est contrôlé ? », histoire : CAF, algorithme depuis au moins 2010 ; La Quadrature du Net, novembre 2023, code de deux versions (2010-2018) et critères ; 16 octobre 2024, quinze organisations saisissent le Conseil d'État. Source : La Quadrature du Net ; Amnesty International France (dossier). → Vérifié ; complété (V3 : dix organisations de plus en janvier 2026).
- [ ] **F11** · étape « Qui est contrôlé ? », histoire : CNAF, janvier 2026, nouveau modèle et code publié, variables écartées, situation économique « inévitable », trop-perçus de plus de 600 € sur six mois, moins de 1 % des 31,5 millions de contrôles de 2024, « la décision d'un contrôle reste humaine » ; aucune décision du Conseil d'État. Source : dossier de presse de la CNAF, 15 janvier 2026 (dossier [7]). → Vérifié ; « état au » mis à jour (V3).
- [ ] **F12** · étape « Qui est contrôlé ? », histoire : Pays-Bas, allocations de garde d'enfants, nationalité, démission en 2021. Source : `ia-classer.md` § 9. → Vérifié : rien à changer.
- [ ] **F13** · étape « Qui est contrôlé ? », mythes : un indu n'est pas une fraude ; réglementation « parfois complexe » selon la CNAF. Source : CNAF 2026. → Vérifié : rien à changer.
- [ ] **F14** · étape « Le droit de comprendre », 🟡 : droits face à l'administration (CRPA), RGPD art. 22, règlement sur l'IA « dont ceux de recrutement » (annexe III, 2 décembre 2027). Source : décision 2020-834 QPC (CRPA) ; RGPD ; règlement (UE) 2026/1744 (voir V2). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F15** · étape « Le droit de comprendre », 🔴 et histoire : Parcoursup, Conseil constitutionnel, 3 avril 2020, réserve sur la publication des critères ; articles L. 311-3-1 et L. 312-1-3 du CRPA. Source : décision n° 2020-834 QPC (dossier [8]). → Vérifié : rien à changer.
- [ ] **F16** · étape « Le droit de comprendre », mythes : la CNAF a publié son code ; le secret n'est pas la règle. Source : CNAF 2026. → Vérifié : rien à changer.
- [ ] **F17** · bilan : cinq questions. Source : étapes du module. → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Juste, mais selon quelle définition ? », 🔴 : « Kleinberg, Mullainathan et Raghavan prouvent un résultat voisin la même année » que Chouldechova (2017). Leur article est daté du 19 septembre 2016 sur arXiv (notice relue le 29/11/2026), avant l'article long de Chouldechova (arXiv 1703.00056, février 2017 ; version courte 1610.07524 en octobre 2016). → Corrigé le 29/11/2026 : « A. Chouldechova montre en 2016-2017… » et « J. Kleinberg, S. Mullainathan et M. Raghavan prouvent un résultat voisin au même moment (2016) ».
- [ ] **V2** · étape « Le droit de comprendre », 🟡, troisième point : seul le recrutement est cité comme système à haut risque, alors que l'annexe III, point 5, du règlement (UE) 2024/1689 (texte français relu le 29/11/2026 via Cellar) vise aussi les systèmes destinés « à évaluer l'éligibilité des personnes physiques aux prestations et services d'aide sociale essentiels » et ceux destinés « à évaluer la solvabilité des personnes physiques ou pour établir leur note de crédit, à l'exception des systèmes d'IA utilisés à des fins de détection de fraudes financières » : les deux sujets de ce module. → Corrigé le 29/11/2026 : « dont ceux qui servent à établir une note de crédit, à décider de prestations sociales ou à recruter (son annexe III) ; leurs obligations s'appliqueront à partir du 2 décembre 2027 ». Sans affirmer que l'algorithme de la CNAF en relève (non tranché).
- [ ] **V3** · étape « Qui est contrôlé ? », histoire : « État au 25 novembre 2026 » ; et, depuis janvier 2026, dix organisations de plus ont rejoint le recours (25 au total), selon La Quadrature du Net (20 janvier 2026, lu le 29/11/2026 ; audience publique attendue « au printemps », sans date confirmée). Aucune décision trouvée (recherche du 29/11/2026). → Corrigé le 29/11/2026 : « rejointes en janvier 2026 par dix autres » ; « État au 29 novembre 2026 : aucune décision du Conseil d'État n'a été trouvée » ; source ajoutée.
- [ ] **V4** · animation `Controles`, repli : « croit que B fait 2,7 fois plus d'erreurs ». Calcul refait (graine 5) : rapport des taux estimés 2,6 au premier tour, 2,45 au dixième (0,8 % contre 0,3 % affichés, d'où une lecture arrondie à 2,7). → Corrigé le 29/11/2026 : « environ deux fois et demie plus d'erreurs ».

## 3. Simplifications à valider

- [ ] **S1** · animation `Score` : grille inventée (420 points de départ, seuil 500, cinq critères linéaires). → Vérifié : annoncé tel quel ; rien à changer.
- [ ] **S2** · animation `Equite` : score « calibré » (le score est le vrai risque), deux groupes de 4 000 personnes ; « égal » signifie un écart d'au plus 6 points. → Vérifié : acceptable ; rien à changer.
- [ ] **S3** · animation `Controles` : deux groupes, même taux d'erreurs (8 %), répartition proportionnelle aux erreurs attendues ; simulation générique, dite telle. → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Score` (étape 0) : calcul refait : dossier de départ à 494 points (refusé) ; contrefactuels « mensualités à 15 % au lieu de 20 % » ou « apport à 15 % au lieu de 10 % » (repli : « 5 points d'endettement en moins, ou 5 points d'apport en plus », exact) ; avec un incident, 434 points, seule une dette ramenée à 0 suffirait. Repli cohérent. → Vérifié : rien à changer.
- [ ] **A2** · `Equite` (étape 1) : taux de base 31 % et 50 % ; au seuil 0,5 : valeur prédictive 63 % et 68 %, faux positifs 9,9 % et 32,4 % (3,3 fois plus : « trois fois plus », exact) ; avec le même taux de base (40 %), tout s'égalise. → Vérifié : rien à changer.
- [ ] **A3** · `Controles` (étape 2) : sans hasard, part de B entre 60 et 64 % sur dix tours (« continue de lui envoyer 60 % ») ; estimation juste : 40 % dès le 8ᵉ tour, taux estimés 8,3 % et 8,4 % ; 50 % de hasard : part de B ramenée à 43 % (« lentement »). À regarder : V4. → Corrigé le 29/11/2026 : repli (V4).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-decident': '<date>'` dans `src/data/relecture.ts`.
