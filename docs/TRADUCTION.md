# Version anglaise : traduire une page

Le site est en français ; une version anglaise commence (décembre 2026) avec un
module pilote, « De l'Entrée à la page », suivi de « Comment marche un
ordinateur » et de « La matérialité du numérique ». Ce document dit comment elle est construite et comment traduire
un autre module.

## Principes

- **Adresses** : le français reste sans préfixe (`/modules/linux/`), l'anglais
  vit sous `/en/` (`/en/modules/linux/`). Les modules gardent leur slug français
  dans les deux langues : la correspondance se lit d'un coup d'œil et les
  ancres d'étape (`#nom`, `#cadenas`…) restent les mêmes. Les pages hors module
  prennent un nom anglais (`/en/glossary/`, `/en/search/`).
- **Fidélité** : une traduction dit la même chose que l'original, ni plus ni
  moins. Mêmes faits, mêmes sources, mêmes dates (« état au 28 novembre 2026 »
  → « as of 28 November 2026 »). Les exemples propres à la France (Arcep,
  Arcom, blocages DNS, CNIL) restent, avec quelques mots de contexte (« the
  French telecoms regulator »). Si l'original change, la traduction change dans
  le même commit.
- **Ton** : anglais clair et chaleureux, britannique pour l'orthographe et les
  dates (*colour*, *organisation*, « 14 December 2026 »). Le tutoiement devient
  « you » ; les guillemets « » deviennent “ ”.
- **Relecture** : une traduction suit l'état de relecture du module français
  (bandeau « module under construction » tant que le module n'est pas dans
  `src/data/relecture.ts`). Avant de valider un module traduit, ajouter à sa
  grille `docs/relecture/<slug>.md` une ligne « traduction anglaise relue par
  une personne anglophone ».

## Où vont les textes

| Quoi | Où |
|---|---|
| Langue d'une page | `langueDe(Astro.url)` (`src/i18n/index.ts`) : `/en/…` → `'en'`, sinon `'fr'`. Dans un script envoyé au navigateur : `langueDocument()` de `src/i18n/navigateur.ts`, qui lit `<html lang>` (voir « Scripts » ci-dessous) |
| Textes d'interface partagés (layout, étapes, niveaux, sources, « Teste-toi »…) | dictionnaire `INTERFACE` de `src/i18n/index.ts`, lu avec `textes(langue)` |
| Textes d'une animation | dans l'animation elle-même : `const t = traduire(langue)` puis `t('texte français', 'English text')`, dans le balisage (langue de la page) comme dans le `<script>` (langue du document). Le français reste lisible à sa place ; un bloc entier (texte de repli) peut aussi s'écrire `t(<p>…</p>, <p>…</p>)` |
| Dates et nombres | `dateLisible(iso, langue)`, `nombreLisible(n, langue)` (`fr-FR` / `en-GB`) |
| Pages traduites | `src/i18n/traductions.ts` : une ligne `{ fr, en }` par page. Le layout en tire les `<link rel="alternate" hreflang="fr|en|x-default">` et le lien visible « English » / « Français » de l'en-tête |
| Page traduite | `src/pages/en/…`, même structure que l'original (mêmes `<Etape>`, mêmes slots, mêmes ancres) |
| Glossaire | `src/data/en/glossaire.ts` (mêmes identifiants que `src/data/glossaire.ts`), page `/en/glossary/` |
| Questions « Test yourself » | `src/data/en/questions.ts` (mêmes étapes que la fiche de `src/data/profs.ts`) |
| Illustrations | `src/data/en/illustrations.ts` : texte de remplacement et légende ; image, auteur et licence restent ceux de `src/data/illustrations.json` |
| Lien vers un autre module | `<LienModule slug ancre titre titreEn />` (`src/components/LienModule.astro`) : mène à `/en/modules/<slug>/` si la paire figure dans `src/i18n/traductions.ts`, sinon à la page française (titre en `lang="fr"`, `hreflang="fr"`, « (in French) »). Une nouvelle traduction met ainsi à jour les renvois des autres pages anglaises (carte de « Network layers », « To go further ») sans les toucher |
| Lien vers une autre page du site | `<LienTraduit href="/modules/…/" fr="Titre" en="Title" />` (`src/components/LienTraduit.astro`, fonction `lienTraduit(chemin, langue)` de `src/i18n/index.ts`) : mène à la version anglaise si la paire existe dans `traductions.ts`, sinon à la page française avec `hreflang="fr"`, titre en `lang="fr"` et « (in French) ». Le lien bascule tout seul quand la page visée est traduite |

