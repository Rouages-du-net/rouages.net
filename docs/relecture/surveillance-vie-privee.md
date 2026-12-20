# Relecture : Surveillance et vie privée (`/modules/surveillance-vie-privee/`)

- Page : `src/pages/modules/surveillance-vie-privee.astro`
- Animations : `src/components/animations/surveillance/Panoptique.astro`, `Unique.astro`, `Metadonnees.astro` (calculs : `src/lib/surveillance.ts`)
- Dossier de sources : `docs/sources/penser-la-technique.md` (thème 5, et « Passe de relecture du 29 novembre 2026 »)
- Date de vérification affichée : 31 octobre 2026 (`<MiseAJour date="2026-10-31" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non (aucun fait daté qui bouge).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô : partir de la caméra dans la rue ; faits et sources inchangés)

## 1. Faits à vérifier

- [ ] **F1** · étape « Le panoptique », 🟡 : quand on ne peut pas savoir si l'on est observé·e, on se comporte comme si on l'était toujours. Source : SEP, « Michel Foucault », https://plato.stanford.edu/entries/foucault/ (« since inmates never know whether they are being observed, they must behave as if they are always seen »). → Vérifié (dossier [lu partiellement]) : rien à changer.
- [ ] **F2** · étape « Le panoptique », 🔴 : trois techniques du pouvoir disciplinaire : observation hiérarchique, jugement par rapport à une norme, examen. Source : SEP. → Vérifié le 29/11/2026 (SEP : « hierarchical observation, normalizing judgment, and the examination ») : rien à changer.
- [ ] **F3** · étape « Le panoptique », histoire : Bentham imagine le panoptique ; Foucault, *Surveiller et punir* (1975) ; citation sur les gardiens. Source : SEP (« published in 1975 »). → Vérifié le 29/11/2026 (SEP) : rien à changer ; pas de date pour Bentham, conformément au dossier (texte non lu). Voir S3.
- [ ] **F4** · étape « Rien à cacher », histoire : Daniel J. Solove, université George Washington, *San Diego Law Review*, 2007 ; l'argument « aucune menace tant que l'État ne découvre pas d'activité illégale ». Source : notice GWU, https://scholarship.law.gwu.edu/faculty_publications/158/ (dossier : résumé seulement). → Vérifié (résumé) : la page ne dit que ce que dit le résumé ; voir V2.
- [ ] **F5** · étape « Unique dans la foule », 🔴 : 20 quartiers × 2 sexes × 70 années × 365 jours ≈ un million de combinaisons pour 20 000 personnes ; « la plupart des combinaisons ne contiennent qu'une personne ». Source : calcul. → Corrigé le 29/11/2026 : voir V1.
- [ ] **F6** · étape « Unique dans la foule », histoire : Latanya Sweeney, recensement de 1990 : 87 % (216 millions sur 248) probablement uniques avec code postal, sexe et date de naissance. Source : Data Privacy Lab, https://dataprivacylab.org/projects/identifiability/ (dossier [lu]). → Corrigé le 29/11/2026 : voir V3 (seconde source, Golle, 63 % en 2000).
- [ ] **F7** · étape « Unique dans la foule », histoire : de Montjoye et al. (2013) : quinze mois, 1,5 million de personnes, quatre points suffisent pour 95 %. Source : *Scientific Reports* 3, 1376 (dossier [lu partiellement]). → Vérifié (dossier, citation « four spatio-temporal points are enough to uniquely identify 95% of the individuals ») : rien à changer.
- [ ] **F8** · étape « Rien que des métadonnées », histoire : Mayer, Mutchler et Mitchell (2016) : 823 volontaires, plus de 250 000 appels, 1,2 million de SMS ; exemple de l'arythmie confirmée ; conclusion sur la distinction contenu/métadonnées. Source : *PNAS* 113 (dossier [lu via un outil de synthèse] : 251 788 appels, 1 234 231 SMS). → Vérifié (dossier) : arrondis justes ; rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Unique dans la foule », 🔴 : « La plupart des combinaisons ne contiennent donc qu'une personne. » Faux : avec environ 1 022 000 combinaisons pour 20 000 personnes, la plupart sont vides ; c'est la plupart des **personnes** qui sont seules dans leur combinaison (≈ exp(−0,0196) ≈ 98 %, ce que donne l'animation et ce que dit son repli). → Corrigé le 29/11/2026 : « La plupart des combinaisons restent vides, et presque chaque personne se retrouve seule dans la sienne (98 % dans l'animation). » ; calcul noté au dossier.
- [ ] **V2** · étape « Rien à cacher », 🟡 : la position des défenseurs de la surveillance (sécurité, attentats, criminels, victimes) est présentée, mais sans source ; l'essai de Solove n'est connu que par son résumé. → À trancher : laisser la position de sécurité en termes généraux, ou la sourcer par un texte officiel (exposé des motifs d'une loi sur le renseignement, par exemple) ; lire le texte intégral de Solove. → Décidé le 20/12/2026 (D96) : argument résumé d'après Solove (2007, version préliminaire lue), ajouté aux sources ; exposé des motifs de 2015 non lu (Légifrance).
- [ ] **V3** · étape « Unique dans la foule », histoire : le « 87 % » de Sweeney est un fait surprenant appuyé sur une seule source. → Corrigé le 29/11/2026 : seconde source indépendante : P. Golle, réexamen sur le recensement de 2000 (page de l'auteur lue, résumé ; 63 % relevé dans le résumé). Ajout : « Refait sur le recensement de 2000, le calcul de Philippe Golle donne moins, 63 %, mais confirme l'essentiel. » ; source ajoutée à `<Sources>`.

## 3. Simplifications à valider

- [ ] **S1** · animation `Panoptique` : modèle inventé (chacun·e obéit si la chance d'être vu·e dépasse son envie d'enfreindre). Réalité : un modèle jouet, pas une donnée ; la note de l'animation le dit. À valider. → Vérifié : rien à changer.
- [ ] **S2** · étape « Unique dans la foule », 🟡 : « C'est pourquoi on parle de données « pseudonymisées » plutôt qu'anonymes. » Réalité : en droit européen (RGPD), données pseudonymisées et anonymisées sont deux catégories distinctes, et certaines données peuvent être vraiment anonymisées (agrégation, bruit, comme le dit le 🔴). À valider. → Vérifié : le 🔴 dit comment protéger un fichier ; formulation acceptable.
- [ ] **S3** · étape « Le panoptique », histoire : « Le philosophe Jeremy Bentham a imaginé le panoptique ». Réalité : Bentham attribuait l'idée de départ à son frère Samuel (non sourcé dans le dossier). → À trancher : attribution unique possible ; à sourcer (lettres de Bentham) avant de nuancer. → Décidé le 20/12/2026 (D44) : « décrit en 1791 le panoptique, repris d'un plan de son frère » ; lettre I lue (« lately contrived by my brother »), ajoutée aux sources.

## 4. Animations

- [ ] **A1** · `Panoptique` (étape 0) : cent cellules, curseur de la part réellement regardée, case « tour opaque ». Repli : paragraphe qui décrit les deux cas, cohérent. → Vérifié : rien à changer.
- [ ] **A2** · `Unique` (étape 2) : ville inventée de 20 000 habitant·es (20 quartiers, naissances de 1940 à 2009), quatre cases. Repli : « environ mille… divise par deux… une dizaine… 98 % ». → Vérifié (calcul : 20 000/20 = 1 000 ; /2 = 500 ; /70 ≈ 7 ; unicité ≈ 98 %) : cohérent avec la page corrigée (V1) ; « une dizaine » arrondit 7.
- [ ] **A3** · `Metadonnees` (étape 3) : journal d'appels inventé (sept lignes), bouton « Chercher à qui sont ces numéros ». Repli : paragraphe, cohérent ; inspiré de Mayer et al. (2016), journal inventé, sans donnée réelle. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'surveillance-vie-privee': '<date>'` dans `src/data/relecture.ts`.
