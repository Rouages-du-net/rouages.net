# Coin des profs : programmes officiels

Dossier de recherche des fiches « pour les profs » (`src/data/profs.ts`,
pages `/profs/` et `/profs/<module>/`). Recherche du 9 décembre 2026.

## Textes lus en entier

| id | Texte | Adresse ouverte | Date |
|---|---|---|---|
| `snt` | Programme de SNT de seconde générale et technologique (annexe) | https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/08/5/spe641_annexe_1063085.pdf | BO spécial n° 1 du 22 janvier 2019 |
| `nsi1` | Programme de NSI de première générale (annexe) | https://eduscol.education.fr/document/30007/download | BO spécial n° 1 du 22 janvier 2019 |
| `nsit` | Programme de NSI de terminale générale (annexe) | https://eduscol.education.fr/document/30010/download (même PDF que https://cache.media.education.gouv.fr/file/SPE8_MENJ_25_7_2019/93/3/spe247_annexe_1158933.pdf) | BO spécial n° 8 du 25 juillet 2019 |
| `bts-sio` | Référentiel du BTS SIO, options A et B, blocs 1 à 7 | https://certifpro.francecompetences.fr/api/fiches/refActivity/20892/208838 | arrêté du 29 avril 2019 modifié, première session 2022 |
| — | Lettre de saisine du CSP sur la révision du programme de SNT (20 juillet 2026) | https://www.education.gouv.fr/sites/default/files/document/lettre-de-saisine-relative-la-revision-du-programme-de-snt-20-juillet-2026pdf-519177.pdf | 20 juillet 2026 |