Sur une page anglaise, `<Sources>` affiche ses libellés en anglais et signale
les sources **qui ne sont pas en anglais** (« in French » pour une source sans
champ `langue`). Garder le titre d'origine d'une source française et ajouter
sa traduction entre parenthèses : *Lutte contre le piratage… (fighting sports
broadcast piracy)*.

L'encart « Pour les profs » renvoie, sur la page anglaise, à la fiche française
(« Classroom sheet », signalée « in French ») : les programmes cités sont ceux de l'Éducation
nationale.

## Scripts envoyés au navigateur

Un script ne doit **jamais importer `src/i18n/index.ts`** : le bundler en ferait
un fichier partagé, soit une requête de plus sur chaque page française (et
le compteur de requêtes du module pilote changerait). Selon le cas :

- une animation qui utilise `src/lib/pasapas.ts` importe `langueDocument` et
  `traduire` de `src/i18n/navigateur.ts`, rangé dans le même fichier que
  pasapas ;
- un autre script choisit sa langue en une ligne, sans import :
  `const t = <T,>(fr: T, en: T): T => (document.documentElement.lang === 'en' ? en : fr);` ;
- un libellé déjà présent dans `INTERFACE` passe par un attribut `data-*` posé
  par le composant (exemples : `ModeLecture.astro`, `Niveaux.astro`,
  `PotsDePeinture.astro`).

Contrôle : le nombre de fichiers `/_astro/` cités par chaque page française de
`dist/` ne doit pas changer.

## Traduire un module, pas à pas

