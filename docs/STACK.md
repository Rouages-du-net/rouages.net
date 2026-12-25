# Choix techniques

## Contrainte : hébergement cPanel

Un hébergement cPanel mutualisé sert très bien des **fichiers statiques**
(Apache). Pas besoin de Node.js sur le serveur : on génère le site en local
(ou sur GitHub Actions) puis on envoie le dossier `dist/` dans `public_html/`.

## Stack

| Besoin | Choix | Pourquoi |
|---|---|---|
| Générateur de site | **[Astro](https://astro.build)** (sortie statique) | Pages en Markdown/MDX, zéro JavaScript par défaut, composants interactifs seulement là où il faut |
| Contenu | **MDX** | On écrit du texte et on y insère des composants animés |
| Composants interactifs | **Svelte** (à ajouter en phase 1) | Léger, très adapté aux animations |
| Visualisations | **D3** / SVG | Cartes, frises, graphes d'acteurs |
| Schémas | **Mermaid** | Diagrammes en texte, faciles à maintenir |
| IA dans le navigateur | **Transformers.js** ou modèle maison minuscule | Démonstrations sans serveur |
| Recherche | **[Pagefind](https://pagefind.app)** (index fabriqué après `astro build`, servi dans `/pagefind/`) | Recherche plein texte sans serveur ni service tiers ; ce qui est indexé : le `<main>` des pages (`data-pagefind-body`), sauf les sources, réglages, bulles du glossaire (`data-pagefind-ignore`) ; une page s'exclut avec `<Base indexer={false}>` |
| Langues | i18n d'Astro : français sans préfixe, anglais sous `/en/` ; textes d'interface et aides dans `src/i18n/`, pages traduites déclarées dans `src/i18n/traductions.ts` (liens `hreflang`) | Version anglaise commencée en décembre 2026 avec un module pilote : voir [`TRADUCTION.md`](TRADUCTION.md) |
| Mesure d'audience | **Umami** auto-hébergé, sans cookie, `data-do-not-track`, limité aux domaines `rouages.net` (`src/lib/audience.ts`) ; ajouté seulement à la version de production si `PUBLIC_UMAMI_SRC` et `PUBLIC_UMAMI_WEBSITE_ID` sont définies dans les Variables (ou les Secrets) du dépôt ; le journal du déploiement dit si la mesure est active (les tests tournent sans) | Cohérent avec le propos : des totaux, pas de suivi des personnes |

### Mesure d'audience et CNIL

D'après la CNIL (« Cookies : solutions pour les outils de mesure d'audience »,
mise à jour du 4 juillet 2025, lue le 29 novembre 2026 :
https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience),
un outil de mesure d'audience est **exempté de consentement** (article 82 de la
loi Informatique et Libertés) s'il sert uniquement à mesurer l'audience du site,
pour le compte exclusif de l'éditeur, et ne produit que des statistiques
anonymes, sans recoupement avec d'autres traitements, sans transmission de
données non anonymes à des tiers ni suivi d'un site à l'autre.