Chaque `intitule` (capacité attendue, ou compétence d'un bloc pour le BTS) et
chaque `theme` ont été retrouvés mot pour mot dans les tableaux des PDF
officiels (extraction automatique, puis comparaison après normalisation des
espaces et des apostrophes).

## En vigueur au 9 décembre 2026

- **SNT** : programme de 2019. La lettre de saisine du 20 juillet 2026 demande
  une refonte complète (dont une heure d'IA par semaine, deux heures de SNT au
  total), pour la rentrée 2027 ; projet attendu au plus tard en décembre 2026.
  **Reprendre les correspondances `snt` dès la publication du nouveau
  programme.**
- **NSI** : aucun arrêté modifiant le programme lui-même n'a été trouvé ; les
  notes de 2021 et 2022 ne changent que le périmètre de l'épreuve.
- **BTS SIO** : des arrêtés de juillet et novembre 2024 modifient l'arrêté de
  2019 ; d'après Certif Info, ils portent sur les épreuves. Version consolidée
  non lue.

## Mise à jour du 18 décembre 2026

PDF officiels téléchargés et lus en entier le 18 décembre 2026 (les pages HTML
d'education.gouv.fr, du BO et de Légifrance refusent toujours l'accès automatisé) :

- **Projet de programme du CSP** : « Projet de programme d'intelligence
  artificielle et informatique — classe de seconde générale et technologique »,
  daté « Décembre 2026 » (métadonnées : 11 décembre 2026), 13 pages.
  https://www.education.gouv.fr/sites/default/files/document/projet-de-revision-du-programme-de-sciences-numeriques-et-technologie-snt-de-la-classe-de-seconde.pdf
  L'enseignement « succède à celui de sciences numériques et technologie (SNT) ».
  Fil conducteur : les données, en cinq questions (données et traces ;
  algorithmes et qui fixe leur objectif ; IA entraînée et biais ; IA
  générative ; infrastructures, souveraineté, impacts environnementaux).
  Seule l'IA par apprentissage automatique est traitée. Python : lire,
  exécuter, modifier, compléter ; pas d'écriture autonome exigible. Aucun
  horaire dans le projet (2 h, dont 1 h d'IA, selon la saisine du 20 juillet).
- **Lettre de saisine du 2 novembre 2026** (scan sans texte, lu sur les images) :
  révision de la SNT « dans son ensemble » pour y intégrer l'IA ; intitulé
  pouvant être revu ; avis demandé aussi pour la voie professionnelle ; rentrée
  2027. https://www.education.gouv.fr/sites/default/files/document/lettre-de-saisine-du-2-novembre-2026-snt-iapdf-522414.pdf
- **Avis du CSP sur l'IA dans la voie professionnelle** (décembre 2026) : pas
  d'enseignement dédié, des objectifs communs, « de l'ordre de dix heures ».
  https://www.education.gouv.fr/sites/default/files/document/avis-sur-la-formation-l-intelligence-artificielle-dans-la-voie-professionnelle-525330.pdf
- **Programme définitif** : aucun texte au BO trouvé au 18 décembre 2026. Les
  correspondances `snt` restent celles du programme de 2019 ; **les reprendre
  à la parution du programme définitif** (le projet recoupe beaucoup de modules :
  données et traces, recommandation, IA qui classent, IA qui écrivent,
  matérialité, se protéger).
- **BTS SIO** : référentiel inchangé (arrêté du 29 avril 2019 modifié, dernière
  modification trouvée : 8 juillet 2024, épreuves). Version consolidée Éduscol
  lue : https://referentiels-professionnels.eduscol.education.fr/referentiels_BTS/BTS_ServicesInformatiquesOrganisations.pdf
- **BUT** (non couvert par le coin des profs) : arrêté du 25 novembre 2026
  portant définition des programmes nationaux du BUT, JO du 9 décembre 2026
  (JORFTEXT000055207984), d'après des sources secondaires (SNPDEN, Doctrine) ;
  texte non lu (Légifrance 403). Application à la rentrée 2027 ; d'après des
  sites d'IUT, le BUT Réseaux et télécommunications devient « Réseaux
  informatiques et télécommunications » et le BUT Informatique renomme deux
  parcours (dont « Ingénierie de l'IA et des données »). Annexes 2027 non
  trouvées : à lire avant toute correspondance BUT.

## Limites

- Les pages HTML du BO, Légifrance et les pages « programmes » d'Éduscol ont
  refusé l'accès automatisé (403) : les dates des arrêtés (17 janvier 2019,
  19 juillet 2019, 29 avril 2019) ne viennent que de résumés de recherche. Les
  dates affichées sont celles des BO pour SNT et NSI.
- « Collège (cycle 4) » et « EMC » ne servent que d'étiquettes de public :
  aucun texte de ces programmes n'a été lu, aucune correspondance n'est donnée.
- Une correspondance n'est retenue que si le module traite vraiment le point
  (48 au total : SNT 21, NSI première 11, BTS SIO 9, NSI terminale 7) ;
  19 modules n'en ont aucune.
- Les durées sont estimées d'après le nombre et la densité des étapes, pas
  mesurées en classe. Les questions sont tirées du texte des modules, tous
  niveaux de lecture confondus.

## Fiches d'activité de SNT (25 décembre 2026)

Douze modules reliés au programme de SNT ont une fiche d'activité pour une
séance de 55 minutes (`src/data/activites.ts`, pages `/profs/<module>/activite/`
et `/profs/<module>/activite/corrige/`) : entree-a-la-page, client-serveur,
materialite, se-proteger, pagerank, histoire-internet, classer-notes,
surveillance-vie-privee, ia-recommander, economie, ia-voir, couches.

- Aucune nouvelle source : objectifs, questions, corrigés et traces écrites
  reprennent le texte des modules (encadrés « À retenir », niveaux 🟢 et 🟡,
  consignes des animations). Les points de programme sont recopiés des fiches
  ci-dessus ; `tests/unit/activites.test.ts` le vérifie, avec la durée (55 min),
  les labos et les étapes citées.
- Les déroulés minutés sont des propositions, pas des séances testées en
  classe. Les remarques « À savoir » signalent quand le module ne couvre qu'une
  partie du point de programme (inspecter le code d'une page, traitement d'image
  « par programme », définition juridique de la donnée personnelle, tri sur
  tableur).

Complément du 28 décembre 2026 : dix fiches de plus, au même format, dans
`src/data/activites-reseaux.ts` (cloud, compression, courriel, ondes) et
`src/data/activites-ia-communs.ts` (construire-ensemble, libre, savoirs,
ia-agir, ia-chercher, ia-creer). Les 22 modules reliés à la SNT ont donc leur
fiche ; le test unitaire l'exige pour tout nouveau module relié à la SNT.

- Toujours aucune nouvelle source. Chaque corrigé a été relu contre l'étape
  citée du module, au niveau 🟡 ; les manipulations ont été faites dans chaque
  labo cité avant d'être décrites.
- Limites dites dans les remarques « À savoir » : pas d'espace de stockage à
  manipuler (cloud), la compression seule parmi les étapes de l'image finale
  (compression), pas de recherche de l'adresse IP vers le nom (courriel), pas
  de réseaux filaires ni obsolètes (ondes), pas de contribution réelle à
  OpenStreetMap (construire-ensemble), IHM peu traitée (ia-agir), « valeur d'un
  bien » non définie (libre, ia-creer).
- Contenus datés à vérifier avant la séance : affaires de droit d'auteur
  (ia-creer), procédure contre Sci-Hub en Inde (savoirs), taxis sans conducteur
  (ia-agir). La fiche « savoirs » ne donne aucune adresse de site illégal.
- La feuille élève de chaque fiche tient sur une page A4 :
  `tests/navigateur/impression.spec.ts` le vérifie sur le PDF.
