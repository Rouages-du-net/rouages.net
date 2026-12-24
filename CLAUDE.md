# Les rouages du net — consignes pour Claude

Site de vulgarisation (internet, informatique, IA), animé et didactique,
**sans masquer la vraie technologie**. Voir `docs/VISION.md`.

## Langue

Tout le contenu du site, la documentation, les messages de commit et les PR
sont **en français**. Écriture inclusive au point médian quand c'est naturel
(« lanceur·ses d'alerte »).

## Flux de travail

- **Ouvrir une PR automatiquement à la fin de chaque travail**, vers `main`,
  sans attendre qu'on la demande.
- Si la PR précédente de la branche a été fusionnée, repartir de `main` à jour
  avant de commencer.
- Avant de pousser : `npm test`, `npm run build` et `npm run test:navigateur`
  doivent passer (la CI les relance sur chaque PR et avant chaque déploiement) ;
  pour tout changement visible,
  vérifier la page dans Chromium (Playwright, `executablePath:
  '/opt/pw-browsers/chromium'`, `args: ['--headless=new']`), y compris à 375 px
  de large (pas de défilement horizontal) et sans erreur console.
- Ne jamais lancer `pkill -f` avec un motif qui figure dans sa propre ligne de
  commande (cela tue le shell) ; arrêter le serveur de prévisualisation avec
  `npx astro preview stop` ou par son PID.

## Hébergement

Hébergement mutualisé **cPanel** (Apache) : le site doit rester **100 %
statique** (Astro, `output: 'static'`). Pas de serveur Node, pas de base de
données. Déploiement par FTP via `.github/workflows/deploy.yml` à chaque push
sur `main`. Voir `docs/STACK.md`.

## Contenu : sources

Respecter `docs/SOURCES.md` :

- tout fait publié est sourcé ; sources primaires d'abord ;
- deux sources indépendantes pour un fait contesté ou surprenant ;
- Wikipédia seulement en renvoi « pour aller plus loin », label vérifié ;
- chaque page affiche ses sources (`<Sources>`) et sa date de vérification ;
- sous le titre, `<MiseAJour date=… />` (même date) ; pour les sujets qui
  bougent vite (procès, lois, chiffres), ajouter `evolutif` et écrire « état
  au [date] » dans les encarts concernés ;
- les dossiers de recherche vont dans `docs/sources/`.

Ligne éditoriale : histoire mondiale (pas seulement l'Occident), mettre en
avant les femmes et minorités, démonter les mythes (« premier·e X »,
attributions uniques), présenter toutes les parties sur les sujets
controversés. Ne jamais publier de donnée personnelle sensible (lieu de
résidence, prénom de naissance d'une personne trans…) ni d'adresse de site
illégal.

## Recherches déléguées à des agents

Consignes à donner à tout agent de recherche web :

- **aucune donnée personnelle de l'utilisateur** (adresse e-mail comprise)
  dans les requêtes ; User-Agent générique :
  `RouagesDuNet-research/0.1 (https://rouages.net)` ;
- **aucun fichier écrit dans le dépôt** : fichiers de travail dans le
  scratchpad uniquement ;
- ne citer que des URL réellement ouvertes ; signaler ce qui n'a été lu
  qu'en résumé ou métadonnées ;
- espacer les requêtes à l'API Wikipédia (limitation forte, erreurs 429).

## Code

- Composants dans `src/components/` : `Niveaux` et `SelecteurNiveau` (lecture
  🟢/🟡/🔴), `Terme` (glossaire, données dans `src/data/glossaire.ts`), `Etape`
  (encarts repliés), `Frise`, `ModeLecture` (un écran par étape, voir
  `src/lib/ecrans.ts` ; la section finale d'un module porte `id="bilan"
  data-ecran`), `Sources`.
- Repères de lecture, communs à tous les niveaux (chaque niveau n'affiche que
  son propre texte) : `<EnBref>` après le chapo (idée d'ensemble + une ligne
  par étape : la question à laquelle elle répond), slot `observer` d'`Etape`
  au-dessus de chaque animation (quoi faire, quoi remarquer), slot `retenir`
  à la fin de chaque étape (la conclusion, pas une accroche). Exigés par
  `tests/unit/reperes.test.ts`.
- Exercice de sortie : `<TesteToi slug=… />` dans la section `#bilan`, juste
  avant `<Sources>` ; trois questions de `src/data/profs.ts` avec leur réponse
  `r` (tirée du module seulement, 70 mots au plus), repliées, sans score.
  Exigé par `tests/unit/teste-toi.test.ts`.
- Relecture humaine : le bandeau « module en construction » vient de
  `<EnConstruction />` et disparaît quand le module figure dans
  `src/data/relecture.ts`, ce qui exige une grille `docs/relecture/<slug>.md`
  entièrement cochée (voir `docs/relecture/README.md`). Tout nouveau module
  commence « en construction » ; seul un humain le valide.
- Illustrations : documents libres de Wikimedia Commons (domaine public, CC0,
  CC BY, CC BY-SA ; jamais NC ni ND), copiés dans `src/assets/illustrations/`
  avec `scripts/illustrations/importer.mjs` et affichés par `<Illustration
  id=…>` (cadre « photo agrafée », attribution complète). Voir
  `docs/ILLUSTRATIONS.md`.
- Aérer : texte limité à `--mesure`, voir « Mise en page » dans `docs/CHARTE.md`.
- Couleurs et typographie : uniquement via les variables de
  `src/styles/global.css` (voir `docs/CHARTE.md`) ; mode sombre obligatoire.
- Accessibilité : contenu lisible sans JavaScript, équivalent texte de chaque
  animation, `prefers-reduced-motion` respecté, navigation au clavier, contraste
  AA ; `tests/navigateur/accessibilite.spec.ts` audite chaque page avec axe-core
  (WCAG 2.2 AA, encarts ouverts, thèmes clair et sombre) : aucun défaut toléré.
  Un nom accessible commence par le texte visible ; un élément inactif d'animation
  reste lisible (pas d'opacité qui casse le contraste) ; cibles d'au moins 24 px.
- Aucun pisteur, aucune ressource tierce (polices et scripts servis par le
  site lui-même). Exception : la **mesure d'audience Umami**, auto-hébergée,
  sans cookie, respectant Do Not Track, chargée seulement en production si les
  variables `PUBLIC_UMAMI_SRC` et `PUBLIC_UMAMI_WEBSITE_ID` sont définies
  (`src/lib/audience.ts`) ; tout texte qui décrit les requêtes du site dépend de
  `AUDIENCE_ACTIVE`. Le jeu **Quêtes de Sysadmin**, projet frère et
  indépendant (dépôt `Rouages-du-net/quetes-de-sysadmin`), n'est plus intégré :
  `/jeux/quetes-de-sysadmin/` le présente et renvoie vers
  `https://sysadmin.rouages.net/fr/`. Son code n'est jamais copié ici : les
  changements du jeu se font dans son dépôt.
- Animations : réutiliser `src/lib/pasapas.ts` (pas à pas, légende annoncée,
  repli `.anim-repli` sans JavaScript) et `src/lib/anim.ts` ; styles communs
  `.anim-*` dans `global.css`. Jamais de boucle infinie.
- **Version anglaise** sous `/en/` (`langueDe(Astro.url)`, textes dans
  `src/i18n/`) : une page traduite est déclarée dans `src/i18n/traductions.ts`,
  ses termes dans `src/data/en/glossaire.ts` ; tout changement d'un module
  traduit se reporte dans sa traduction. Méthode : `docs/TRADUCTION.md`.
- `compressHTML` est désactivé dans `astro.config.mjs` : il collait les mots
  aux balises placées en début de ligne. Ne pas le réactiver.

## Commandes

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # génère dist/ et l'index de recherche (Pagefind)
npm run preview   # sert dist/
npm test                  # tests unitaires (Vitest, tests/unit/)
npm run test:navigateur   # toutes les pages dans Chromium (Playwright, tests/navigateur/)
npm run liens             # vérifie les liens externes de dist/ (aussi chaque mois en CI)
npm run og                # images d'aperçu de partage par page (après npm run build ; à relancer si un titre change)
npm run relecture:etat    # ordre et temps de relecture (après npm run build ; à relancer quand un module est ajouté)
```