1. Copier `src/pages/modules/<slug>.astro` vers `src/pages/en/modules/<slug>.astro`
   (chemins d'import : un `../` de plus) et traduire tout le texte : titre et
   description de `<Base>`, bandeau, chapo, `<EnBref>`, chaque niveau, les
   repères `observer` et `retenir`, les encarts, le bilan, les titres de sources
   (descriptions entre parenthèses), `evolutif` de `<MiseAJour>`.
2. Ajouter la ligne `{ fr: '/modules/<slug>/', en: '/en/modules/<slug>/' }` à
   `src/i18n/traductions.ts`.
3. Ajouter au glossaire anglais chaque `<Terme id>` employé (la construction
   échoue sinon, avec le nom du terme manquant).
4. Ajouter les questions de « Test yourself » dans `src/data/en/questions.ts`
   et les illustrations dans `src/data/en/illustrations.ts`.
5. Rendre bilingues les animations du module : chaque texte visible, du
   balisage et du script, y compris le texte de repli sans JavaScript, les
   `aria-label`, `<title>` de SVG et les libellés écrits en CSS (`content:` →
   `attr(data-…)`). **Le rendu français ne doit pas bouger** : comparer le
   texte visible de la page française avant et après (voir ci-dessous).
6. `npm test`, `npm run build`, `npm run test:navigateur`.

## Tests

- `tests/unit/traductions.test.ts` : chaque page de `src/pages/en/` figure dans
  `src/i18n/traductions.ts` et son équivalent français existe ; un module
  traduit a les mêmes ancres, les mêmes slots, toutes les sources et les mêmes
  dates que l'original ; glossaire et illustrations anglais complets.
- `tests/unit/reperes.test.ts` et `teste-toi.test.ts` couvrent aussi
  `src/pages/en/modules/`.
- `tests/navigateur/traductions.spec.ts` : sur le site compilé, `lang="en"`,
  `og:locale`, `hreflang` réciproques et lien visible vers l'autre langue ;
  chaque animation des modules traduits jouée en anglais, sans libellé français
  oublié ;
  replis sans JavaScript en anglais ; recherche anglaise limitée aux pages
  anglaises (et l'inverse).
- Les autres tests navigateur (accessibilité clair et sombre, 1000 et 375 px,
  sans JavaScript, poids, un écran par étape) parcourent toutes les pages de
  `dist/`, pages anglaises comprises.

Non-régression du français : la première traduction (décembre 2026) a été
vérifiée en relevant, avant et après, le texte visible de toutes les pages
françaises (avec et sans JavaScript, animations du module jouées pas à pas) :
seul le lien « English » de l'en-tête des pages traduites a changé. Même
contrôle pour « Comment marche un ordinateur » (module et labos
`/labos/ordinateur-*/`, trois niveaux, sans JavaScript, déroulé complet des
huit animations).

Une bibliothèque partagée par une animation et le navigateur (exemple :
`src/lib/miniproc.ts`, le mini-processeur) reçoit la langue en paramètre
(`'fr'` par défaut) et n'importe que `src/i18n/navigateur.ts`. Les textes
propres à la page anglaise qui viennent de données (échelle des transistors)
sont rangés à côté des données françaises (`TEXTES_ECHELLE_EN` dans
`src/data/ordinateur.ts`) et passés au composant par la page anglaise.

Les données d'une animation lues par son script (`src/data/materialite.ts`)
ont leur version anglaise à côté, dans le même ordre (`TRAJET_EN`,
`PIECES_EN`, `ESTIMATIONS_EN`…) : le balisage choisit avec la langue de la
page, le script avec `langueDocument()`. Les chiffres restent ceux du
français, écrits à l'anglaise (`0.3 Wh`, `1,700 TWh`).

Les frises d'histoire (`src/components/FriseHistoire.astro`) sont bilingues : la
page anglaise passe au composant des données dont seuls les textes changent
(`FRISE_INTERNET_EN`, tirée de `TEXTES_EN` dans `src/data/histoire-internet.ts`,
clé : le champ `tri` de l'événement). Un événement ajouté sans texte anglais fait
échouer la construction et `tests/unit/donnees.test.ts`.

`src/data/gouvernance.ts` suit la même règle (`COUCHES_EN`, `COUPER_EN`…) ; ses
citations sont les phrases exactes des originaux anglais, pas des retraductions.

## Parcours guidés

`/en/paths/` et `/en/paths/<id>/` ne sont pas déclarés un par un : un parcours
de `src/data/parcours.ts` y apparaît tout seul dès que **chacune de ses haltes
est un module traduit** (déclaré dans `src/i18n/traductions.ts`), avec ses
textes anglais (champ `en` du parcours et de chaque halte). Le test
`tests/unit/parcours.test.ts` échoue si un parcours devient traduisible sans
ces textes : les écrire en même temps que la traduction du dernier module.
Les liens « hreflang » `/parcours/<id>/` ↔ `/en/paths/<id>/` sont calculés de
même (`versionsParcours`). Les durées et les titres d'étapes anglais viennent
de `npm run parcours:temps:en` (même mesure que `parcours:temps`, sur les pages
`/en/modules/`, écrit `src/data/en/parcours-temps.json`) : à relancer après
`npm run build` quand un module est traduit. Le bandeau « halte n sur N »
parle anglais sur les modules `/en/`. Tant qu'aucun parcours n'est complet,
`/en/paths/` le dit et renvoie aux parcours français.

## Recherche

Pagefind range les pages par langue d'après `<html lang>` et fabrique un index
par langue ; le script de recherche (`src/scripts/recherche.ts`) charge celui
de la page. `/recherche/` ne trouve donc que des pages françaises et
`/en/search/` que des pages anglaises. Les deux pages partagent le composant
`src/components/Recherche.astro`.

## Ce qui reste en français

Les pages non traduites, la fiche pour les profs, la page 404, les mentions
légales et « À propos » : les pages anglaises y renvoient avec `hreflang="fr"`
et la mention « (in French) ». Le flux Atom de la veille n'est annoncé que sur
les pages françaises. Les images d'aperçu (`npm run og`) ne sont fabriquées que
pour les pages françaises ; une page anglaise utilise l'image générale du site.
