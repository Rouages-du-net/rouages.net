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

Total de cases et lignes portant un point « à trancher » (décision humaine). La
date de relecture se remplit à la validation (`src/data/relecture.ts`).

| Module | Grille | Cases | À trancher | Relu le |
|---|---|---|---|---|
| Adresses IP et masques | [adresses-ip.md](adresses-ip.md) | 60 | 1 | — |
| Avant les algorithmes | [avant-algorithmes.md](avant-algorithmes.md) | 29 | 2 | — |
| Classer par les notes | [classer-notes.md](classer-notes.md) | 35 | 3 | — |
| Client et serveur : protocoles, ports, URL | [client-serveur.md](client-serveur.md) | 101 | 10 | — |
| Comment apprend une machine | [apprendre.md](apprendre.md) | 47 | 2 | — |
| Comment marche un ordinateur | [ordinateur.md](ordinateur.md) | 70 | 4 | — |
| Compter en binaire, octal et hexadécimal | [bases.md](bases.md) | 43 | 1 | — |
| Construire ensemble | [construire-ensemble.md](construire-ensemble.md) | 38 | 3 | — |
| De l'Entrée à la page | [entree-a-la-page.md](entree-a-la-page.md) | 143 | 10 | — |
| Découper un réseau en sous-réseaux | [sous-reseaux.md](sous-reseaux.md) | 58 | 3 | — |
| Délibérer avec des algorithmes | [deliberer.md](deliberer.md) | 29 | 3 | — |
| Des regards venus d'ailleurs | [regards-ailleurs.md](regards-ailleurs.md) | 16 | 3 | — |
| Entreprises et économie du net | [economie.md](economie.md) | 33 | 4 | — |
| États et régulation : qui fait les lois du numérique ? | [etats-regulation.md](etats-regulation.md) | 58 | 2 | — |
| Gouvernance technique : qui écrit les règles du réseau ? | [gouvernance-technique.md](gouvernance-technique.md) | 59 | 2 | — |
| Histoire de l’IA | [histoire-ia.md](histoire-ia.md) | 50 | 0 | — |
| Histoire de l’informatique | [histoire-informatique.md](histoire-informatique.md) | 52 | 3 | — |
| Histoire d’internet | [histoire-internet.md](histoire-internet.md) | 34 | 2 | — |
| L'IA, c'est quoi ? | [ia.md](ia.md) | 66 | 2 | — |
| L'IA, fruit d'une intelligence collective | [ia-collective.md](ia-collective.md) | 33 | 3 | — |
| La matérialité du numérique | [materialite.md](materialite.md) | 50 | 6 | — |
| La sagesse des foules | [sagesse-des-foules.md](sagesse-des-foules.md) | 26 | 4 | — |
| La technique est-elle neutre ? | [technique-neutre.md](technique-neutre.md) | 24 | 3 | — |
| Le dark net, sans fantasme | [dark-net.md](dark-net.md) | 35 | 5 | — |
| Les choix moraux | [choix-moraux.md](choix-moraux.md) | 22 | 3 | — |
| Les IA qu'on trompe exprès | [ia-trompe.md](ia-trompe.md) | 32 | 1 | — |
| Les IA qui agissent | [ia-agir.md](ia-agir.md) | 35 | 0 | — |
| Les IA qui cherchent et optimisent | [ia-chercher.md](ia-chercher.md) | 38 | 0 | — |
| Les IA qui classent | [ia-classer.md](ia-classer.md) | 39 | 0 | — |
| Les IA qui créent | [ia-creer.md](ia-creer.md) | 37 | 0 | — |
| Les IA qui décident pour nous | [ia-decident.md](ia-decident.md) | 30 | 0 | — |
| Les IA qui écrivent | [ia-texte.md](ia-texte.md) | 43 | 2 | — |
| Les IA qui entendent et parlent | [ia-entendre.md](ia-entendre.md) | 47 | 2 | — |
| Les IA qui jouent | [ia-jouent.md](ia-jouent.md) | 36 | 2 | — |
| Les IA qui prédisent | [ia-predire.md](ia-predire.md) | 33 | 2 | — |
| Les IA qui recommandent | [ia-recommander.md](ia-recommander.md) | 40 | 2 | — |
| Les IA qui surveillent | [ia-surveiller.md](ia-surveiller.md) | 33 | 2 | — |
| Les IA qui voient | [ia-voir.md](ia-voir.md) | 30 | 0 | — |
| Les objectifs mal posés | [objectifs-mal-poses.md](objectifs-mal-poses.md) | 30 | 2 | — |
| Linux : fichiers, droits, comptes et SSH | [linux.md](linux.md) | 143 | 24 | — |
| PageRank : les liens comme des votes | [pagerank.md](pagerank.md) | 34 | 2 | — |
| Savoirs : à qui appartient la connaissance ? | [savoirs.md](savoirs.md) | 36 | 2 | — |
| Se protéger : mots de passe, hameçonnage, chiffrement, mises à jour | [se-proteger.md](se-proteger.md) | 65 | 4 | — |
| Surveillance et vie privée | [surveillance-vie-privee.md](surveillance-vie-privee.md) | 20 | 2 | — |
| Une machine peut-elle penser ? | [machine-pense.md](machine-pense.md) | 33 | 0 | — |
