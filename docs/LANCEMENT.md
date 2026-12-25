# Avant l'annonce publique : liste de contrôle

Audit technique du 24 décembre 2026, sur le site compilé (`npm run build`,
dossier `dist/`) et sur le site en ligne (lecture seule : `curl`, Lighthouse).
Une case cochée = vérifiée pendant cet audit, preuve à l'appui. Les cases
« à décider » et « relecture humaine » reviennent à l'éditeur.

Le kit d'annonce (textes LinuxFr, profs, Mastodon) est dans
[`lancement/`](lancement/README.md).

Abréviations : **(dist)** = vérifié sur le site compilé de la branche ;
**(en ligne)** = vérifié sur https://rouages.net, version déployée avant cet
audit (dernière mise en ligne : 22 décembre 2026).

## 1. Contenu : relecture humaine (éditeur)

- [ ] Valider au moins les modules mis en avant dans l'annonce (De l'Entrée à
  la page, Adresses IP, Linux) : grilles `docs/relecture/<slug>.md`
  entièrement cochées, puis ajout dans `src/data/relecture.ts`. État au
  24 décembre 2026 : `MODULES_RELUS` est vide, les 45 modules affichent
  « module en construction ».
- [ ] Trancher les points « à trancher » restants des grilles
  (`docs/relecture/DECISIONS.md`).
- [ ] Relever le certificat vu d'un navigateur (émetteur, dates) pour
  l'exemple du module phare (impossible depuis le conteneur, dont le proxy
  présente son propre certificat) ; voir `docs/ROADMAP.md`.

## 2. Indexation

- [x] `robots.txt` autorise tout et annonce le plan du site (dist, en ligne).
  `curl -s https://rouages.net/robots.txt` → `Allow: /` et
  `Sitemap: https://rouages.net/sitemap-index.xml`.
- [x] Plan du site : toutes les pages indexables, et seulement elles (dist).
  327 adresses pour 330 pages HTML : en sont exclues la page 404 et les deux
  pages de recherche (`/recherche/`, et désormais aussi `/en/search/`).
  Aucune page `noindex` en dehors de la 404. Contrôle permanent :
  `tests/navigateur/indexation.spec.ts`.
- [x] Pages traduites : liens `hreflang` fr, en et `x-default` dans le
  `<head>` (déjà en place) **et dans le plan du site** (ajouté :
  `serialize` de `@astrojs/sitemap` dans `astro.config.mjs`, d'après
  `src/i18n/traductions.ts`). `grep -c hreflang dist/sitemap-0.xml` → les
  trois pages traduites et leurs versions anglaises.
- [x] Chaque page a une adresse canonique égale à sa propre adresse, la page
  404 n'en a pas (dist, 330 pages ; test `indexation.spec.ts`).
- [x] Page 404 marquée `noindex` (ajouté ; elle est aussi accessible en
  `/404.html` avec un code 200).
