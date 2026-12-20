# Relecture : L'IA (page d'entrée `/ia/`)

- Page : `src/pages/ia/index.astro`
- Composants / animations : aucune animation ; cartes des modules générées depuis `BUTS` de `src/lib/carte-ia.ts` (champs `nom`, `lien`, `resume`, `exemples`) ; `<MiseAJour>`, `<Sources>`
- Dossier de sources : `docs/sources/ia-intro.md` (§ 1, Dartmouth et AI Act) ; pour les résumés des cartes, les grilles et dossiers de chaque module (`ia.md`, `apprendre.md`, `ia-texte.md`…)
- Date de vérification affichée : 16 octobre 2026 (`<MiseAJour date="2026-10-16" />` et `<Sources verifie="2026-10-16">`) ; évolutif : non
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

La page d'entrée n'est pas un module : elle n'a pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La grille suit le même format pour garder une trace de la relecture humaine.

## 1. Faits à vérifier

### Titre, description et introduction

- [ ] **F1** · description et intro : « des modules animés, avec de vrais petits modèles qui tournent dans ton navigateur » · source : modules `apprendre`, `ia-texte`, `ia-voir`, `ia-classer`, `ia-entendre` (entraînement ou calcul côté navigateur) → à vérifier
- [ ] **F2** · « On dit « IA » pour un filtre anti-spam, un GPS, une voiture qui freine seule ou un assistant qui écrit des poèmes » · source : module `ia` (étape « définir », effet IA) ; `ia-intro.md` → à vérifier
- [ ] **F3** · « Ces machines n'ont presque rien en commun, sinon qu'elles font des choses qu'on croyait réservées à l'intelligence humaine » · source : module `ia` (définitions d'usage) → à vérifier
- [ ] **F4** · « Le mot lui-même date de 1955 » · source : proposition de Dartmouth, datée du 31 août 1955 (`ia-intro.md` § 1, [1]) → à vérifier
- [ ] **F5** · « quatre chercheurs américains » (McCarthy, Minsky, Rochester, Shannon) · source : `ia-intro.md` § 1 (le dossier donne leurs affiliations : Dartmouth, Harvard, IBM, Bell Labs, pas leur nationalité) → à vérifier
- [ ] **F6** · « ont proposé d'étudier, l'été suivant » (été 1956, Dartmouth College) · source : `ia-intro.md` § 1, citation « during the summer of 1956 » → à vérifier
- [ ] **F7** · « comment une machine pourrait « simuler » l'apprentissage et l'intelligence » · source : « a machine can be made to simulate it » (`ia-intro.md` § 1) → à vérifier
- [ ] **F8** · AI Act : un système d'IA « déduit, à partir de ce qu'il reçoit, comment produire des prédictions, des contenus, des recommandations ou des décisions » · source : règlement (UE) 2024/1689, art. 3, point 1 (texte français cité dans `ia-intro.md` § 1, [2]) → à vérifier
- [ ] **F9** · « Certaines IA suivent des règles écrites à la main, d'autres cherchent dans un très grand nombre de possibilités, beaucoup apprennent à partir d'exemples » · source : module `ia` ; `MECANISMES` de `src/lib/carte-ia.ts` → à vérifier

### « Par où commencer »

- [ ] **F10** · carte 1, *L'IA, c'est quoi ?* : « ce qu'on appelle IA (ou pas), règles ou exemples, trois façons d'apprendre, la carte de toutes les IA et leur histoire » · source : `src/pages/modules/ia.astro` (étapes et ancres) ; grille `ia.md` → à vérifier
- [ ] **F11** · carte 2, *Comment apprend une machine* : « Un neurone, une descente de gradient, un réseau qui apprend sous tes yeux, et des données qui font le modèle. Utile pour tous les modules suivants » · source : `src/pages/modules/apprendre.astro` ; grille `apprendre.md` → à vérifier

### « Les IA, par ce qu'elles font » (résumés de `BUTS`, `src/lib/carte-ia.ts`)

- [ ] **F12** · *Les IA qui écrivent* : « Comment marche un ChatGPT : tokens, plongements, attention, et les humains derrière » · source : `ia-texte.astro` ; grille `ia-texte.md` → à vérifier
- [ ] **F13** · *Les IA qui voient* : « Des pixels aux réseaux convolutifs : dessine, filtre, entraîne un petit réseau, et regarde ce que pose la reconnaissance faciale » · source : `ia-voir.astro` ; grille `ia-voir.md` → à vérifier
- [ ] **F14** · *Les IA qui entendent et parlent* : « Le son en nombres, le spectrogramme, une machine qui reconnaît des voyelles et une autre qui parle ; et ta voix, une donnée à protéger » · source : `ia-entendre.astro` ; grille `ia-entendre.md` → à vérifier
- [ ] **F15** · *Les IA qui créent* : « Fais sortir une image du bruit, compose une mélodie, et vois quand une IA crée… ou recopie. Et à qui appartient le résultat ? » · source : `ia-creer.astro` ; grille `ia-creer.md` → à vérifier
- [ ] **F16** · *Les IA qui classent* : « Spam, fraude, tri de CV : entraîne un filtre anti-spam, choisis ton seuil… » · source : `ia-classer.astro` ; grille `ia-classer.md` → à vérifier
- [ ] **F17** · *Les IA qui recommandent* : « Note des vidéos, regarde un modèle découvrir des goûts cachés, change ce qu'il optimise, et observe les boucles de popularité » · source : `ia-recommander.astro` ; grille `ia-recommander.md` → à vérifier
- [ ] **F18** · *Les IA qui prédisent* : « Prévois une semaine de consommation d'électricité, découvre qu'une corrélation prédit sans expliquer, et regarde une patrouille s'enfermer dans un quartier » · source : `ia-predire.astro` ; grille `ia-predire.md` → à vérifier
- [ ] **F19** · *Les IA qui décident pour nous* : « Règle une grille de crédit, cherche une équité impossible entre deux groupes, et regarde une boucle de contrôles se refermer » · source : `ia-decident.astro` ; grille `ia-decident.md` → à vérifier
- [ ] **F20** · *Les IA qui cherchent et optimisent* : « GPS, tournées, sacs à dos : Dijkstra, A*, le voyageur de commerce, des fourmis et l'évolution » · source : `ia-chercher.astro` (étapes chemin, astar, tournee, fourmis, evolution) ; grille `ia-chercher.md` → à vérifier
- [ ] **F21** · *Les IA qui jouent* : « Affronte une IA qui voit toute la partie d'avance, regarde des boîtes d'allumettes apprendre le morpion, puis choisis un coup en jouant des parties au hasard » · source : `ia-jouent.astro` ; grille `ia-jouent.md` → à vérifier
- [ ] **F22** · *Les IA qui agissent* : « … revis seconde par seconde l'accident de Tempe, puis pèse la sécurité des robotaxis et le débat sur les armes autonomes » · source : `ia-agir.astro` ; grille `ia-agir.md` → à vérifier
- [ ] **F23** · *Les IA qui surveillent* : « Règle un détecteur de fraude, regarde les vrais résultats des caméras « intelligentes » des JO de Paris, et découvre ce que la loi interdit » · source : `ia-surveiller.astro` ; grille `ia-surveiller.md` → à vérifier
- [ ] **F24** · *Les IA qu'on trompe exprès* : « Fais voir une croix là où il y a un rond, cache un ordre dans une page web, puis glisse quelques dessins piégés dans un apprentissage » · source : `ia-trompe.astro` ; grille `ia-trompe.md` → à vérifier
- [ ] **F25** · « Chaque module se lit seul » (chapeau de la section) · source : les 13 modules (aucun ne suppose la lecture d'un autre ? la carte 2 dit pourtant d'*Apprendre* « Utile pour tous les modules suivants ») → à vérifier

### « Pour aller plus loin » et sources

- [ ] **F26** · « Le glossaire : les mots de l'IA, expliqués simplement » · source : `src/data/glossaire.ts` (une trentaine d'entrées IA) → à vérifier
- [ ] **F27** · « L'histoire de l'IA, du perceptron aux grands modèles de langage (bientôt) » · source : `src/pages/modules/histoire-ia.astro` (le module existe déjà) → à vérifier (voir V2)
- [ ] **F28** · « Vrai ou faux ? Les idées reçues sur l'IA, vérifiées (bientôt) » · source : `src/pages/vrai-ou-faux/` (la rubrique existe déjà) → à vérifier (voir V2)
- [ ] **F29** · bloc Sources : proposition de Dartmouth (transcription sur le site de J. McCarthy, archive du 29/11/2026) et AI Act art. 3 (lien Cellar `publications.europa.eu`) · source : `ia-intro.md` [1] et [2] (le dossier conseille d'afficher le lien EUR-Lex au public) → à vérifier

## 2. Points de vigilance

- [ ] **V1** · Section « Bientôt » vide : les 13 entrées de `BUTS` ont toutes un `lien`, donc `aVenir` est vide, mais le titre `<h3>Bientôt</h3>` et une liste `<ul>` vide s'affichent quand même (la page *Recommander* teste `aVenir.length > 0`). → À trancher : masquer le titre quand la liste est vide, ou retirer la section. → Corrigé le 18/12/2026 : la section n’apparaît que si un module reste à venir (comme sur *Recommander*).
- [ ] **V2** · « Pour aller plus loin » annonce comme « bientôt » deux contenus déjà publiés : le module *Histoire de l'IA* (`/modules/histoire-ia/`) et la rubrique *Vrai ou faux ?* (`/vrai-ou-faux/`, dont seules quelques fiches portent sur l'IA : `ia-comprend`, `score-social-chine`, `correlation-cause`). → À trancher : ajouter les liens et reformuler (« quelques idées reçues sur l'IA »). → Corrigé le 18/12/2026 : les deux entrées renvoient vers `/modules/histoire-ia/` et `/vrai-ou-faux/`, sans « bientôt ».
- [ ] **V3** · Modules liés à l'IA absents de la page : *L'IA, fruit d'une intelligence collective* (`ia-collective`), *Une machine peut-elle penser ?*, *Les objectifs mal posés*, *Histoire de l'IA*. Ils sont joignables par d'autres pages d'entrée, mais pas d'ici. → À trancher : ajouter une rubrique « Voir aussi » (comme sur *Recommander*) ou laisser tel quel. → Décidé le 20/12/2026 : rubrique « Voir aussi » ajoutée (IA collective, Une machine peut-elle penser ?, Objectifs mal posés) ; *Histoire de l'IA* était déjà dans « Pour aller plus loin ».
- [ ] **V4** · Date affichée (16 octobre 2026) antérieure à la publication de la plupart des modules listés (les cartes sont générées) : à remettre à la date de cette relecture une fois les cases cochées.
- [ ] **V5** · Cohérence avec le module *L'IA, c'est quoi ?* et *Histoire de l'IA* : même date (1955), même formulation de la proposition de Dartmouth, même traduction de la définition de l'AI Act (vérifier qu'aucune des trois pages ne dit « inventé par McCarthy » sans nuance).
- [ ] **V6** · « quatre chercheurs américains » : nationalité non donnée par le dossier (affiliations seulement) ; formulation à garder seulement si elle est vérifiée.
- [ ] **V7** · « Utile pour tous les modules suivants » (carte 2) contredit en partie « Chaque module se lit seul » (section suivante) : vérifier que les deux phrases ne se gênent pas.

## 3. Simplifications à valider

- [ ] **S1** · La définition de l'AI Act est résumée : elle omet « différents niveaux d'autonomie », la « capacité d'adaptation après son déploiement » et « qui peuvent influencer les environnements physiques ou virtuels ». Acceptable pour une page d'entrée ?
- [ ] **S2** · Trois familles (règles, recherche, exemples) au lieu des sept mécanismes de la carte (`MECANISMES` : règles, recherche, probabilités, apprentissage statistique, réseaux de neurones, renforcement, nature).

## 4. Animations / interactions

- [ ] **A1** · Aucune animation. Les cartes sont du HTML statique généré à la compilation : la page se lit entièrement sans JavaScript. Vérifier à 375 px (grille de cartes) et le contraste du badge « Disponible » et des numéros 1 et 2 dans les deux thèmes.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Page validée (pas d'entrée dans `src/data/relecture.ts` : les pages d'entrée n'ont pas de bandeau « en construction »).
