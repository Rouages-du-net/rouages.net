# Relecture : Les choix moraux (`/modules/choix-moraux/`)

- Page : `src/pages/modules/choix-moraux.astro`
- Animations : `src/components/animations/moral/Tramway.astro`, `Machine.astro`, `Voile.astro`
- Dossier de sources : `docs/sources/penser-la-technique.md` (thème 3, et « Passe de relecture du 29 novembre 2026 »)
- Date de vérification affichée : 31 octobre 2026 (`<MiseAJour date="2026-10-31" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non.
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (🟢 des étapes 0 et 1 : le levier, la voiture sans freins ; faits et sources inchangés)

## 1. Faits à vérifier

- [ ] **F1** · étape « Le dilemme du tramway », 🟡 : la plupart des gens acceptent l'aiguillage, beaucoup moins de pousser quelqu'un. Source : Awad et al., *PNAS* 117 (2020), https://pmc.ncbi.nlm.nih.gov/articles/PMC7007553/. → Vérifié le 29/11/2026 (PMC : moyennes par pays 81 %, 72 %, 51 %) : rien à changer.
- [ ] **F2** · même étape, 🔴 : conséquentialisme et déontologie ; « doctrine du double effet » discutée par Philippa Foot. Source : titre de l'article de Foot (1967), cité par Awad et al. (texte non lu, dossier). → Vérifié : définitions d'usage, rien à changer ; voir V3.
- [ ] **F3** · même étape, histoire : Philippa Foot (1967), Judith Jarvis Thomson (« The Trolley Problem », 1985) ; « deux femmes à l'origine ». Source : références citées par Awad et al. 2020 (dossier ; textes non lus). → Vérifié : conforme au dossier, qui demande de ne pas dire que Thomson l'a « inventé » ; rien à changer. Voir V3.
- [ ] **F4** · même étape, histoire : Awad et al. 2020 : 70 000 personnes, 10 langues, 42 pays, ordre aiguillage-boucle-passerelle (81, 72, 51 %), rejet plus fréquent là où la « mobilité relationnelle » est faible, notamment en Asie de l'Est. Source : PMC7007553 (dossier [lu partiellement]). → Corrigé le 29/11/2026 : voir V1 (réanalyse de Claessens et al. et réponse des auteurs).
- [ ] **F5** · étape « Moral Machine », histoire : Awad et al., *Nature* 563 (2018) : 40 millions de décisions, dix langues, 233 pays et territoires ; préférences les plus fortes (humains, nombre, jeunes) ; trois ensembles culturels ; citation d'Edmond Awad. Source : résumé de *Nature* ; MIT News (24 octobre 2018). → Corrigé le 29/11/2026 : voir V2 (« près de 40 millions »).
- [ ] **F6** · étape « Moral Machine », 🔴 et histoire : commission d'éthique allemande (juin 2017, nommée par le ministre des Transports, 20 règles) ; règle 7 (vie humaine avant animaux et biens) ; règle 8 (dilemmes « ne peuvent pas être clairement standardisés ») ; règle 9 (aucune distinction selon l'âge, le sexe, la constitution ; réduire le nombre de victimes « peut se justifier »). Source : rapport de juin 2017, extrait publié par Dechert (dossier [lu partiellement], règles 6 à 10). → Vérifié (dossier, citations anglaises) : traduction fidèle ; « victimes » traduit « personal injuries », acceptable. Voir V4.
- [ ] **F7** · étape « Le voile d'ignorance », 🔴 et histoire : Rawls, *Théorie de la justice* (1971), position originelle, voile d'ignorance, principe de différence, « maximin ». Source : SEP, « Original Position » (dossier [lu partiellement]). → Vérifié (dossier) : rien à changer.
- [ ] **F8** · étape « Moral Machine », mythe : volontaires en ligne, choix forcés, pas un échantillon représentatif. Source : dossier, points d'attention. → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Le dilemme du tramway », histoire : « le sacrifice est plus souvent rejeté là où les gens doivent davantage ménager des relations… notamment dans des pays d'Asie de l'Est ». La page de l'article signale une réanalyse publiée dans la même revue, qui conteste ce résultat, et la réponse des auteurs : une seule partie était présentée. → Corrigé le 29/11/2026 : Claessens, Kyritsis et Atkinson (*PNAS* 117(24), 2020) lus : pas de lien pour l'aiguillage et la boucle, seulement pour la passerelle, et pas porté par les pays d'Asie ; réponse d'Awad et al. lue (lecture jugée compatible avec les données). Ajout : « Mais une réanalyse publiée la même année… ne retrouve ce lien que pour la passerelle, et ne le voit pas porté par les pays d'Asie ; les auteurs de l'étude jugent cette lecture plausible, et la question reste ouverte. » ; deux sources ajoutées.
- [ ] **V2** · étape « Moral Machine », histoire et description de la page : « 40 millions de décisions » ; MIT News dit « nearly 40 million ». → Corrigé le 29/11/2026 : « près de 40 millions » dans la page et dans la description.
- [ ] **V3** · étape « Le dilemme du tramway » : les textes de Foot (1967) et de Thomson (1985) ne sont pas lus ; leurs références viennent d'Awad et al. → À trancher : lire au moins les premières pages des deux articles avant validation (attribution « deux femmes à l'origine » à confirmer, et le rôle de l'article de Thomson de 1976). → Décidé le 20/12/2026 (D100) : OK pour attendre ; document listé dans documents-a-fournir.md.
- [ ] **V4** · étape « Moral Machine » : le rapport de la commission allemande n'est lu que par un extrait publié par un cabinet d'avocats (Dechert), le site du ministère n'ayant pas répondu. → À trancher : chercher la version officielle (bmdv.bund.de ou archive) avant validation. → Décidé le 20/12/2026 (D48) : rapport officiel lu dans la reproduction du Bundestag (Drucksache 18/13500), règles 2, 7, 8, 9 conformes ; remplace l'extrait Dechert.
- [ ] **V5** · étape « Moral Machine » : une réponse critique (Bigman et Gray, *Nature* 579, 2020) existe, non lue (dossier). → À trancher : le mythe donne déjà la critique de représentativité ; la lire pour savoir si elle apporte un argument que la page devrait présenter. → Décidé le 20/12/2026 (D101) : OK pour attendre ; document listé dans documents-a-fournir.md.

## 3. Simplifications à valider

- [ ] **S1** · bilan : quatre méthodes (expériences de pensée, foule, commission, voile), chacune avec un apport et une limite. À valider. → Vérifié : présentation équilibrée ; rien à changer.
- [ ] **S2** · animation `Voile` : règles et parts inventées (55 parts dont 2 au pire placé ; 47 dont au moins 8 ; égalité à 7). À valider. → Vérifié (arithmétique cohérente avec le mythe de l'étape 2 : 7 < 8) ; la note du composant dit « Règles et parts inventées ».
- [ ] **S3** · étape « Le voile d'ignorance », 🔴 : « La règle « le plus au total » maximise la moyenne : c'est un critère utilitariste. » Réalité : avec un nombre de places fixe, total et moyenne vont ensemble ; l'utilitarisme classique maximise le bien-être total. À valider. → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Tramway` (étape 0) : trois variantes (aiguillage, boucle, passerelle), comparaison aux moyennes de 42 pays. Repli : paragraphe (81, 72, 51 %), cohérent. → Vérifié (PMC7007553) : rien à changer.
- [ ] **A2** · `Machine` (étape 1) : trois dilemmes de voiture autonome, comparaison aux préférences de Moral Machine et aux règles allemandes. Repli : paragraphe, cohérent. → Vérifié : rien à changer.
- [ ] **A3** · `Voile` (étape 2) : choix d'une règle sans connaître sa place, puis cent tirages. Repli : paragraphe chiffré. → Vérifié : voir S2.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'choix-moraux': '<date>'` dans `src/data/relecture.ts`.
