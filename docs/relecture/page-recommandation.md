# Relecture : Recommander (page d'entrée `/recommandation/`)

- Page : `src/pages/recommandation/index.astro`
- Composants / animations : aucune animation ; cartes générées depuis la constante `MODULES` de la page (champs `titre`, `idee`, `lien`, `resume`) ; `<MiseAJour>`, `<Sources>`
- Dossier de sources : `docs/sources/recommander-sans-ia.md` (§ 1.1 Dewey, § 1.2 Ranganathan, § 1.3 Guide Michelin, § 1.4 Billboard) ; pour les résumés des cartes, grilles `avant-algorithmes.md`, `classer-notes.md`, `pagerank.md`, `ia-recommander.md`
- Date de vérification affichée : 17 octobre 2026 (`<MiseAJour date="2026-10-17" />` et `<Sources verifie="2026-10-17">`) ; évolutif : non
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

La page d'entrée n'est pas un module : elle n'a pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La grille suit le même format pour garder une trace de la relecture humaine.

## 1. Faits à vérifier

### Introduction

- [ ] **F1** · citation « À chaque lecteur son livre, à chaque livre son lecteur » : deux des cinq lois de Ranganathan · source : *The Five Laws of Library Science* ; `recommander-sans-ia.md` (« à chaque lecteur son livre » et « à chaque livre son lecteur ») → à vérifier
- [ ] **F2** · « le bibliothécaire indien S. R. Ranganathan (1931) » · source : `recommander-sans-ia.md` (publie en 1931 *The Five Laws*) ; la source affichée est la 2ᵉ édition (1957) → à vérifier
- [ ] **F3** · « [ces lois] décrivent déjà ce que font aujourd'hui les plateformes » · source : `recommander-sans-ia.md` (« avant la lettre, une définition de la recommandation ») → à vérifier
- [ ] **F4** · « En 1900, un fabricant de pneus offre aux automobilistes un guide des hôtels et des restaurants : c'est le premier Guide Michelin » · source : `recommander-sans-ia.md` § 1.3 (« offert gracieusement aux chauffeurs », Exposition universelle de 1900) ; Poullennec 2013 → à vérifier
- [ ] **F5** · « En 1958, le magazine américain *Billboard* lance le « Hot 100 », qui mélange ventes de disques, passages à la radio et écoutes sur juke-box » · source : numéro du 4 août 1958 (« disk jockey plays, juke box activity and sales at the retail level », `recommander-sans-ia.md` § 1.4) → à vérifier
- [ ] **F6** · « Dans la classification de Melvil Dewey (1876), huit divisions sur neuf de la religion sont consacrées au christianisme, et toutes les autres se partagent la dernière » · source : Dewey 1876 (divisions 210 à 290, `recommander-sans-ia.md` § 1.1) → à vérifier (voir V1)
- [ ] **F7** · « ranger un livre sous un numéro, c'est décider à côté de quoi on le trouvera » · source : `avant-algorithmes.astro`, étape « ranger » → à vérifier

### Cartes des modules (`MODULES`)

- [ ] **F8** · *Avant les algorithmes* : « Range des livres comme Dewey ou Ranganathan, découvre les guides et les jurys d'autrefois, et compose la recette d'un hit-parade… avant de le truquer » · source : `avant-algorithmes.astro` ; grille `avant-algorithmes.md` → à vérifier
- [ ] **F9** · *Classer par les notes* : « Trie des produits par moyenne ou prudemment, regarde l'incertitude fondre avec le nombre d'avis, fais vieillir un fil d'actualité et découvre pourquoi les avis forment un J » · source : `classer-notes.astro` ; grille `classer-notes.md` → à vérifier
- [ ] **F10** · *PageRank* : « Ajoute des liens dans un petit web, suis un surfeur qui clique au hasard, monte une ferme de liens et découvre que l'idée venait des citations scientifiques » · source : `pagerank.astro` ; grille `pagerank.md` → à vérifier
- [ ] **F11** · *Les IA qui recommandent* : « Note des vidéos, regarde un modèle découvrir des goûts cachés, change ce qu'il optimise, et observe les boucles de popularité » · source : `ia-recommander.astro` ; grille `ia-recommander.md` (même texte que dans `src/lib/carte-ia.ts`) → à vérifier

### « Voir aussi » et sources

- [ ] **F12** · « L'intelligence collective : quand un groupe en sait plus que chacun de ses membres, et quand il se copie » ; « L'IA : toutes les familles d'IA, par ce qu'elles font » · source : pages `/intelligence-collective/` et `/ia/` → à vérifier
- [ ] **F13** · bloc Sources : Ranganathan (2ᵉ éd., Digital Library of India, sans archive), Poullennec 2013, *Billboard* du 4 août 1958, Dewey 1876 (Projet Gutenberg) · source : `recommander-sans-ia.md` → à vérifier

## 2. Points de vigilance

- [ ] **V1** · Dewey : le « huit sur neuf » compte la division 210 *Natural Theology* (théologie naturelle) comme chrétienne. Le dossier et le module *Avant les algorithmes* disent la même chose ; vérifier dans le texte de 1876 que la formulation est défendable (sinon : « sept ou huit divisions sur neuf », ou « la seule division 290 pour toutes les religions non chrétiennes »).
- [ ] **V2** · Ranganathan : l'année affichée (1931) et l'édition citée en source (1957) diffèrent ; vérifier que les deux lois ont bien la même formulation dans l'édition de 1931 (le dossier cite-t-il la 1ʳᵉ édition ?).
- [ ] **V3** · « le premier Guide Michelin » et « Hot 100… mélange » : le module *Avant les algorithmes* précise « pour la première fois aux États-Unis » ; la page d'entrée ne le dit pas, ce qui reste juste. Vérifier qu'aucune des deux pages ne laisse croire que le Hot 100 est le premier palmarès (le dossier cite Billboard 1936/1940 et Oricon 1968).
- [ ] **V4** · Section « Bientôt » : les quatre modules ont un `lien`, la section est masquée (`aVenir.length > 0`) ; rien à faire, mais le champ `idee` n'est plus affiché nulle part : à garder ou retirer ?
- [ ] **V5** · Histoire mondiale : l'introduction cite un bibliothécaire indien, un guide français et un palmarès américain ; le dossier contient aussi les *banzuke* d'Edo et Oricon (Japon). Rien d'obligatoire ; à apprécier.
- [ ] **V6** · Date affichée (17 octobre 2026) antérieure à la publication de trois des quatre modules listés : à remettre à la date de cette relecture une fois les cases cochées.

## 3. Simplifications à valider

- [ ] **S1** · « Recommander, c'est très ancien » illustré par trois exemples européens et nord-américains plus Ranganathan ; les cartes résument chaque module en une phrase à l'impératif.
- [ ] **S2** · « huit divisions sur neuf… toutes les autres se partagent la dernière » : simplification de la classe 200 (voir V1).

## 4. Animations / interactions

- [ ] **A1** · Aucune animation. Cartes en HTML statique : la page se lit entièrement sans JavaScript. Vérifier à 375 px et le contraste du badge « Disponible » dans les deux thèmes.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Page validée (pas d'entrée dans `src/data/relecture.ts` : les pages d'entrée n'ont pas de bandeau « en construction »).