Notre configuration : Umami sur notre propre instance (`ct.mayetco.fr`), sans
cookie, limité aux domaines `rouages.net`, Do Not Track respecté, totaux
seulement ; les visiteurs sont informés (À propos, section « Mesure
d'audience », et mentions légales).

Recommandations de la CNIL à suivre **sur l'instance** : conserver les données
**25 mois au plus**, et réexaminer cette durée de temps en temps (réglage ou
purge périodique des anciennes données dans Umami). **Réglé le 10 décembre
2026** : l'éditeur a limité la conservation à 25 mois sur l'instance ; les
pages À propos et Mentions légales l'indiquent. Si ce réglage change, mettre
ces deux pages à jour.

## Arborescence

```
.
├── docs/                 Vision, feuille de route, recherches
├── public/               Fichiers copiés tels quels (dont .htaccess)
├── src/
│   ├── layouts/          Gabarits de page
│   ├── pages/            Pages du site (une page = un fichier)
│   └── styles/           CSS global
├── astro.config.mjs
└── .github/workflows/    Déploiement vers cPanel
```

## Développer en local

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # génère dist/ puis l'index de recherche (dist/pagefind/)
npm test                  # tests unitaires : calculs et données (Vitest)
npm run test:navigateur   # chaque page à 1000 et 375 px, avec et sans JavaScript,
                          # et les animations qui calculent (Playwright)
npm run liens             # vérifie les liens externes (rapport Markdown)
npm run preview   # sert dist/ localement
```

## Déployer sur cPanel

### Option A — À la main

1. `npm run build`
2. Dans cPanel → **Gestionnaire de fichiers**, ouvrir `public_html/`
   (ou le dossier du domaine `rouages.net`)
3. Envoyer le **contenu** de `dist/` (pas le dossier lui-même), y compris
   le fichier caché `.htaccess`

### Option B — Automatique avec GitHub Actions (recommandé)

Le fichier `.github/workflows/deploy.yml` construit le site et l'envoie par
FTP à chaque push sur `main`.

1. Dans cPanel → **Comptes FTP**, créer un compte dédié dont le dossier est
   celui du site (ex. `public_html/`).
2. Dans GitHub → *Settings → Secrets and variables → Actions*, ajouter :
   - `FTP_SERVER` : ex. `ftp.rouages.net`
   - `FTP_USERNAME` : ex. `deploy@rouages.net`
   - `FTP_PASSWORD`
   - *(optionnel)* `FTP_SERVER_DIR` : dossier distant, par défaut `./`
     (relatif au dossier du compte FTP)
3. Pousser sur `main` : le site est en ligne.

Seuls les fichiers modifiés sont envoyés (l'action garde un état sur le
serveur dans `.ftp-deploy-sync-state.json`).

> Si votre hébergeur propose FTPS, il est utilisé automatiquement
> (`protocol: ftps`). Sinon, passer à `ftp` dans le workflow.

### Le `.htaccess`

`public/.htaccess` active HTTPS forcé, la compression, le cache longue durée
des fichiers versionnés d'Astro (`/_astro/`), la page 404, l'UTF-8 dans
l'en-tête `Content-Type`, les en-têtes de sécurité (HSTS, `nosniff`,
`Referrer-Policy`) et une politique de sécurité du contenu appliquée
(`Content-Security-Policy`, bloquante depuis le 25 décembre 2026), que
`tests/navigateur/csp.spec.ts` applique à chaque page. Le serveur de test ne
lit pas ce fichier : vérifier un changement après déploiement avec
`curl -sI`. Liste de contrôle avant l'annonce : [`LANCEMENT.md`](LANCEMENT.md).

## Tests

- **Unitaires** (`tests/unit/`, Vitest) : calculs des bases, des adresses IP,
  des sous-réseaux et des exercices ; cohérence des données (chaque événement de
  frise et chaque fiche a une source, renvois du glossaire).
- **Navigateur** (`tests/navigateur/`, Playwright) : chaque page de `dist/` à
  1000 et 375 px avec JavaScript (aucune erreur console, pas de défilement
  horizontal, scènes affichées) et à 375 px sans JavaScript (replis à la place
  des scènes) ; plus les animations qui calculent (frises, bases, masques,
  sous-réseaux, recherche, index). Le site est servi par `scripts/servir.mjs`
  (`astro preview` passe en arrière-plan sans terminal).
  Les labos (`/labos/<id>/`, environ 180 pages qui reprennent les animations
  des modules) passent tous une fois dans `labos.spec.ts` (375 px : pas
  d'erreur, scène affichée, pas d'identifiant en double, ancre de l'étape
  existante) ; seul un échantillon (`LABOS_ECHANTILLON` dans
  `tests/navigateur/outils.ts`) passe dans toutes les suites (axe-core, sans
  JavaScript, 1000 px), pour ne pas doubler la durée des tests avec des
  composants déjà audités dans leurs modules.
- **CI** : `.github/workflows/tests.yml` sur chaque PR ; `deploy.yml` relance les
  tests avant l'envoi FTP ; `liens.yml` vérifie les liens le 3 de chaque mois
  (rapport dans le résumé de la tâche).

## Performance

Mesure : `node scripts/poids/mesurer.mjs` (après `npm run build`) liste les
pages les plus lourdes : HTML, CSS, JavaScript chargé (morceaux importés
compris) et images (pour chacune, la plus grande variante de son `srcset`,
soit le pire cas). Les polices, communes à tout le site, sont à part.

`tests/navigateur/poids.spec.ts` impose des plafonds, avant la compression
gzip du serveur : 260 Ko de HTML, 80 Ko de CSS, 100 Ko de JavaScript,
350 Ko par image et 900 Ko au total par page. État au 9 décembre 2026 : la
page la plus lourde (`/modules/entree-a-la-page/`) pèse 670 Ko, dont 404 Ko
d'images chargées à la demande (`loading="lazy"`). Si un plafond saute,
alléger (image plus petite, module découpé) avant de le relever.

Côté serveur (`public/.htaccess`) : compression gzip du HTML, du CSS et du
JavaScript ; cache d'un an pour `/_astro/` (fichiers nommés par leur
empreinte), revalidation à chaque visite pour le HTML.

## Impression

`src/styles/impression.css` et `src/scripts/impression.ts` : thème clair,
encarts dépliés juste avant l'impression puis refermés, tous les écrans à la
suite, version texte des animations à la place des scènes, réglages et
navigation masqués, adresse des liens des sources, pied avec l'adresse de la
page et la licence. Le niveau de lecture choisi est conservé. Testé par
`tests/navigateur/impression.spec.ts`.
