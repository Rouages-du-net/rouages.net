# Relecture : Les IA qui classent (`/modules/ia-classer/`)

- Page : `src/pages/modules/ia-classer.astro`
- Animations : `src/components/animations/classer/Trier.astro`, `FiltreSpam.astro`, `Seuil.astro`, `ArbreCourriel.astro`, `TriCV.astro` (calculs et données : `src/lib/classer.ts`, arbre ID3 de `src/lib/apprendre.ts`, hasard de `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/ia-classer.md`
- Date de vérification affichée : 16 octobre 2026 (`<MiseAJour date="2026-10-16" evolutif=… />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (« calendrier du règlement européen sur l'IA »), sans « état au » → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" … />`, `verifie="2026-11-29"`, « état au 29 novembre 2026 » dans l'encart « Qui décide ? » (voir V2).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés).

## 1. Faits à vérifier

- [ ] **F1** · étape « Trier, c'est décider », 🟡 : caractéristiques, catégories fixées par des humains, apprentissage supervisé. Source : Sebastiani 2002. → Vérifié : rien à changer.
- [ ] **F2** · étape « Trier, c'est décider », 🟡 : environ 45 % des courriels envoyés dans le monde en 2025 étaient du spam, selon Kaspersky. Source : Securelist, 11 février 2026 (44,99 %, dossier § 4). → Vérifié : attribué à l'entreprise, comme le demande le dossier ; rien à changer.
- [ ] **F3** · étape « Trier, c'est décider », 🔴 : un classeur est une fonction d'un vecteur de caractéristiques vers une étiquette. Source : définition d'usage (Sebastiani). → Vérifié : rien à changer.
- [ ] **F4** · étape « Trier, c'est décider », histoire : sketch des Monty Python (BBC, 1970) ; premier emploi en ce sens relevé par Merriam-Webster en 1990. Source : Merriam-Webster ; Templeton. → Vérifié : rien à changer.
- [ ] **F5** · étape « Trier, c'est décider », histoire : « Le plus ancien envoi publicitaire de masse connu sur un réseau date de mai 1978 » (DEC) ; « une violation flagrante » ; Canter et Siegel 1994, « la plus célèbre ». Source : Templeton, messages d'époque (dossier § 3). → Corrigé le 29/11/2026 : voir V3 (« sur l'ARPANET ») ; citation vérifiée (message du major Raymond Czahor, de l'agence qui gérait le réseau : « THIS WAS A FLAGRANT VIOLATION OF THE USE OF ARPANET »).
- [ ] **F6** · étape « Compter les mots », 🟢 et 🟡 : 24 courriels ; « cliquez » huit fois plus fréquent dans ses spams ; « naïf ». Source : code `FiltreBayes` (calcul refait : rapport de « cliquez » = 8,00). → Vérifié : rien à changer.
- [ ] **F7** · étape « Compter les mots », 🔴 : règle de Bayes, lissage de Laplace (+1), somme de logarithmes ; filtres modernes. Source : code ; Sahami et al. 1998. → Vérifié : rien à changer (voir S2).
- [ ] **F8** · étape « Compter les mots », histoire : Bayes († 1761), Price, volume de 1763 ; Laplace 1774, indépendamment, reconnaît l'antériorité de Bayes. Source : Bayes et Price 1763 ; Laplace 1814 ; Stigler 1983 (dossier § 1). → Vérifié : rien à changer.
- [ ] **F9** · étape « Compter les mots », histoire : Maron 1961 ; Spärck Jones 1972 (IDF) et sa devise. Source : Sebastiani ; Spärck Jones 1972 ; BCS 2007. → Vérifié : rien à changer.
- [ ] **F10** · étape « Compter les mots », histoire et mythes : Sahami, Dumais, Heckerman, Horvitz 1998 ; Paul Graham 2002. Source : article de 1998 ; « A Plan for Spam ». → Vérifié : rien à changer.
- [ ] **F11** · étape « Compter les mots », vérifie : « Une vraie banque » soupçonnée à cause de « mot de passe », puis apprise comme normale. Source : calcul (80 % de spam ; 23 % après l'avoir apprise comme normale). → Vérifié : rien à changer.
- [ ] **F12** · étape « Le seuil », 🟢, 🟡 et 🔴 : probabilité, seuil, faux positifs et négatifs, matrice de confusion, sensibilité, spécificité, courbe ROC, aire sous la courbe. Source : Fawcett 2006 ; glossaire `faux-positif`. → Vérifié : rien à changer.
- [ ] **F13** · étape « Le seuil », histoire : seuil de 99,9 % de Sahami et al. ; 36 spams bloqués sur 45, 9 passés, 3 courriels légitimes bloqués sur 177. Source : Sahami et al. 1998 (dossier : 36 / 9 / 3 / 174). → Vérifié : rien à changer.
- [ ] **F14** · étape « Le seuil », histoire : Yerushalmy 1947 ; courbe ROC issue de la détection du signal (radar), puis psychologie et médecine. Source : Yerushalmy 1947 ; Calì et Longobardi ; APS (dossier § 7). → Vérifié : formulation prudente conforme au dossier ; rien à changer.
- [ ] **F15** · étape « Un arbre qui s'explique », 🟡 : raccourci « inconnu = spam ». Source : calcul (arbre « contacts ? oui → normal, non → spam »). → Vérifié : rien à changer.
- [ ] **F16** · étape « Un arbre qui s'explique », 🔴 : ID3, entropie ; boîte noire et explications approximatives. Source : Quinlan 1986 ; Rudin 2019. → Vérifié : rien à changer.
- [ ] **F17** · étape « Un arbre qui s'explique », histoire : Hunt 1966 (CLS) ; Quinlan, basé en Australie, ID3 en 1978 avec Donald Michie (fin de partie d'échecs), publié en 1986, puis C4.5 ; CART 1984 ; forêts aléatoires de Breiman et Adele Cutler ; Rudin 2019. Source : dossier § 6. → Vérifié : rien à changer.
- [ ] **F18** · étape « Quand on classe des personnes », 🟡 : l'interruption de carrière, « bien plus fréquente chez les femmes après un congé parental ». Source : aucune dans le dossier (voir V1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F19** · étape « Quand on classe des personnes », 🔴 : plusieurs définitions de l'équité, qui ne peuvent en général pas être satisfaites toutes en même temps. Source : aucune sur la page (voir V4). → Corrigé le 29/11/2026 : voir V4.
- [ ] **F20** · étape « Quand on classe des personnes », histoire : Pays-Bas, système à partir de 2013, nationalité comme indicateur, des dizaines de milliers de familles, « injustice sans précédent », démission du gouvernement en janvier 2021, amende de 2,75 millions d'euros. Source : Autoriteit Persoonsgegevens ; Amnesty International (dossier § 9). → Vérifié : rien à changer.
- [ ] **F21** · étape « Quand on classe des personnes », histoire : Ofqual 2020, environ 39 % des notes de A level abaissées, décision du 17 août. Source : GOV.UK ; Ofqual 2021. → Vérifié (les 39 % portent sur des entrées par matière ; « des notes » est exact) : rien à changer.
- [ ] **F22** · étape « Quand on classe des personnes », qui décide : RGPD, article 22 et considérant 71 ; CJUE, SCHUFA (2023) ; annexe III, point 4, du règlement sur l'IA ; obligations au 2 décembre 2027 ; Défenseur des droits et CNIL, 2020. Source : dossier § 8. → Vérifié (règlement (UE) 2026/1744 relu le 29/11/2026 via Cellar : annexe III au 2 décembre 2027) ; « état au » ajouté (V2).
- [ ] **F23** · bilan : tableau faux positifs / faux négatifs. Source : glossaire. → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Quand on classe des personnes », 🟡 (et commentaire de `historique` dans `src/lib/classer.ts`) : « l'interruption de carrière, bien plus fréquente chez les femmes après un congé parental » n'a pas de source. Insee Première n° 1454 (25 juin 2013, lue le 29/11/2026) : après une naissance, « un père sur neuf a réduit ou interrompu son activité professionnelle au moins un mois, contre plus d'une mère sur deux » ; chez les femmes, surtout par le congé parental. → Corrigé le 29/11/2026 : source Insee ajoutée à `<Sources>` et au dossier, la phrase précise « en France, après une naissance, plus d'une mère sur deux réduit ou interrompt son activité, contre un père sur neuf (Insee, 2013) ».
- [ ] **V2** · encart « Qui décide ? » : calendrier du règlement sur l'IA déclaré évolutif, mais pas de « état au [date] ». → Corrigé le 29/11/2026 : « (état au 29 novembre 2026) » après la date du 2 décembre 2027.
- [ ] **V3** · étape « Trier, c'est décider », histoire : « Le plus ancien envoi publicitaire de masse connu sur un réseau » élargit ce que dit le dossier (« sur l'ARPANET »). → Corrigé le 29/11/2026 : « sur l'ARPANET ».
- [ ] **V4** · étape « Quand on classe des personnes », 🔴 : l'incompatibilité des définitions de l'équité n'a pas de source sur la page. J. Kleinberg, S. Mullainathan, M. Raghavan, « Inherent Trade-Offs in the Fair Determination of Risk Scores » (arXiv 1609.05807, 19 septembre 2016, résumé lu le 29/11/2026 : « except in highly constrained special cases, there is no method that can satisfy these three conditions simultaneously ») ; A. Chouldechova, « Fair prediction with disparate impact » (arXiv 1703.00056, notice lue). → Corrigé le 29/11/2026 : les deux références ajoutées à `<Sources>` et au dossier ; texte inchangé.

## 3. Simplifications à valider

- [ ] **S1** · animation `Trier` : six courriels inventés, en `.example`. → Vérifié : rien à changer.
- [ ] **S2** · `FiltreBayes` : modèle « présence des mots » (on compte les courriels où le mot apparaît, lissage (n + 1)/(N + 2)), qui ne tient compte que des mots présents ; une version complète (Bernoulli) compterait aussi les mots absents. Le 🔴 donne la formule générale ; l'écart est sans effet sur la leçon. → Vérifié : acceptable ; rien à changer.
- [ ] **S3** · étape « Le seuil », 🟡 : « On ne peut presque jamais supprimer les deux » erreurs. → Vérifié : « presque » suffit ; rien à changer.
- [ ] **S4** · animation `TriCV` : données inventées (300 décisions passées, probabilités fixées dans `historique`), dit dans la note. → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Trier` (étape 0) : six courriels de l'examen, réponse et indice après chaque choix. Repli : liste complète avec réponses et indices, cohérente. → Vérifié : rien à changer.
- [ ] **A2** · `FiltreSpam` (étape 1) : 24 exemples (12 spams) ; recalcul : « cliquez » ×8, « réunion » ÷4, « lien » ×4 ; « Hameçonnage » 99,5 %, « Un ami » 2 %, « Une vraie banque » 80 %. Repli cohérent. → Vérifié : rien à changer.
- [ ] **A3** · `Seuil` (étape 2) : recalcul de la matrice sur les 24 courriels d'examen : à 50 %, 12 spams bloqués sur 12 et 4 courriels normaux perdus ; à 99 %, aucun perdu et 3 spams qui passent. Chiffres du repli exacts. → Vérifié : rien à changer.
- [ ] **A4** · `ArbreCourriel` (étape 3) : avec toutes les questions, une seule (« contacts ») ; erreurs : relevé de banque, promotion de la librairie, avis du transporteur (repli exact). Sans « contacts » : « argent ? → spam ; sinon lien ? → spam ; sinon normal », 5 erreurs (« argent ou lien = spam », repli exact). → Vérifié : rien à changer.
- [ ] **A5** · `TriCV` (étape 4) : recalcul : 134 candidatures qualifiées sur 400 (« environ 130 ») ; femmes 57 %, hommes 94 %, avec ou sans la colonne « genre » ; sans l'interruption de carrière, 100 % et 100 %. Repli exact. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-classer': '<date>'` dans `src/data/relecture.ts`.
