# Relecture : Penser la technique (page d'entrée `/penser-la-technique/`)

- Page : `src/pages/penser-la-technique/index.astro`
- Composants / animations : aucune animation ; cartes générées depuis la constante `MODULES` de la page (champs `titre`, `idee`, `lien`, `resume`) et trois cartes fixes « Déjà sur le site » ; `<MiseAJour>`, `<Sources>`
- Dossier de sources : `docs/sources/penser-la-technique.md` (thème 1, Wiener 1960) ; pour les résumés des cartes, grilles `objectifs-mal-poses.md`, `machine-pense.md`, `choix-moraux.md`, `technique-neutre.md`, `surveillance-vie-privee.md`, `regards-ailleurs.md`, `ia-decident.md`, `ia-recommander.md`, `construire-ensemble.md`
- Date de vérification affichée : 30 octobre 2026 (`<MiseAJour date="2026-10-30" />` et `<Sources verifie="2026-10-30">`) ; évolutif : non
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

La page d'entrée n'est pas un module : elle n'a pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. La grille suit le même format pour garder une trace de la relecture humaine.

## 1. Faits à vérifier

### Description et introduction

- [ ] **F1** · description : « Expériences de pensée et grandes questions sur l'IA, la technique et internet : objectifs mal posés, machines qui pensent, choix moraux, neutralité de la technique. À manipuler, objections comprises » · source : les six modules de la section → à vérifier
- [ ] **F2** · « Une expérience de pensée est un petit monde imaginaire où l'on pousse une idée jusqu'au bout, pour voir où elle casse. Les philosophes en utilisent depuis longtemps ; les ingénieur·es aussi » · source : définition d'usage (aucune source au dossier) → à vérifier
- [ ] **F3** · « chaque module propose un petit monde à manipuler, puis les objections et les réponses » · source : les six modules (vérifier que chacun a bien une animation et un passage « objections ») → à vérifier (voir V3)
- [ ] **F4** · « En 1960, le mathématicien Norbert Wiener s'inquiétait déjà des machines qui apprennent » · source : Wiener, « Some Moral and Technical Consequences of Automation », *Science* 131, 1960 (« As machines learn they may develop unforeseen strategies… ») ; `penser-la-technique.md`, thème 1 → à vérifier
- [ ] **F5** · « il rappelait les contes de l'apprenti sorcier et du génie des *Mille et Une Nuits*, où un souhait mal formulé est exaucé à la lettre » · source : Wiener 1960 (« the fable of the sorcerer's apprentice », « the genie and the fisherman in the Arabian Nights », « literal-minded ») ; `objectifs-mal-poses.astro`, étape 0 → à vérifier
- [ ] **F6** · « Sur beaucoup d'entre elles, les spécialistes ne sont pas d'accord : on présente leurs positions » · source : les modules (débats sur les risques de l'IA, Moral Machine, perroquets stochastiques…) → à vérifier

### Cartes des modules (`MODULES`)

- [ ] **F7** · *Les objectifs mal posés* : « Lâche un maximiseur de trombones dans un petit monde, récompense un indicateur jusqu'à ce qu'il ne mesure plus rien, et regarde un bateau apprendre à tourner en rond » · source : `objectifs-mal-poses.astro` ; grille `objectifs-mal-poses.md` → à vérifier
- [ ] **F8** · *Une machine peut-elle penser ?* : « Parle à un petit ELIZA, enferme-toi dans la chambre chinoise de Searle, puis distingue les phrases qu'un modèle a lues de celles qu'il fabrique » · source : `machine-pense.astro` ; grille `machine-pense.md` → à vérifier
- [ ] **F9** · *Les choix moraux* : « Réponds au dilemme du tramway et compare-toi à 42 pays, confronte tes choix de voiture autonome à une commission d'éthique, puis choisis une règle derrière le voile d'ignorance » · source : `choix-moraux.astro` ; `penser-la-technique.md` (Awad et al., *PNAS* 2020 : 70 000 participant·es, 42 pays) → à vérifier
- [ ] **F10** · *La technique est-elle neutre ?* : « Règle la hauteur d'un pont et regarde qui ne passe plus, choisis les régulateurs d'internet, rends une technique plus efficace et regarde la consommation augmenter, puis cherche le bon moment pour la changer » · source : `technique-neutre.astro` (étapes artefacts, code, jevons, collingridge) ; grille `technique-neutre.md` → à vérifier
- [ ] **F11** · *Surveillance et vie privée* : « Rends une tour de surveillance opaque, découvre que trois informations banales te désignent, puis lis un journal d'appels sans un mot de conversation » · source : `surveillance-vie-privee.astro` (étapes panoptique, unique, metadonnees) ; grille `surveillance-vie-privee.md` → à vérifier
- [ ] **F12** · *Des regards venus d'ailleurs* : « Partage les voix d'une langue menacée selon les principes FAIR et CARE, et découvre l'ubuntu, les cosmotechniques et les critiques de Ruha Benjamin et Kate Crawford » · source : `regards-ailleurs.astro` ; grille `regards-ailleurs.md` → à vérifier
- [ ] **F13** · champ `idee` (non affiché tant que les modules sont disponibles) : « Kranzberg, Winner, « Code is law », Jevons, Collingridge, McLuhan » ; « le panoptique, « je n'ai rien à cacher » » ; « éthique ubuntu, cosmotechnique, protocoles autochtones pour l'IA » · source : modules correspondants → à vérifier (seulement si la section « Bientôt » est gardée, voir V1)

### « Déjà sur le site » et sources

- [ ] **F14** · carte *Les IA qui décident pour nous* : « Pourquoi on ne peut pas être juste selon toutes les définitions à la fois » · source : `ia-decident.astro`, étape « Juste, mais selon quelle définition ? » (ancre `equite` ; le lien de la carte pointe vers le haut du module, sans ancre) → à vérifier
- [ ] **F15** · carte *Les IA qui recommandent* (`#objectif`) : « Ce qui arrive quand on optimise le temps passé plutôt que la satisfaction » · source : `ia-recommander.astro`, étape « Ce qu'on optimise » (ancre présente) → à vérifier
- [ ] **F16** · carte *Construire ensemble* (`#communs`) : « La tragédie des communs, et les règles d'Elinor Ostrom pour l'éviter » · source : `construire-ensemble.astro`, étape « Des règles pour durer » (ancre présente) → à vérifier
- [ ] **F17** · bloc Sources : une seule source, Wiener 1960, en copie PDF sur gwern.net (site tiers, sans archive) · source : `penser-la-technique.md` [1] → à vérifier

## 2. Points de vigilance

- [ ] **V1** · Section « Bientôt » vide : les six modules ont un `lien`, donc `aVenir` est vide, mais le titre `<h2>Bientôt</h2>` et une liste `<ul>` vide s'affichent toujours. → À trancher : masquer la section quand `aVenir` est vide (comme sur *Recommander*). → Corrigé le 18/12/2026 : la section n’apparaît que si un module reste à venir.
- [ ] **V2** · Source de Wiener : copie PDF hébergée par un tiers (gwern.net), sans archive ; le dossier note la conférence AAAS de 1959 « en résumé de recherche ». Ajouter le lien de l'article sur le site de *Science* (DOI à retrouver et vérifier) comme lien principal ? (même source dans `objectifs-mal-poses.astro`).
- [ ] **V3** · « chaque module propose… puis les objections et les réponses » : vérifier que *Surveillance et vie privée* et *Des regards venus d'ailleurs*, plus descriptifs, ont bien des objections et réponses ; sinon nuancer (« la plupart des modules »).
- [ ] **V4** · « Les philosophes en utilisent depuis longtemps ; les ingénieur·es aussi, sans toujours le dire » : affirmation générale, sans source ; acceptable comme phrase d'accroche ?
- [ ] **V5** · Description : liste quatre thèmes (objectifs, machines qui pensent, choix moraux, neutralité) mais pas la surveillance ni les regards non occidentaux, alors que la section en compte six. Mettre à jour ?
- [ ] **V6** · Date affichée (30 octobre 2026) antérieure à la publication de la plupart des modules listés : à remettre à la date de cette relecture une fois les cases cochées.

## 3. Simplifications à valider

- [ ] **S1** · « un souhait mal formulé est exaucé à la lettre » résume « literal-minded » (Wiener) ; la troisième histoire citée par Wiener (« La Patte de singe ») n'est pas reprise ici (elle l'est dans le module).
- [ ] **S2** · Définition de l'expérience de pensée en une phrase (« pour voir où elle casse »).

## 4. Animations / interactions

- [ ] **A1** · Aucune animation. Cartes en HTML statique : la page se lit entièrement sans JavaScript. Vérifier à 375 px et les liens à ancre (`#objectif`, `#communs`) en mode « une étape par écran ».

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Page validée (pas d'entrée dans `src/data/relecture.ts` : les pages d'entrée n'ont pas de bandeau « en construction »).