- [x] Aucun titre ni aucune description en double entre pages indexables
  (dist ; seule la 404 reprend la description de l'accueil). Test
  `indexation.spec.ts`.
- [x] Attribut `lang` : `fr` partout, `en` sous `/en/` (dist).
- [x] `www.rouages.net` affiche la même page avec une canonique vers
  `https://rouages.net/` (en ligne) : pas de contenu en double pour les
  moteurs, mais voir 3.
- [ ] Après l'annonce : déclarer le site et le plan du site dans Google Search
  Console et Bing Webmaster Tools (compte de l'éditeur).

## 3. Erreurs et redirections (en ligne)

- [x] Page 404 réellement servie par Apache :
  `curl -sI https://rouages.net/n-existe-pas/` → `HTTP/2 404`, page du site
  (`ErrorDocument 404 /404.html` dans `public/.htaccess`).
- [x] Barre finale : `curl -sI https://rouages.net/modules/entree-a-la-page`
  → `301` vers `…/entree-a-la-page/` ; `/en` → `301` vers `/en/`.
- [x] HTTP vers HTTPS : `curl -sI http://rouages.net/` → `301` vers
  `https://rouages.net/`.
- [x] Ancienne adresse du jeu : `/jeux/terminus/` → `301` vers
  `/jeux/quetes-de-sysadmin/`.
- [x] État du déploiement FTP protégé :
  `/.ftp-deploy-sync-state.json` → `403`.
- [x] **Décidé le 25/12/2026, ajouté à `public/.htaccess`** (avant la règle HTTPS) : `www` est redirigé vers l'adresse sans `www`. Constat de départ : `www` n'était pas redirigé vers l'adresse sans `www`
  (`curl -sI https://www.rouages.net/` → `200`, `http://www.rouages.net/` →
  `301` vers `https://www.rouages.net/`). La canonique évite le contenu en
  double, mais une seule adresse est plus propre (liens partagés, statistiques).
  Lignes ajoutées dans le bloc `mod_rewrite`, avant la règle HTTPS (à tester
  après déploiement avec
  `curl -sI https://www.rouages.net/glossaire/`, qui doit répondre `301` vers
  `https://rouages.net/glossaire/`) :

  ```apache
  RewriteCond %{HTTP_HOST} ^www\.rouages\.net$ [NC]
  RewriteRule ^ https://rouages.net%{REQUEST_URI} [L,R=301]
  ```

  Le certificat de `www` n'a pas pu être vérifié depuis le conteneur (proxy).
  La redirection ne change rien à ce point : en HTTPS, le navigateur vérifie le
  certificat de `www` avant de recevoir la redirection. À contrôler dans un
  navigateur (`https://www.rouages.net/` doit s'ouvrir sans alerte, puis
  arriver sur `https://rouages.net/`).

## 4. En-têtes HTTP et cache (en ligne, `curl -sI -H 'Accept-Encoding: gzip, br'`)

- [x] `Strict-Transport-Security: max-age=86400` (un jour, décision D88).
- [x] **Décidé le 25/12/2026** : HSTS allongé à un an (`max-age=31536000`,
  `public/.htaccess`), « état au » du module mis à jour (français et anglais) ;
  à revérifier après déploiement (`curl -sI https://rouages.net/ | grep -i strict`) ; garder l'absence d'`includeSubDomains`
  (`sysadmin.rouages.net`). Si la valeur change, mettre à jour la parenthèse
  « état au » du module De l'Entrée à la page (étape « Avant Entrée »).
- [x] `X-Content-Type-Options: nosniff` et
  `Referrer-Policy: strict-origin-when-cross-origin` sur toutes les réponses.
- [x] Compression : HTML, CSS, JavaScript et index de recherche servis en
  Brotli (`content-encoding: br`).
- [x] Cache : `/_astro/*` → `public, max-age=31536000, immutable` (CSS, JS,
  polices) ; HTML et point d'entrée de Pagefind → `no-cache`.
- [x] `Content-Type` des pages annoncé en UTF-8 : **corrigé dans cette
  branche** (`AddDefaultCharset utf-8` ; en ligne, l'en-tête était
  `text/html` sans jeu de caractères, et `robots.txt`, qui contient un « à »,
  `text/plain` sans jeu de caractères). À revérifier après déploiement :
  `curl -sI https://rouages.net/ | grep -i content-type` →
  `text/html; charset=utf-8`.
- [x] Politique de sécurité du contenu (CSP) préparée : **ajoutée en
  observation** (`Content-Security-Policy-Report-Only` dans
  `public/.htaccess`, rien n'est bloqué). Elle est appliquée en mode bloquant
  à chaque page par `tests/navigateur/csp.spec.ts` (158 pages, recherche
  comprise) : aucune ressource refusée.
- [x] **Vérifié après déploiement (25/12/2026)** : sept pages en production
  (accueil, De l'Entrée à la page, compression, Casse le code, recherche,
  parcours, `/en/`) ouvertes dans Chromium : aucun message « Content Security
  Policy » ; le script Umami et son envoi partent bien vers `ct.mayetco.fr`.
  En-tête passé de `Content-Security-Policy-Report-Only` à
  `Content-Security-Policy` (bloquant). À revérifier après ce déploiement :
  `curl -sI https://rouages.net/ | grep -i content-security`, puis une visite
  qui apparaît dans Umami.
- [x] Vérifié en ligne le 25/12/2026 après le déploiement de la PR #109 :
  `www` → 301 vers `https://rouages.net/…` (HTTP et HTTPS),
  `strict-transport-security: max-age=31536000`,
  `content-type: text/html; charset=utf-8`.
- [ ] **À décider, plus tard** : une CSP sans `'unsafe-inline'` demanderait
  une empreinte (hash) par script inséré dans les pages, différente d'une page
  à l'autre ; Astro sait les produire (option CSP de la configuration), à
  étudier séparément.
- [ ] Facultatif : les images hors `/_astro/` (`/og/`, favicons) n'ont pas
  d'en-tête de cache (le navigateur se fie à `Last-Modified`) ; un
  `max-age` d'un jour suffirait.

## 5. Performance

Lighthouse 12 (`npx lighthouse … --chrome-path=/opt/pw-browsers/chromium`,
profil mobile simulé), servi en local **sans compression** (pire cas) :

| Page | Perf. | Access. | Bonnes pratiques | SEO | LCP | CLS | Poids | Requêtes |
|---|---|---|---|---|---|---|---|---|
| `/` | 99 | 100 | 100 | 100 | 1,8 s | 0 | 155 Ko | 8 |
| `/modules/entree-a-la-page/` | 87 | 100 | 100 | 100 | 3,3 s | 0,001 | 403 Ko | 19 |
| `/jeux/` | 99 | 100 | 100 | 100 | 2,1 s | 0 | 235 Ko | 7 |
| `/en/modules/entree-a-la-page/` | 89 | 100 | 100 | 100 | 3,2 s | 0,002 | 397 Ko | 19 |

En ligne (avec Brotli, version d'avant cet audit, mesure à travers le proxy
du conteneur) : accueil 97 (LCP 1,0 s, 127 Ko transférés), module phare 94
(LCP 1,8 s, 191 Ko).

- [x] Décalage de mise en page corrigé : avant, `/jeux/` avait un CLS de
  0,315 (« mauvais » au-delà de 0,25), l'accueil 0,092 : le menu de l'en-tête
  (police Silkscreen) changeait de hauteur à l'arrivée des polices. Les trois
  polices de l'en-tête et du texte (sous-ensemble latin) sont maintenant
  préchargées (`<link rel="preload">` dans `Base.astro`).
- [x] Accessibilité 96 → 100 sur les modules : à moins de 40rem de large, le
  lien « ✓ » (bilan) de la frise d'étapes n'avait pas de nom accessible
  (intitulé masqué par `display: none`) ; l'intitulé est désormais masqué
  visuellement seulement (`Frise.astro`).
- [x] Plafonds de poids par page tenus (`tests/navigateur/poids.spec.ts`).

## 6. Partage

- [x] `og:title`, `og:description`, `og:url`, `og:image` (1200 × 630),
  `twitter:card` = `summary_large_image` sur chaque page (dist ; test
  `indexation.spec.ts`, qui vérifie aussi que l'image existe).
- [x] Images d'aperçu propres ajoutées (`npm run og`) pour les jeux
  `/jeux/routeur/`, `/jeux/casse-le-code/`, `/jeux/neurone/`,
  `/jeux/quetes-de-sysadmin/`, les revues de veille des semaines 51 et 52, et
  les pages anglaises `/en/modules/entree-a-la-page/` et `/en/glossary/`
  (`scripts/og/pages.mjs` traite désormais `/en/`, texte alternatif en
  anglais). Les accueils gardent `og.png`. Test : `tests/unit/og.test.ts`.
- [ ] Coller un lien dans Mastodon ou une messagerie pour voir l'aperçu réel
  (après déploiement).

## 7. Flux et divers

- [x] Flux Atom `/veille/revues.xml` bien formé (`xmllint --noout`), avec
  `id`, `updated`, `author`, lien `self`, et annoncé dans le `<head>` des
  pages françaises ; servi en `application/xml`.
- [x] Revues de veille publiées : `/veille/revues/2026-s51/` et `2026-s52/`
  répondent `200` en ligne.
- [x] Favicon SVG et PNG 32 × 32, `apple-touch-icon` 180 × 180.
- [x] Pas de manifeste d'application web : inutile pour un site de lecture.
- [x] Liens internes : aucune cible absente dans `dist/` (hors les deux
  exemples volontaires de page 404 du module phare). Test
  `indexation.spec.ts`.
- [x] Mentions légales : éditeur (société, siège, RCS, SIRET, TVA, contact,
  directeur de la publication), hébergeur (o2switch, adresse, téléphone,
  site), licences, données personnelles, mesure d'audience. Coordonnées non
  revérifiées auprès de sources externes pendant cet audit. La section
  « Données personnelles » ne dit plus « aucun formulaire » : elle signale que
  les mots cherchés depuis l'en-tête figurent dans l'adresse demandée au
  serveur (`/recherche/?q=…`), donc dans ses journaux d'accès.
- [ ] Liens externes : lancer `npm run liens` (la CI le fait le 3 de chaque
  mois) juste avant l'annonce.
