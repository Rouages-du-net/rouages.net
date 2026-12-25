# Relecture humaine des modules

Chaque module porte la mention « module en construction » tant qu'une
personne n'a pas tout relu. Une **grille** par module rend cette relecture
plus rapide : on relit en suivant une liste précise au lieu de reprendre le
module de zéro.

## Comment ça marche

1. **La grille** `docs/relecture/<slug>.md` est préparée à l'avance, avec un
   assistant d'IA. Elle croise chaque affirmation du module avec son dossier
   de sources (`docs/sources/`) et signale les écarts. Elle ne remplace pas la
   relecture : elle sert à la guider.
2. **La relecture** : on ouvre le module à côté de la grille et on coche
   chaque case, `- [x]`, une fois l'affirmation vérifiée ou corrigée. Pour un
   point à corriger, on note la correction à la suite (« → corrigé : … ») ou
   on ouvre une PR.
3. **La validation** : quand plus aucune case n'est vide, on ajoute le module
   dans `src/data/relecture.ts` avec la date. Le bandeau « module en
   construction » disparaît au déploiement suivant.

Un test (`tests/unit/relecture.test.ts`) bloque la validation d'un module
tant que sa grille n'existe pas ou qu'il y reste une case vide.

## Par où commencer

L'ordre ci-dessous sert le lancement public : d'abord ce que les visiteur·ses
verront en premier, puis ce que les profs utiliseront en classe, puis le reste.

Les rangs, et l'ordre dans chaque rang, sont calculés par
`src/lib/relecture-etat.ts` : les liens avec les programmes viennent des fiches
de `src/data/profs.ts`, et l'ordre les suit quand elles changent.

**Temps estimé** : les mots du texte visible, tous niveaux confondus (encarts,
version texte des animations et réponses de « Teste-toi » comprises, sources
exclues), lus à 200 mots par minute, plus 2 minutes par animation pour la
jouer une fois en entier. C'est un ordre de grandeur : ouvrir les sources prend
plus de temps.

**Outils**

- Page d'avancement : [`/relecture/`](https://rouages.net/relecture/) (page
  interne, non indexée), cases cochées et statut de chaque module, dans cet
  ordre ; elle se met à jour à chaque déploiement.
- Version à annoter : `npm run build && npm run relecture:texte` écrit dans
  `relecture-texte/` (ignoré par git) un fichier par module, avec le texte de
  tous les niveaux, les encarts dépliés, la version texte des animations, les
  sources et leur adresse, puis la grille. Les paragraphes sont numérotés :
  un retour peut dire « §12 : … ».
- Le tableau ci-dessous est généré par `npm run relecture:etat` (après
  `npm run build`), qui met aussi à jour `src/data/relecture-etat.json`, lu par
  la page d'avancement. Le relancer quand un module est ajouté ou nettement
  modifié.

<!-- relecture:ordre:debut -->
<!-- Généré par scripts/relecture/etat.mjs : ne pas modifier à la main. -->

- **1. Lancement.** Le module phare : la porte « Je découvre » de l’accueil y mène, et le lancement public l’attend.
- **2. Accueil.** La porte « L’IA m’intrigue » de l’accueil mène à la page L’IA, qui commence par ce module.
- **3. SNT.** Le Coin des profs le relie au programme de SNT (seconde), le public scolaire le plus large ; les modules qui traitent le plus de points passent d’abord.
- **4. NSI, BTS SIO.** Le Coin des profs le relie au programme de NSI ou du BTS SIO.
- **5. Le reste.** Aucun programme scolaire : du plus court au plus long, pour valider vite le plus de modules.

Temps total estimé : 23 h 11 pour 51 modules.

