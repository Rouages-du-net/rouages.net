# Relecture : La sagesse des foules (`/modules/sagesse-des-foules/`)

- Page : `src/pages/modules/sagesse-des-foules.astro`
- Animations : `src/components/animations/foules/Foire.astro` (utilisée deux fois, la seconde avec `avecBiais`), `Jury.astro`, `Cascade.astro` (calculs : `src/lib/sagesse.ts`, sans test unitaire ; tirages : `hasard` de `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/intelligence-collective.md` (thème 1)
- Date de vérification affichée : 19 octobre 2026 (`<MiseAJour date="2026-10-19" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non (faits historiques, théorèmes).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits, niveau 🔴, encarts et sources inchangés hors corrections ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « Le bœuf de Galton », 🟡 et 🔴 : les erreurs indépendantes se compensent ; erreur de la moyenne σ/√n ; médiane plus robuste ; estimations de l'animation tirées avec un écart type de 75 livres. Source : statistique élémentaire ; code `estimations` (Box-Muller). → Vérifié : rien à changer.
- [ ] **F2** · étape « Galton », histoire : 1907, foire de l'ouest de l'Angleterre, poids du bœuf abattu et préparé, 787 estimations lisibles ; *Nature* ; médiane, « un vote, une valeur » ; à moins de 1 % du poids réel. Source : Wallis 2014 (qui cite « Vox Populi » ; scan de *Nature* non lisible par l'outil, dossier). → Vérifié : médiane publiée à 0,8 %, corrigée à 0,9 % : « moins de 1 % » juste dans les deux cas ; rien à changer.
- [ ] **F3** · étape « Galton », histoire : R. H. Hooker estime la moyenne ; Galton donne 1 197 livres ; Wallis (2014) : chiffres publiés erronés de quelques livres, poids réel 1 197, la moyenne tombait pile. Source : Wallis 2014. → Vérifié : rien à changer.
- [ ] **F4** · étape « Galton », histoire : Galton a forgé le mot « eugénisme » ; en 2020, UCL retire son nom d'un amphithéâtre. Source : page de presse d'UCL (dans `<Sources>`, mais jamais ouverte : 403, dossier). → Corrigé le 29/11/2026 : deux sources lues ajoutées : J. Cain (professeur à UCL, Galton Lecture Theatre débaptisé, photos de juin 2020) ; *BBC Science Focus*, 11 août 2020 (« He coined the term » ; annonce de juin) ; texte : « En juin 2020 ».
- [ ] **F5** · étape « Galton », mythe : « Galton voulait prouver la bêtise des foules », récit répandu ; son article parle de la valeur d'un vote démocratique ; c'est un lecteur qui a mis la moyenne en avant. Source : Wallis 2014 (« one vote one value », Hooker). → Vérifié : rien à changer (le récit n'est pas attribué).
- [ ] **F6** · étape « Une erreur partagée », 🔴 : estimation = vrai poids + erreur commune + erreur personnelle ; biais. Source : code (`biais`) ; glossaire `biais`. → Vérifié : rien à changer.
- [ ] **F7** · étape « Le jury de Condorcet », 🟡 et 🔴 : p > 1/2 et indépendance → la majorité a de plus en plus raison ; p < 1/2 → l'inverse ; loi binomiale calculée exactement ; causes communes. Source : SEP, Dietrich et Spiekermann ; code `majoriteJuste` (somme exacte en logarithmes). → Vérifié : rien à changer (le cas p < 1/2 est une déduction mathématique, signalée au dossier).
- [ ] **F8** · étape « Condorcet », histoire : 1785, *Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix* ; « théorème du jury ». Source : SEP. → Vérifié : rien à changer.
- [ ] **F9** · étape « Quand on se copie », 🔴 : modèle de 1992 ; deux choix d'avance → cascade ; « avec des indices justes 65 fois sur 100, la majorité se trompe environ une fois sur quatre en cascade, contre une fois sur dix environ quand chacun·e répond seul·e ». Source : Bikhchandani et al. 1992 (résumé) ; code `cascade`. → Corrigé le 29/11/2026 : rejoué, avec 20 personnes la majorité « se trompe » 22,5 % du temps en cascade, mais seule 5 % du temps : les 12 % affichés par l'animation comptaient 6,7 % d'égalités (10 contre 10) comme des erreurs. File passée à 21 personnes (voir V1) : « la majorité se trompe un peu plus d'une fois sur cinq (22 %) en cascade, contre moins d'une fois sur dix (8 %, calcul binomial) ».
- [ ] **F10** · étape « Cascade », histoire : 1992, S. Bikhchandani, D. Hirshleifer, I. Welch, modes, conformismes, « fragilité » ; 2011, ETH Zurich, J. Lorenz et al., 144 participant·es, trois effets. Source : RePEc (résumé) ; Lorenz et al., *PNAS* (PMC, lu partiellement). → Vérifié : rien à changer (« petite expérience » respecte le point d'attention).
- [ ] **F11** · étape « Cascade », mythe : lien vers la boucle de popularité (`/modules/ia-recommander/#boucle`). → Vérifié : l'ancre existe (citée par la page de section) ; rien à changer.
- [ ] **F12** · bilan : quatre conditions (savoir un peu, erreurs variées, indépendance, agrégation). Source : synthèse du module (proche de Surowiecki, non cité). → Vérifié : rien à changer.
- [ ] **F13** · `<Sources>` : 6 sources. → Corrigé le 29/11/2026 : 8 sources (ajouts : J. Cain ; *BBC Science Focus*).

## 2. Points de vigilance

- [ ] **V1** · animation `Cascade` : avec une file de 20 personnes, une égalité 10-10 est fréquente quand chacun·e répond seul·e (6,7 % des files) et le bouton « 1 000 files » la comptait comme une erreur de la majorité (affichage d'environ 12 %, contre 5 % d'erreurs réelles). → Corrigé le 29/11/2026 : file de 21 personnes (impair : jamais d'égalité), grille de 7 colonnes (3 rangées) ; repli, légende et 🔴 alignés (moins d'une fois sur dix seul·e, un peu plus d'une fois sur cinq en cascade ; rejoué : 7,1 % et 21,8 % sur les 1 000 files de l'animation).
- [ ] **V2** · étape « Galton » : `<Sources>` citait la page de presse d'UCL sans qu'elle ait jamais été lue (403) ; « forgé le mot eugénisme » sans source lue. → Corrigé le 29/11/2026 : voir F4. → À trancher : la page d'UCL elle-même reste illisible par l'outil ; la date de 1883 pour le mot « eugénisme » (vue en résumé de recherche) n'est pas publiée. → Décidé le 20/12/2026 (D23) : gardé tel quel (recommandation acceptée).
- [ ] **V3** · étape « Galton », histoire : les citations de Galton viennent toutes de Wallis (2014) ; le scan de « Vox Populi » n'a pas été lu. → À trancher : lire le scan de *Nature* (OCR) avant validation. → Décidé le 20/12/2026 (D54) : scan de Nature (1907) lu : 787, médiane 1 207, poids 1 198 ; la page cite déjà Galton directement, rien à changer.
- [ ] **V4** · `docs/SOURCES.md`, « Liens morts » : aucun lien d'archive. → À trancher : non traité dans cette passe. → Liens d'archive ajoutés le 1/12/2026 (`scripts/sources/archiver.py`) pour toutes les sources qu'a capturées la Wayback Machine.

## 3. Simplifications à valider

- [ ] **S1** · animation `Foire` : estimations gaussiennes centrées sur le vrai poids (σ = 75 livres) ; les vraies estimations de 1907 ne sont ni centrées ni gaussiennes (quartiles 1 162 et 1 236 selon le dossier). Annoncé (« Estimations simulées »). → Vérifié : rien à changer.
- [ ] **S2** · animation `Cascade` : règle simplifiée « suivre dès deux voix d'avance » (exacte dans le modèle de 1992 quand on départage en suivant son indice, d'après le commentaire du code ; non vérifiée sur l'article, lu en résumé). → Vérifié : acceptable ; → À trancher : confirmer la règle de départage sur le texte de l'article (JSTOR). → Décidé le 20/12/2026 (D104) : OK pour attendre ; document listé dans documents-a-fournir.md.
- [ ] **S3** · étape « Condorcet » : même compétence pour tous et votes indépendants (dit au 🔴). → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Foire` (étapes 0 et 1) : 1 à 800 estimations ; histogramme par tranches de 20 livres ; traits « vrai poids » et « moyenne » ; version `avecBiais` avec erreur commune de 0 à 150 livres (départ : 787 estimations, 60 livres). Rejoué : graine 7, 787 estimations → moyenne 1 195, médiane 1 193, erreur individuelle moyenne 61 livres ; graine 21 avec 60 livres → moyenne 1 256. Replis cohérents. → Vérifié : rien à changer.
- [ ] **A2** · `Jury` (étape 2) : p de 30 à 80 %, n impair de 1 à 201 ; courbe exacte. Rejoué : p = 0,55 → 63,3 % (11), 84,4 % (101), 99,9 % (1 001) ; p = 0,45 → 36,7 %, 15,6 %, 0,1 %. Repli exact. → Vérifié : rien à changer.
- [ ] **A3** · `Cascade` (étape 3) : file, case « voit les réponses », boutons « une file » et « 1 000 files ». → Corrigé le 29/11/2026 : voir V1.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'sagesse-des-foules': '<date>'` dans `src/data/relecture.ts`.
