# Relecture : L'intelligence collective (page d'entrée `/intelligence-collective/`)

- Page : `src/pages/intelligence-collective/index.astro`
- Composants / animations : aucune animation ; cartes générées depuis la constante `MODULES` de la page (champs `titre`, `idee`, `lien`, `resume`) et trois cartes fixes « Déjà sur le site » ; `<MiseAJour>`, `<Sources>`
- Dossier de sources : `docs/sources/intelligence-collective.md` (Galton, Condorcet, Ostrom) ; pour les résumés des cartes, grilles `sagesse-des-foules.md`, `construire-ensemble.md`, `deliberer.md`, `ia-collective.md`, `ia-chercher.md`, `ia-recommander.md`
- Date de vérification affichée : 16 octobre 2026 (`<MiseAJour date="2026-10-16" />` et `<Sources verifie="2026-10-16">`) ; évolutif : non
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

La page d'entrée n'est pas un module : elle n'a pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La grille suit le même format pour garder une trace de la relecture humaine.

## 1. Faits à vérifier

### Introduction

- [ ] **F1** · « En 1907, le statisticien Francis Galton analyse 787 estimations du poids d'un bœuf, faites par les visiteur·ses d'une foire anglaise » · source : Galton, « Vox Populi » (*Nature*, 7 mars 1907) d'après Wallis 2014 (« there were 787 entries ») ; `intelligence-collective.md` → à vérifier
- [ ] **F2** · « la valeur du milieu tombe à moins de 1 % du vrai poids » (médiane) · source : `intelligence-collective.md` ; `sagesse-des-foules.astro`, étape « boeuf » → à vérifier
- [ ] **F3** · « la moyenne, d'après une relecture de ses archives, tombe pile dessus » · source : Wallis 2014 (moyenne et poids réel : 1 197 livres) ; `sagesse-des-foules.astro` (« La moyenne tombait pile ») → à vérifier
- [ ] **F4** · « Les erreurs, nombreuses et indépendantes, se compensent » · source : `intelligence-collective.md` ; `sagesse-des-foules.astro` → à vérifier
- [ ] **F5** · « Dès 1785, Condorcet avait montré une idée voisine pour les votes » · source : Condorcet, *Essai sur l'application de l'analyse…* (1785) ; Dietrich et Spiekermann (SEP, *Jury Theorems*) → à vérifier
- [ ] **F6** · condition : « que chacun·e ait un peu plus d'une chance sur deux d'avoir raison, et ne copie pas son voisin » · source : `intelligence-collective.md` (« compétence > 1/2 **et** indépendance ») → à vérifier
- [ ] **F7** · « la politologue Elinor Ostrom a reçu le prix Nobel d'économie en 2009 pour avoir montré comment des communautés gèrent durablement des ressources partagées » · source : Fondation Nobel, *Elinor Ostrom, Facts* ; `intelligence-collective.md` → à vérifier (voir V2)
- [ ] **F8** · « Les algorithmes peuvent aider un groupe à penser ensemble, ou au contraire le pousser à se copier » · source : modules `deliberer` et `ia-recommander` (boucle de popularité) → à vérifier
- [ ] **F9** · « les IA actuelles sont elles-mêmes faites du travail de millions de personnes » · source : module `ia-collective` (textes du web, annotation, retours humains) ; grille `ia-collective.md` → à vérifier

### Cartes des modules (`MODULES`)

- [ ] **F10** · *La sagesse des foules* : « Fais estimer le poids d'un bœuf à toute une foire, règle la taille d'un jury, puis laisse les gens se copier et regarde la sagesse de la foule s'effondrer » · source : `sagesse-des-foules.astro` ; grille `sagesse-des-foules.md` → à vérifier
- [ ] **F11** · *Construire ensemble* : « Surveille un wiki, classe des galaxies avec des milliers de volontaires, partage un lac à six, et découvre les règles qui font tenir les communs » · source : `construire-ensemble.astro` ; grille `construire-ensemble.md` → à vérifier
- [ ] **F12** · *Délibérer avec des algorithmes* : « Fais voter une foule sur les VTC et regarde l'algorithme trouver ce qui la rassemble, classe des notes de contexte par le pont, puis tire une assemblée au sort » · source : `deliberer.astro` (vTaiwan et Uber) ; grille `deliberer.md` → à vérifier
- [ ] **F13** · *L'IA, fruit d'une intelligence collective* : « Tire des exemples d'entraînement de GPT-3, déchiffre un mot avec des internautes comme reCAPTCHA, puis apprends à une IA ce que tu préfères » · source : `ia-collective.astro` ; grille `ia-collective.md` → à vérifier