| Ordre | Module | Rang | Temps estimé | Mots | Animations | Cases | Sources | Relu le |
|---|---|---|---|---|---|---|---|---|
| 1 | [De l'Entrée à la page](entree-a-la-page.md) | 1. Lancement | 47 min | 5654 | 9 | 145 | 88 | — |
| 2 | [L'IA, c'est quoi ?](ia.md) | 2. Accueil | 30 min | 3549 | 6 | 66 | 33 | — |
| 3 | [Client et serveur : protocoles, ports, URL](client-serveur.md) | 3. SNT | 37 min | 4559 | 7 | 103 | 36 | — |
| 4 | [La matérialité du numérique](materialite.md) | 3. SNT | 26 min | 3002 | 5 | 53 | 38 | — |
| 5 | [Le cloud : l'ordinateur de quelqu'un d'autre](cloud.md) | 3. SNT | 34 min | 5053 | 4 | 44 | 41 | — |
| 6 | [Le logiciel libre et les communs numériques](libre.md) | 3. SNT | 37 min | 6130 | 3 | 53 | 67 | — |
| 7 | [Les ondes : Wi-Fi, 4G, 5G](ondes.md) | 3. SNT | 40 min | 5911 | 5 | 46 | 45 | — |
| 8 | [Les IA qui agissent](ia-agir.md) | 3. SNT | 16 min | 2347 | 2 | 35 | 16 | — |
| 9 | [Surveillance et vie privée](surveillance-vie-privee.md) | 3. SNT | 18 min | 2270 | 3 | 20 | 8 | — |
| 10 | [Les IA qui créent](ia-creer.md) | 3. SNT | 21 min | 2979 | 3 | 37 | 58 | — |
| 11 | [Histoire d’internet](histoire-internet.md) | 3. SNT | 22 min | 3837 | 1 | 35 | 37 | — |
| 12 | [PageRank : les liens comme des votes](pagerank.md) | 3. SNT | 22 min | 3025 | 3 | 35 | 24 | — |
| 13 | [Classer par les notes](classer-notes.md) | 3. SNT | 23 min | 2995 | 4 | 36 | 19 | — |
| 14 | [Construire ensemble](construire-ensemble.md) | 3. SNT | 23 min | 3310 | 3 | 40 | 25 | — |
| 15 | [Entreprises et économie du net](economie.md) | 3. SNT | 23 min | 3303 | 3 | 34 | 45 | — |
| 16 | [Les IA qui voient](ia-voir.md) | 3. SNT | 23 min | 2816 | 4 | 30 | 33 | — |
| 17 | [Les IA qui cherchent et optimisent](ia-chercher.md) | 3. SNT | 28 min | 3412 | 5 | 38 | 34 | — |
| 18 | [Les IA qui recommandent](ia-recommander.md) | 3. SNT | 28 min | 3955 | 4 | 41 | 50 | — |
| 19 | [Savoirs : à qui appartient la connaissance ?](savoirs.md) | 3. SNT | 29 min | 4174 | 4 | 48 | 48 | — |
| 20 | [Les couches du réseau : OSI et TCP/IP](couches.md) | 3. SNT | 32 min | 5543 | 2 | 46 | 32 | — |
| 21 | [Le voyage d'un e-mail](courriel.md) | 3. SNT | 35 min | 5212 | 4 | 38 | 38 | — |
| 22 | [Faire tenir plus dans moins : la compression](compression.md) | 3. SNT | 39 min | 4983 | 7 | 52 | 30 | — |
| 23 | [Se protéger : mots de passe, hameçonnage, chiffrement, mises à jour](se-proteger.md) | 3. SNT | 44 min | 5569 | 8 | 69 | 96 | — |
| 24 | [Adresses IP et masques](adresses-ip.md) | 4. NSI, BTS SIO | 21 min | 2465 | 4 | 61 | 28 | — |
| 25 | [Comment marche un ordinateur](ordinateur.md) | 4. NSI, BTS SIO | 37 min | 4152 | 8 | 73 | 31 | — |
| 26 | [Linux : fichiers, droits, comptes et SSH](linux.md) | 4. NSI, BTS SIO | 49 min | 6511 | 8 | 144 | 61 | — |
| 27 | [Compter en binaire, octal et hexadécimal](bases.md) | 4. NSI, BTS SIO | 20 min | 2308 | 4 | 43 | 9 | — |
| 28 | [Découper un réseau en sous-réseaux](sous-reseaux.md) | 4. NSI, BTS SIO | 21 min | 2497 | 4 | 60 | 14 | — |
| 29 | [Histoire de l’informatique](histoire-informatique.md) | 4. NSI, BTS SIO | 45 min | 8557 | 1 | 57 | 112 | — |
| 30 | [Les IA qui jouent](ia-jouent.md) | 4. NSI, BTS SIO | 21 min | 2890 | 3 | 37 | 18 | — |
| 31 | [Comment apprend une machine](apprendre.md) | 4. NSI, BTS SIO | 27 min | 3284 | 5 | 47 | 34 | — |
| 32 | [Histoire de l’IA](histoire-ia.md) | 4. NSI, BTS SIO | 33 min | 6005 | 1 | 51 | 60 | — |
| 33 | [États et régulation : qui fait les lois du numérique ?](etats-regulation.md) | 4. NSI, BTS SIO | 43 min | 5632 | 7 | 59 | 99 | — |
| 34 | [Le dark net, sans fantasme](dark-net.md) | 5. Le reste | 14 min | 2400 | 1 | 35 | 25 | — |
| 35 | [Avant les algorithmes](avant-algorithmes.md) | 5. Le reste | 15 min | 2141 | 2 | 30 | 15 | — |
| 36 | [Des regards venus d'ailleurs](regards-ailleurs.md) | 5. Le reste | 15 min | 2487 | 1 | 19 | 9 | — |
| 37 | [Les IA qui surveillent](ia-surveiller.md) | 5. Le reste | 16 min | 2354 | 2 | 33 | 18 | — |
| 38 | [Les choix moraux](choix-moraux.md) | 5. Le reste | 17 min | 2110 | 3 | 22 | 7 | — |
| 39 | [Une machine peut-elle penser ?](machine-pense.md) | 5. Le reste | 18 min | 2338 | 3 | 34 | 9 | — |
| 40 | [Les IA qui décident pour nous](ia-decident.md) | 5. Le reste | 20 min | 2646 | 3 | 30 | 14 | — |
| 41 | [Les objectifs mal posés](objectifs-mal-poses.md) | 5. Le reste | 20 min | 2752 | 3 | 30 | 10 | — |
| 42 | [Délibérer avec des algorithmes](deliberer.md) | 5. Le reste | 21 min | 2824 | 3 | 30 | 13 | — |
| 43 | [Les IA qui prédisent](ia-predire.md) | 5. Le reste | 21 min | 2825 | 3 | 34 | 17 | — |
| 44 | [Les IA qu'on trompe exprès](ia-trompe.md) | 5. Le reste | 21 min | 2856 | 3 | 32 | 15 | — |
| 45 | [La sagesse des foules](sagesse-des-foules.md) | 5. Le reste | 21 min | 2421 | 4 | 26 | 8 | — |
| 46 | [L'IA, fruit d'une intelligence collective](ia-collective.md) | 5. Le reste | 22 min | 3053 | 3 | 33 | 13 | — |
| 47 | [Les IA qui entendent et parlent](ia-entendre.md) | 5. Le reste | 25 min | 3242 | 4 | 47 | 49 | — |
| 48 | [Les IA qui classent](ia-classer.md) | 5. Le reste | 27 min | 3371 | 5 | 39 | 35 | — |
| 49 | [La technique est-elle neutre ?](technique-neutre.md) | 5. Le reste | 27 min | 3671 | 4 | 27 | 15 | — |
| 50 | [Les IA qui écrivent](ia-texte.md) | 5. Le reste | 34 min | 4295 | 6 | 45 | 38 | — |
| 51 | [Gouvernance technique : qui écrit les règles du réseau ?](gouvernance-technique.md) | 5. Le reste | 43 min | 5711 | 7 | 60 | 111 | — |
<!-- relecture:ordre:fin -->

## Les sections d'une grille

| Section | Contenu | Conseil |
|---|---|---|
| 1. Faits à vérifier | Chaque affirmation vérifiable (date, chiffre, nom, attribution, commande, RFC) et sa source dans le dossier | Ouvrir la source quand le fait est surprenant ; sinon, vérifier que la page dit bien ce que dit le dossier |
| 2. Points de vigilance | Les écarts repérés : fait sans source, chiffre différent, nuance perdue, calcul faux | **À traiter en premier** : c'est là que se cachent les vraies erreurs |
| 3. Simplifications | Ce que les niveaux 🟢 et les animations simplifient | Critère : « simplifier, oui ; mentir, jamais » |
| 4. Animations | Ce que montre chaque animation, et sa version sans JavaScript | Jouer l'animation une fois en entier ; désactiver JavaScript pour lire le texte de remplacement |
| 5. Décision | Récapitulatif et validation | |

## Critères communs (pour la case « Ton, lisibilité, accessibilité »)

**Sources** (`docs/SOURCES.md`)

- Chaque fait publié a sa source dans le bloc « Sources » du bas de page ; les
  sources primaires passent d'abord.
- Un fait surprenant ou contesté a deux sources indépendantes.
- Wikipédia n'apparaît qu'en « pour aller plus loin ».
- Citations courtes, entre guillemets, avec leur source ; aucun tableau ni
  aucune figure de tiers repris sans sa licence (`docs/SOURCES.md`, « Droits »).
- Ce qui bouge vite (lois, procès, chiffres) est marqué « état au [date] »,
  et la page porte le marqueur ⏳ « évolutif ».
- Aucun « premier·e X » ni « inventé par » sans nuance ; l'histoire n'est pas
  seulement occidentale ; les femmes et les minorités apparaissent quand les
  sources le permettent.

**Ton** (`docs/CHARTE.md`, « Ton des textes »)

- On tutoie le lecteur, avec des phrases courtes et des exemples réels.
- Pas de « En effet », « Ainsi », « Il est important de noter ».
- Le niveau 🔴 reste précis et sobre.

**Lecture et accessibilité**

- Le niveau 🟢 seul se comprend sans les deux autres.
- Les termes techniques renvoient au glossaire, et la définition du
  glossaire est juste.
- La page se lit sur un téléphone, sans défilement horizontal.
- Elle reste compréhensible sans JavaScript, et rien ne bouge quand le
  système demande de réduire les animations.
- On peut tout faire au clavier : touche Tab pour avancer, Entrée pour
  ouvrir un encart.

## Décisions en attente

Les points « → À trancher » de toutes les grilles sont regroupés dans
[DECISIONS.md](DECISIONS.md), par type, avec une recommandation pour chacun : on
y répond en bloc (« tout OK sauf D12 »).

## État

L'état des modules (cases, temps, date de validation) est dans le tableau de
« [Par où commencer](#par-où-commencer) » et, cases cochées comprises, sur la
page [`/relecture/`](https://rouages.net/relecture/). La date de relecture se
remplit à la validation (`src/data/relecture.ts`).

### Autres pages

Pages qui ne sont pas des modules : elles n’affichent pas de bandeau « en construction », mais leurs
faits se relisent de la même façon.

| Page | Grille | Cases | À trancher | Relu le |
|---|---|---|---|---|
| Qui décide : les institutions d’internet | [institutions.md](institutions.md) | 84 | 0 | — |
| Vrai ou faux ? | [vrai-ou-faux.md](vrai-ou-faux.md) | 109 | 0 | — |
| Accueil | [accueil.md](accueil.md) | 48 | 3 | — |
| Page d’entrée : L’IA | [page-ia.md](page-ia.md) | 42 | 2 | — |
| Page d’entrée : Recommandation | [page-recommandation.md](page-recommandation.md) | 25 | 0 | — |
| Page d’entrée : Intelligence collective | [page-intelligence-collective.md](page-intelligence-collective.md) | 29 | 1 | — |
| Page d’entrée : Penser la technique | [page-penser-la-technique.md](page-penser-la-technique.md) | 29 | 1 | — |
| Index des notions | [notions.md](notions.md) | 20 | 2 | — |
| Pose ta question | [question.md](question.md) | 25 | 2 | — |
| Glossaire | [glossaire.md](glossaire.md) | 150 | 4 | — |
| Coin des profs (pages, fiches et réponses de « Teste-toi ») | [profs.md](profs.md) | 138 | 4 | — |
