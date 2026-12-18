# Relecture : Délibérer avec des algorithmes (`/modules/deliberer/`)

- Page : `src/pages/modules/deliberer.astro`
- Animations : `src/components/animations/deliberer/Polis.astro`, `Pont.astro`, `Tirage.astro` (calculs : `src/lib/deliberer.ts`, sans test unitaire ; `gauss` de `src/lib/sagesse.ts`, `hasard` de `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/intelligence-collective.md` (thème 3)
- Date de vérification affichée : 24 octobre 2026 (`<MiseAJour date="2026-10-24" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif />` et `verifie="2026-11-29"` ; évolutif : oui (algorithme de X, suivi de la Convention).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits, niveau 🔴, encarts et sources inchangés hors corrections ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « Cartographier les opinions », 🔴 : tableau de votes (1, −1, 0) ; ACP en deux nombres ; k-moyennes ; Polis : d'abord une centaine de petits groupes, puis quelques grands. Source : Small et al. 2021 (K = 100 puis regroupement plus grossier, dossier thème 3) ; code `acp2` (puissance itérée avec déflation), `kMoyennes`. → Vérifié : rien à changer.
- [ ] **F2** · étape « Cartographier », histoire : après les Tournesols (2014), g0v répond à l'appel de la ministre Jaclyn Tsai ; vTaiwan ; Audrey Tang, conseillère de Jaclyn Tsai, aide à la lancer, ministre en 2016, puis ministre des Affaires numériques. Source : moda.gov.tw (entretien TIME) ; Waag 2017 ; Small et al. 2021. → Vérifié (dossier) : rien à changer ; fonctions officielles seulement. Les dates exactes (2022-2024) ne figurent que dans des sources secondaires : non reprises.
- [ ] **F3** · étape « Cartographier », histoire : 2015, Polis pour Uber, environ 2 000 participant·es, une centaine écrivent près de 200 phrases ; deux groupes, large accord pour réguler ; Airbnb, alcool en ligne, images intimes. Source : Small et al. 2021 (« close to 2000 people… 100 people submitted nearly 200 comments »). → Vérifié : rien à changer.
- [ ] **F4** · étape « Cartographier », mythe : collaboration g0v + gouvernement ; pas ministre en 2015 ; chiffres de participation variables. Source : dossier (points d'attention). → Vérifié : rien à changer.
- [ ] **F5** · étape « Des notes qui font le pont », 🔴 : factorisation de matrice ; μ + ordonnées + produit de facteurs ; régularisation 0,15 contre 0,03 (cinq fois) ; seuil 0,40, moins de 10 % des notes ; ré-entraînement toutes les heures ; notes proposées par des IA. Source : dépôt `twitter/communitynotes`, `ranking-notes.md`. → Vérifié le 29/11/2026 (documentation relue : « 0.40 and above », « less than 10% of the notes », « 5 times higher », « re-trained from scratch every hour ») : « État au 29 novembre 2026 ». API d'IA rédactrices : non relue (dossier).
- [ ] **F6** · étape « Pont », histoire : Birdwatch 2021 ; Wojcik et al. 2022 : −26 % d'adhésion (enquête), 25 à 34 % de partages et « j'aime » en moins ; chiffres de l'entreprise. Source : arXiv 2210.15723 (dossier). → Vérifié : rien à changer.
- [ ] **F7** · étape « Pont », histoire : Chuai et al. 2024, pas de baisse significative ; Slaughter et al., *PNAS* 2025, 40 078 messages, −46 % une fois la note attachée, −12 % sur la vie du message. Source : résumés arXiv (dossier : −46,1 %, −11,6 %). → Vérifié : rien à changer (résumés seulement).
- [ ] **F8** · étape « Pont », histoire : CCDH 2024, 283 messages, 209 avec note exacte non montrée ; « X répond que cette barre haute est voulue ». Source : rapport CCDH (lu partiellement) ; réponse de X lue seulement en résumé de presse (dossier). → Corrigé le 29/11/2026 : « X a répondu, selon la presse, que cette barre haute est voulue ». → À trancher : ajouter une source de presse lue pour la réponse de X (Keith Coleman).
- [ ] **F9** · étape « Tirer au sort », 🔴 : tirage stratifié proportionnel ; refus non aléatoires. Source : définition d'usage ; code `tirageStratifie`. → Corrigé le 29/11/2026 : le code tirait avec remise et arrondissait chaque strate (voir V1).
- [ ] **F10** · étape « Tirer au sort », histoire : Convention citoyenne pour le climat : 150 personnes tirées au sort, « représentatives de la diversité de la société française », installée en octobre 2019 au CESE ; − 40 % d'ici 2030 par rapport à 1990, « dans un esprit de justice sociale » ; 149 propositions ; « sans filtre ». Source : site officiel (dossier). → Vérifié : rien à changer.
- [ ] **F11** · étape « Tirer au sort », histoire : « Le gouvernement dit en avoir repris l'essentiel » ; loi « Climat et résilience » (2021) ; février 2021, notes des membres (3,4 logement, 3,7 déplacements). Source : AFP via L'Info durable ; la position du gouvernement n'avait aucune source. → Corrigé le 29/11/2026 : « Le gouvernement dit en avoir retenu 146 sur 149 ; son suivi en ligne en compte 100 mises en œuvre totalement ou partiellement (état au 29 novembre 2026) » ; source primaire ajoutée (ministère de la Transition écologique, page de suivi, lue). Voir V2.
- [ ] **F12** · étape « Tirer au sort », mythe : l'assemblée propose ; gouvernement et Parlement décident. → Vérifié : rien à changer.
- [ ] **F13** · étape « Le budget en assemblée », histoire : Porto Alegre, 1989, Parti des travailleurs ; Banque mondiale 2003 : eau 80 → 98 %, égouts 46 → 85 % (1989-1996), plus de 80 villes ; limites (femmes, informations). Source : note n° 71 (dossier). → Vérifié : rien à changer.
- [ ] **F14** · étape « Le budget », 🔴 et mythe : causalité non démontrée ; chiffres variables. Source : dossier (points d'attention). → Vérifié : rien à changer. Suspension du dispositif vers 2017 : non vérifiée (dossier), non publiée.
- [ ] **F15** · bilan : tableau des quatre méthodes ; renvoi à la suite de la section. → Vérifié : rien à changer.
- [ ] **F16** · glossaire : `acp`, `k-moyennes`, `filtrage-collaboratif`. → Vérifié (définitions justes et cohérentes avec `acp2` et `kMoyennes`) : rien à changer.
- [ ] **F17** · `<Sources>` : 11 sources. → Corrigé le 29/11/2026 : 12 sources (ajout du suivi officiel de la Convention).

## 2. Points de vigilance

- [ ] **V1** · `src/lib/deliberer.ts`, `tirageStratifie` : tirage **avec remise** dans chaque strate (rejoué : 149 personnes distinctes sur 150 sièges, une personne tirée deux fois) et arrondi strate par strate (151 sièges pour la graine 3) ; `volontaires` pouvait aussi retenir deux fois la même personne. Cela contredit « chacun·e a la même chance d'être choisi·e » et l'assemblée « de 150 ». → Corrigé le 29/11/2026 : tirage sans remise (mélange de Fisher-Yates partiel), sièges répartis par la méthode des plus grands restes (total exact) ; volontaires distincts, boucle bornée. Rejoué : 150 personnes distinctes, répartition conforme à la population à 1 point près.
- [ ] **V2** · étape « Tirer au sort », histoire : « Le gouvernement dit en avoir repris l'essentiel » n'avait pas de source. La page officielle de suivi (lue) dit « Il en a retenu 146 » et compte, en octobre 2026, 100 propositions mises en œuvre totalement ou partiellement, 46 en cours, 3 écartées ; mais les compteurs de la même page donnent 108 / 24 / 17. → Corrigé le 29/11/2026 : voir F11. → À trancher : l'écart entre les deux décomptes de la page officielle ; lecture critique (Reporterre, d'après le WWF : 24 mesures « vraiment » appliquées) vue en titre seulement (403), non publiée.
- [ ] **V3** · `docs/SOURCES.md`, « Liens morts » : aucun lien d'archive (Waag, L'Info durable, CCDH). → À trancher : non traité dans cette passe. → Liens d'archive ajoutés le 1/12/2026 (`scripts/sources/archiver.py`) pour toutes les sources qu'a capturées la Wayback Machine.

## 3. Simplifications à valider

- [ ] **S1** · animation `Polis` : deux camps seulement, K = 2 au lieu de 100 puis quelques groupes ; « consensus » = plus de 60 % d'accord dans chaque groupe (critère inventé ; Polis a ses propres mesures). Annoncé (« Phrases et votes inventés »). → Vérifié : rien à changer.
- [ ] **S2** · animation `Pont` : factorisation à un facteur, 80 évaluateur·rices, seuil 0,30 (annoncé : « 0,40 dans le vrai ») ; descente de gradient simple, sans les filtres et modèles multiples de X. → Vérifié : rien à changer.
- [ ] **S3** · animation `Tirage` : deux critères (âge, diplôme), envie de participer inventée ; les refus des personnes tirées ne sont pas simulés (dit au 🔴). → Vérifié : rien à changer.
- [ ] **R92-1** · étape `porto-alegre`, 🟢 : « Pas d'algorithme ici » remplacé par le lien avec les étapes précédentes (même problème, rassembler les avis ; des règles fixées à l'avance appliquées à la main, le même genre de travail que Polis ou les notes de la communauté confient à un algorithme). 🟡 : les règles d'agrégation « jouent le rôle de l'algorithme des étapes précédentes ». Aucun fait nouveau. → à relire

## 4. Animations

- [ ] **A1** · `Polis` (étape 0) : 10 à 100 participant·es, 8 phrases, ACP + k-moyennes. Rejoué (graines 11 et 12) : phrases de consensus = assurance, impôts, prix affiché et « Les taxis doivent pouvoir utiliser des applis » ; groupes trouvés conformes aux camps pour 70 à 100 % des personnes. Repli : citait trois phrases de consensus sur quatre. → Corrigé le 29/11/2026 : repli complété (« et le droit des taxis à utiliser des applis »).
- [ ] **A2** · `Pont` (étape 1) : part du camp A de 30 à 70 %, règle des deux tiers contre ordonnée ≥ 0,30. Rejoué (graines 5 à 7) : avec le pont, seules les deux notes neutres passent (ordonnées 0,26 à 0,42 ; une fois 0,26, sous le seuil), quelle que soit la part ; avec la majorité à 70 %, la note « à moitié » partisane passe (68 à 77 % de « utile »), et parfois la note militante A (67 %). Légendes cohérentes. Repli cohérent. → Vérifié : rien à changer.
- [ ] **A3** · `Tirage` (étape 2) : population de 10 000, assemblées de 150. Rejoué après correction (graines 2 à 4) : population 27-28 % de moins de 35 ans, 24-25 % de 65 ans et plus, 35-36 % de diplômé·es ; volontaires 15-21 %, 31-42 %, 55-62 % ; tirage 27-28 %, 24-25 %, 35-36 %. Repli exact (« deux fois moins » de jeunes pour la graine de départ : 15 % contre 28 %). → Corrigé le 29/11/2026 : voir V1.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'deliberer': '<date>'` dans `src/data/relecture.ts`.