### « Déjà sur le site » et sources

- [ ] **F14** · carte *Les IA qui cherchent et optimisent* (`#fourmis`) : « Des fourmis sans chef qui trouvent le chemin le plus court, et les algorithmes qui les imitent » · source : `ia-chercher.astro`, étape « S'inspirer des fourmis » (ancre `fourmis` présente) → à vérifier
- [ ] **F15** · carte *Les IA qui recommandent* (`#boucle`) : « Quand voir ce que les autres écoutent rend les succès plus inégaux et plus imprévisibles » · source : `ia-recommander.astro`, étape « La boucle de popularité » (ancre `boucle` présente ; expérience MusicLab) → à vérifier
- [ ] **F16** · carte *Recommander* : « Des bibliothécaires aux IA : comment l'avis des autres devient une recommandation » · source : `/recommandation/` → à vérifier
- [ ] **F17** · bloc Sources : Wallis 2014 (arXiv), Dietrich et Spiekermann 2021 (SEP, sans archive), Fondation Nobel · source : `intelligence-collective.md` → à vérifier

## 2. Points de vigilance

- [ ] **V1** · Section « Bientôt » vide : les quatre modules ont un `lien`, donc `aVenir` est vide, mais la section `<h2>Bientôt</h2>` s'affiche toujours avec une liste `<ul>` vide (le titre ne bascule sur « Les modules prévus » que si rien n'est disponible). → À trancher : masquer la section quand `aVenir` est vide (comme sur *Recommander*). → Corrigé le 18/12/2026 : la section n’apparaît que si un module reste à venir.
- [ ] **V2** · « prix Nobel d'économie » : le module *Construire ensemble* écrit « prix de la Banque de Suède en sciences économiques en mémoire d'Alfred Nobel, partagé avec Oliver Williamson ». La page d'entrée (et le dossier) gardent la forme courte. → À trancher : garder la forme d'usage courante ou aligner sur le module (« prix Nobel d'économie, partagé avec Oliver Williamson »). → Décidé le 20/12/2026 : forme d'usage gardée, « prix Nobel d'économie en 2009, partagé avec Oliver Williamson ».
- [ ] **V3** · « la moyenne… tombe pile dessus » : vrai d'après Wallis (1 197 livres), mais Galton avait publié des chiffres légèrement faux ; « d'après une relecture de ses archives » le signale. Cohérent avec *La sagesse des foules*.
- [ ] **V4** · « un peu plus d'une chance sur deux » : le théorème vaut pour toute probabilité strictement supérieure à 1/2 ; « un peu plus » suffit mais pourrait laisser croire que la marge doit être faible. Acceptable ?
- [ ] **V5** · Exemples tous européens ou nord-américains dans l'introduction (Galton, Condorcet, Ostrom) ; les modules citent aussi vTaiwan, Ushahidi (Kenya). Rien d'obligatoire ; à apprécier.
- [ ] **V6** · Date affichée (16 octobre 2026) antérieure à la publication des quatre modules listés : à remettre à la date de cette relecture une fois les cases cochées.

## 3. Simplifications à valider

- [ ] **S1** · « Les erreurs… se compensent » : simplification juste pour des erreurs indépendantes et sans biais commun (le glossaire, entrée « Biais », le précise).
- [ ] **S2** · Le théorème du jury de Condorcet résumé en une phrase (compétence > 1/2 et indépendance), sans la taille du groupe.

## 4. Animations / interactions

- [ ] **A1** · Aucune animation. Cartes en HTML statique : la page se lit entièrement sans JavaScript. Vérifier à 375 px et les liens à ancre (`#fourmis`, `#boucle`) : ils doivent ouvrir l'étape même quand le lecteur est en mode « une étape par écran ».

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Page validée (pas d'entrée dans `src/data/relecture.ts` : les pages d'entrée n'ont pas de bandeau « en construction »).
