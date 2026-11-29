# Relecture : Les IA qui recommandent (`/modules/ia-recommander/`)

- Page : `src/pages/modules/ia-recommander.astro`
- Animations : `src/components/animations/recommander/Voisins.astro`, `GoutsCaches.astro`, `Fil.astro`, `Boucle.astro` (calculs et données inventées : `src/lib/recommander.ts` ; pas de test unitaire)
- Dossier de sources : `docs/sources/ia-recommander.md` (mises à jour du 25 novembre 2026 : `docs/sources/mises-a-jour-2026-11-25.md`)
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif="procédures européennes contre les plateformes, recherche sur les effets" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" … />` et `verifie="2026-11-29"` ; « État au 29 novembre 2026 » dans l'encart « Qui décide ? ».
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; 🔴, encarts et sources inchangés sur le fond).

## 1. Faits à vérifier

- [ ] **F1** · étape « Les gens qui te ressemblent », 🟢/🟡 : filtrage collaboratif, sans connaître le contenu ; démarrage à froid. Source : Goldberg et al. 1992 ; Resnick et al. 1994 ; glossaire `filtrage-collaboratif`. → Vérifié : rien à changer (ton repris).
- [ ] **F2** · étape « Les gens qui te ressemblent », 🔴 : corrélation de Pearson sur les vidéos communes ; note prédite = ta moyenne + moyenne pondérée des écarts des 3 plus proches ; ±1 par hasard avec deux vidéos communes. Source : code `ressemblance`, `recommander`. → Vérifié (rejoué : Awa r = 1,00 sur 2 vidéos communes, exemple même de l'avertissement) : rien à changer.
- [ ] **F3** · étape « Les gens qui te ressemblent », histoire : Tapestry (Xerox PARC, 1992) et l'expression « filtrage collaboratif » ; GroupLens (1994, MIT et Minnesota, Resnick, Riedl) ; Ringo (Pattie Maes, Upendra Shardanand, 1ᵉʳ juillet 1994, plus de 2 000 personnes) ; Amazon (2003), objet à objet. Source : dossier § 1. → Vérifié : rien à changer ; pas de « premier » (la formule « Tapestry a inventé » est écartée par le dossier).
- [ ] **F4** · étape « Les gens qui te ressemblent », mythe : le filtrage collaboratif ne regarde que notes et clics ; les plateformes ajoutent des informations de contenu, mais disent privilégier les comportements. Source : TikTok 2020 ; YouTube 2021. → Vérifié : rien à changer.
- [ ] **F5** · étape « Des goûts cachés », 🟡 : « goûts cachés » découverts dans les notes ; « des centaines de ces dimensions » ; signaux de visionnage, heure, appareil. Source : aucune pour « des centaines ». → Corrigé le 29/11/2026 : voir V2.
- [ ] **F6** · étape « Des goûts cachés », 🔴 : note ≈ μ + b<sub>u</sub> + b<sub>i</sub> + p<sub>u</sub>·q<sub>i</sub>, dimension 2, descente de gradient stochastique avec régularisation ; plongements. Source : Koren, Bell, Volinsky 2009 ; code `Factorisation`. → Vérifié : formule identique au code (`predire`, `epoque`) ; rien à changer.
- [ ] **F7** · étape « Des goûts cachés », histoire : 2006, plus de 100 millions de notes, environ 500 000 abonné·es, 1 M$ pour 10 % ; plus de 48 000 équipes de 182 pays ; prix remis le 21 septembre 2009 à BellKor's Pragmatic Chaos ; plus de cent méthodes ; Yehuda Koren. Source : Koren et al. 2009 ; Koren 2009 ; NISS. → Vérifié (dossier § 2) : rien à changer.
- [ ] **F8** · étape « Des goûts cachés », histoire : Narayanan et Shmatikov, huit notes et dates approximatives → 99 % ; opinions politiques ; action en justice et FTC ; abandon du second concours en 2010. Source : Narayanan et Shmatikov 2008 ; FTC 2010. → Vérifié : formulation conforme au point d'attention du dossier (pas de « plainte » de la FTC) ; rien à changer.
- [ ] **F9** · étape « Ce qu'on optimise », 🟡/🔴 : objectifs mesurables, approximations ; score = w·temps + (1 − w)·satisfaction (simulation) ; vrais classements = plusieurs prédictions pondérées, rarement publiques. Source : code `classerFil` ; Goodrow 2021 (signaux). → Vérifié : rien à changer.
- [ ] **F10** · étape « Ce qu'on optimise », histoire : YouTube 2016, temps de visionnage attendu plutôt que clics (pièges à clics) ; 2021, sondages, contenus « limites » réduits en 2019. Source : Covington et al. 2016 ; Goodrow 2021. → Vérifié : rien à changer.
- [ ] **F11** · étape « Ce qu'on optimise », histoire : Facebook, janvier 2018, « interactions significatives » ; WSJ 2021 : 1, 5, 30 points ; « effets secondaires malsains » ; Frances Haugen ; réponse de Meta. Source : Mosseri 2018 ; Hagey et Horwitz 2021 ; Clegg 2021 ; Haugen 2021. → Vérifié : les deux parties sont présentées ; rien à changer.
- [ ] **F12** · étape « Ce qu'on optimise », histoire : Netflix, environ 80 % des heures, plus d'un milliard de dollars par an (2015, selon l'entreprise). Source : Gomez-Uribe et Hunt 2015. → Vérifié : attribué à l'entreprise ; rien à changer.
- [ ] **F13** · étape « Ce qu'on optimise », mythe : un programme ne « veut » rien ; c'est le choix de l'objectif qui compte. Source : interprétation, appuyée sur les procédures DSA. → Vérifié : rien à changer.
- [ ] **F14** · étape « La boucle de popularité », 🔴 : simulation, probabilité proportionnelle à la qualité « mélangée (à 95 %) avec sa part des écoutes passées » ; indice de Gini. Source : code `marche`, `gini`. → Corrigé le 29/11/2026 : voir V3.
- [ ] **F15** · étape « La boucle de popularité », histoire : MusicLab (Salganik, Dodds, Watts, 2006), 14 341 participant·es, mondes séparés ; inégalité et imprévisibilité ; biais de popularité. Source : Salganik et al. 2006 ; Abdollahpouri et al. 2019. → Vérifié : rien à changer.
- [ ] **F16** · étape « Une bulle ? », 🟡 : Eli Pariser (2011) ; Bakshy et al. 2015 ; expériences de 2023 (fil chronologique, moins de contenus « de son camp ») sans effet mesurable sur la polarisation en trois mois ; ségrégation asymétrique (González-Bailón). Source : dossier § 4. → Vérifié : rien à changer.
- [ ] **F17** · étape « Une bulle ? », 🟡 : limites (Meta, « indépendance sur autorisation », États-Unis, trois mois, changement d'algorithme en urgence) ; YouTube 2019 (Virgílio Almeida) puis études plus récentes. Source : Wagner 2023 ; Bagchi et al. 2024 ; Horta Ribeiro et al. ; Hosseinmardi et al. 2024 ; Chen et al. 2023. → Vérifié : rien à changer.
- [ ] **F18** · étape « Une bulle ? », 🔴 : expériences contrôlées, robots contrefactuels (YouTube, 2024), angles morts des méthodes. Source : Guess et al. 2023 ; Hosseinmardi et al. 2024. → Vérifié : rien à changer.
- [ ] **F19** · étape « Une bulle ? », histoire : santé mentale, avis du médecin-chef des États-Unis (mai 2023), Odgers, Orben et Przybylski (plus de 350 000 jeunes, au plus 0,4 %) ; commission « Enfants et écrans » (avril 2024). Source : NPR ; Orben et Przybylski 2019 ; Odgers 2024 ; rapport 2024. → À trancher : l'avis du *Surgeon General* n'a été lu que via NPR (hhs.gov bloqué, déjà signalé dans le dossier) ; la page dit « estime », formulation prudente.
- [ ] **F20** · étape « Une bulle ? », « Qui décide ? » : DSA, art. 27, 28, 34, 35 et 38. Source : règlement (UE) 2022/2065 (citations du dossier § 7). → Vérifié : rien à changer.
- [ ] **F21** · étape « Une bulle ? », « Qui décide ? » : EU KIDS Act (septembre 2026), proposition ; EDRi ; proposition de novembre 2026 sur les fonctionnalités addictives. Source : IP/26/1890 ; EDRi ; IP/26/2407 (dossier `mises-a-jour-2026-11-25.md`). → Vérifié : « proposition, encore à négocier » ; rien à changer.
- [ ] **F22** · étape « Une bulle ? », « Qui décide ? » : conclusions préliminaires sur TikTok (6 février 2026), Instagram et Facebook (10 juillet 2026), fil « Pour toi » (6 novembre 2026) ; réponse de TikTok ; aucune décision finale. Source : Commission européenne ; AP. → Corrigé le 29/11/2026 : recherche du jour, aucune décision finale trouvée ; « État au 29 novembre 2026 ».
- [ ] **F23** · étape « Une bulle ? », « Qui décide ? » : loi française de 2023 jamais appliquée ; loi de 2026 censurée le 14 août 2026 ; La Quadrature du Net ; nouvelle version notifiée le 14 septembre 2026, pas encore examinée. Source : AN, question n° 5149 ; Conseil constitutionnel ; La Quadrature du Net ; AN, rapport n° 3425. → Corrigé le 29/11/2026 : « Au 29 novembre 2026, le Parlement ne l'a pas encore examinée » (recherche du jour, rien de nouveau).
- [ ] **F24** · étape « Une bulle ? », mythe : ni « prouvé » ni « mythe ». Source : dossier § 4. → Vérifié : rien à changer.
- [ ] **F25** · bilan : fil sans profilage (art. 38) et fil TikTok selon l'entreprise ; « Pourquoi je vois ceci ? » (art. 27) ; historique YouTube ; signaux selon TikTok (2020). Source : DSA ; TikTok 2023 ; TikTok 2020. → Vérifié : rien à changer. Historique YouTube : aucune source dans `<Sources>` (fonction de l'interface). → À trancher : ajouter la page d'aide de Google sur l'historique YouTube si l'on veut une source.
- [ ] **F26** · bilan : Ferraro, Serra et Christine Bauer (2021), Last.fm, un quart d'artistes femmes, première femme en 7ᵉ-8ᵉ position, simulation qui inverse la boucle. Source : Ferraro et al. 2021 ; Universiteit Utrecht. → Vérifié (dossier § 9) : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · Encart « Qui décide ? » et dates d'état au 25 novembre 2026 : à revérifier au jour de la passe. → Corrigé le 29/11/2026 : recherches du jour (procédures DSA, loi française) sans fait nouveau ; dates passées au 29 novembre 2026 (`MiseAJour`, `verifie`, « État au », « Au 29 novembre »).
- [ ] **V2** · « Les plateformes utilisent des centaines de ces dimensions » : sans source. → Corrigé le 29/11/2026 : Covington et al. 2016 (déjà cité) relu : vidéos « embedded with 256 floats each » ; texte : « Ici, la carte n'a que deux dimensions ; les plateformes en utilisent des centaines (256 par vidéo chez YouTube en 2016) ».
- [ ] **V3** · 🔴 de la boucle : « probabilité proportionnelle à sa qualité, mélangée (à 95 %) avec sa part des écoutes » ne décrit pas le code, qui multiplie la qualité par (0,05 + 0,95 × part relative des écoutes). → Corrigé le 29/11/2026 : « dans le monde avec classement, cette qualité est pondérée à 95 % par la part du morceau dans les écoutes passées ».
- [ ] **V4** · Légende de `Boucle` : « sans classement visible, l'un des deux meilleurs morceaux gagne presque toujours » ; sur 30 mondes rejoués, les n° 3 et 4 gagnent 7 fois. → Corrigé le 29/11/2026 : « l'un des meilleurs morceaux gagne (le plus souvent le n° 1 ou le n° 2) ».

## 3. Simplifications à valider

- [ ] **S1** · Vidéos, personnes, notes et modèles de « temps » et de « satisfaction » inventés. → Vérifié : dit dans le 🔴 (« modèles inventés ») et dans les commentaires de `recommander.ts` ; rien à changer.
- [ ] **S2** · Une carte à deux dimensions pour la factorisation. → Vérifié : le 🟡 dit désormais que les vrais systèmes en utilisent des centaines ; rien d'autre à changer.
- [ ] **S3** · La boucle de popularité inspirée de MusicLab, sans être MusicLab (qualités fixées, 1 500 auditeurs). → Vérifié : le texte dit « MusicLab n'est pas un système de recommandation » ; rien à changer.

## 4. Animations

- [ ] **A1** · `Voisins` (étape 0) : tes notes de départ, voisins et notes prédites. Rejoué : voisins Awa (r = 1,00, 2 vidéos communes), Chloé (0,88), Hugo (0,72). Repli cohérent, avec l'avertissement sur les deux vidéos communes. → Vérifié : rien à changer.
- [ ] **A2** · `GoutsCaches` (étape 1) : factorisation, 20 passages par clic, carte en 2 D. Rejoué (graines 1 à 5, 60 passages) : les deux groupes de thèmes se séparent toujours, comme le disent le repli et la légende ; animation pas à pas coupée si `prefers-reduced-motion`. → Vérifié : rien à changer.
- [ ] **A3** · `Fil` (étape 2) : curseur temps / satisfaction, thèmes cochés. Rejoué : avec cuisine et sciences, à w = 1 les cinq premières vidéos sont « choc » ; à w = 0, levain et ciel bleu en tête. Repli conforme. → Vérifié : rien à changer.
- [ ] **A4** · `Boucle` (étape 3) : douze morceaux, 1 500 auditeurs, influence 0 et 0,95. Rejoué sur 30 mondes : Gini 0,08-0,13 sans classement, 0,36-0,66 avec ; gagnants variés avec classement. Repli juste (« l'un des meilleurs morceaux gagne presque toujours »). → Corrigé le 29/11/2026 : légende (V4).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-recommander': '<date>'` dans `src/data/relecture.ts`.
