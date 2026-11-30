# La veille

Page publique : `/veille/` ; flux Atom : `/veille/revues.xml` (revues) et
`/veille/feed.xml` (tous les liens). Inspirée de la veille de datascience.fr,
avec un ajout propre à ce site : **chaque article est rattaché aux modules qu'il
concerne**, pour repérer les pages à remettre à jour (les « sujets évolutifs »).

## Le circuit

1. **Chaque jour, 5 h 37 UTC** (`.github/workflows/veille.yml`) :
   `scripts/veille/rafraichir.mjs` lit les flux de `data/veille-sources.yaml`,
   garde les articles de moins de 90 jours, calcule leurs modules (ceux de la
   source, plus ceux des mots-clés de `modules_par_mot_cle`, cherchés comme mots
   entiers) et met à jour `data/veille.json`. `data/veille-etat.json` compte les
   échecs : au bout de 7 échecs d'affilée, le journal signale un flux
   « probablement mort ».
2. **Le lundi**, `scripts/veille/revue.mjs` écrit un brouillon
   `src/content/revues/AAAA-sNN.md` (`draft: true`) : les liens de la semaine par
   thème, et une section « Modules à revérifier ».
3. S'il y a du nouveau, l'action fait un commit sur `main`, puis lance
   `deploy.yml` (tests compris) : un push fait avec le jeton par défaut ne
   déclencherait pas le déploiement tout seul.
4. **Le lundi en fin de matinée**, une tâche programmée Claude (voir plus bas)
   rédige les points saillants, vérifie les modules signalés et ouvre une PR.
   **Rien n'est publié sans relecture humaine** : le brouillon poussé sur `main`
   le lundi matin reste en `draft: true` (invisible) ; dans la PR, la revue passe
   à `draft: false`, et c'est la fusion de la PR, après relecture, qui la publie.

## Règles éditoriales

- Ajouter ou retirer une source est une décision éditoriale : vérifier que le
  flux répond, préférer les sources primaires (régulateurs, institutions,
  chercheur·ses), garder la presse en titres seulement (`extrait: false`).
- Les points saillants suivent `docs/SOURCES.md` : chaque fait cité est lu dans
  sa source, deux sources pour un fait contesté, toutes les parties présentées.
- Un lien de la veille n'est **pas** une source vérifiée pour un module : avant
  de modifier un module, lire la source primaire.
- Aucune adresse de site illégal, aucune donnée personnelle sensible.

## Tâche programmée (Claude)

Une **session permanente** Claude Code, « Veille hebdomadaire · rouages.net »,
est réveillée chaque lundi à 10 h 41 (heure de Paris) par une tâche programmée.
Le dépôt est rattaché à la session (sinon, pas de droit d'écriture : la revue
du 30 novembre 2026 n'avait pas pu être poussée). On la retrouve toujours au
même endroit dans l'application Claude, avec l'historique des semaines ; on
peut lui écrire pour corriger une revue. Chaque lundi, elle repart de `main`, complète le brouillon de la semaine (points
saillants sourcés, liens élagués), vérifie dans les sources primaires les
modules signalés, et ouvre une PR avec la revue (en `draft: false`) et, s'il y
a lieu, les mises à jour de modules. Pour publier la revue : relire la PR et la
fusionner (règle en vigueur depuis le 30 novembre 2026 ; avant, il fallait
aussi changer `draft` à la main).

## Lancer à la main

```bash
node scripts/veille/rafraichir.mjs   # lit les flux
node scripts/veille/revue.mjs        # brouillon de la semaine (si absent)
```
