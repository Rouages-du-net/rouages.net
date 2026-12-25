# Charte des sources

**Tout est sourcé.** Chaque fait, date, chiffre ou citation publié sur le site
renvoie à au moins une source, et chaque page affiche sa date de dernière
vérification.

## Hiérarchie des sources

Du plus fiable au moins fiable, pour un même fait :

1. **Sources primaires** : RFC et normes (IETF, W3C, IEEE), articles
   scientifiques originaux, textes de loi et décisions de justice, archives,
   rapports officiels, documentation technique de référence.
2. **Travaux d'historien·nes et de chercheur·ses** : livres et articles
   universitaires, thèses.
3. **Presse de qualité et vulgarisation reconnue** : enquêtes journalistiques,
   musées (Computer History Museum, musée des Arts et Métiers…), revues de
   vulgarisation.
4. **Wikipédia**, voir ci-dessous.

Pour un fait contesté ou surprenant : **au moins deux sources
indépendantes**, dont une de niveau 1 ou 2.

## Wikipédia

Wikipédia est un excellent **renvoi « pour aller plus loin »** quand l'article
est bien fait. Règles :

- On y renvoie quand l'article est **détaillé, sourcé et à jour** : de
  préférence un article labellisé (*Article de qualité* ou *Bon article* sur
  Wikipédia en français, *Featured* / *Good article* en anglais), sinon un
  article qu'on a relu et dont les sources sont solides.
- On préfère l'article **en français** s'il est de qualité comparable ;
  sinon on renvoie vers l'anglais (ou la langue la plus pertinente) en le
  signalant : *(en anglais)*.
- Wikipédia **ne suffit pas seule** pour un fait contesté, un chiffre ou une
  citation : on remonte à la source qu'elle cite, et c'est celle-ci qu'on
  cite.
- On lie vers l'article, pas vers une version figée, sauf pour justifier un
  point précis (lien vers la révision).

Bonus : quand on constate qu'un article sur une personne oubliée manque ou
est pauvre, on peut le signaler au projet *Women in Red* ou l'améliorer.

## Sur chaque page

En bas de chaque page, un encart **Sources** (composant `Sources.astro`) :

- la liste des sources, avec leur type (primaire, recherche, presse,
  Wikipédia) ;
- la mention de la langue si ce n'est pas le français ;
- la date de dernière vérification.

Pour les sujets qui bougent vite (IA, régulation, procès comme celui de
Sci-Hub), la date de vérification est aussi affichée **en haut** de la page.

## Liens morts

Pour les sources web, conserver aussi un lien d'archive (champ `archive` de
`<Sources>`, affiché « archive » à côté du lien). Après avoir ajouté des sources,
lancer `python3 scripts/sources/archiver.py` : il cherche la capture la plus
récente sur la Wayback Machine (Internet Archive) et l'ajoute, sans jamais en
inventer une. Un test vérifie que chaque lien d'archive pointe vers une capture
datée de `web.archive.org`. Le 1er décembre 2026, 225 sources n'avaient encore
aucune capture.

## Droits : citer, reprendre

Règles fixées le 9 décembre 2026 (issue #56).

- **Les faits et les chiffres ne sont pas protégés.** Les citer avec leur
  source (auteur, titre, année, lien) suffit, quel que soit l'éditeur (AIE,
  USGS, ONU, Arcep…). Cette forme vaut aussi attribution au sens des licences
  CC BY de ces producteurs.
- **Reprendre un tableau, une figure ou un jeu de données tel quel**, c'est
  autre chose : on applique alors la licence du producteur, avec la forme
  d'attribution qu'elle demande. Par exemple, pour l'AIE (CC BY 4.0) : « IEA
  (2025), *Energy and AI*, IEA, Paris, licence CC BY 4.0 », et la mention
  « modifié » si on a adapté. Pour l'USGS (domaine public), la source suffit.
  Pour un jeu sous Licence Ouverte (Etalab 2.0), citer le producteur et la
  date de mise à jour du jeu. Aujourd'hui, en dehors des illustrations de
  Wikimedia Commons (reprises avec leur licence, voir `docs/ILLUSTRATIONS.md`),
  le site ne reprend aucun tableau ni aucune figure de tiers : ses schémas
  sont redessinés à partir des chiffres.
- **Citations** : courtes, entre guillemets, avec leur auteur et leur source
  (droit de citation, article L122-5 du code de la propriété intellectuelle).
  Repère : quelques phrases au plus, jamais un paragraphe entier d'une œuvre.
  Les textes officiels (lois, règlements, décisions de justice) peuvent être
  cités plus longuement. Une traduction maison est aussi une citation : même
  règle, avec la mention « traduction des Rouages du net ».
  Relevé du 9 décembre 2026 : aucune citation de plus de 40 mots, sauf la
  définition de l'IA du règlement européen (62 mots, texte officiel).

## Dossiers de sources

Les recherches détaillées (faits vérifiés, sources, archives, labels
Wikipédia, points d'attention) sont rangées par thème dans `docs/sources/` :

- [Histoire d'internet](sources/internet.md)
- [Histoire de l'informatique](sources/informatique.md)
- [Histoire de l'IA](sources/ia.md)
- [Dark net et anonymat](sources/dark-net.md)
- [Savoirs et libre accès](sources/savoirs.md)
- [Module « De l'Entrée à la page » (faits techniques)](sources/entree-a-la-page.md)
- [Module « Comment marche un ordinateur » (matériel et logiciel)](sources/ordinateur.md)
- [Module « Les IA qui écrivent » (mécanismes, histoire, acteurs, coûts)](sources/ia-mecanismes.md)
- [Module « L'IA, c'est quoi ? » (définitions, systèmes experts, apprentissage, saisons de l'IA)](sources/ia-intro.md)
- [Module « Comment apprend une machine » (descente de gradient, moindres carrés, validation croisée, plus proches voisins, biais des données)](sources/apprendre.md)
- [Module « Les IA qui classent » (Bayes, filtrage du spam, ROC, arbres de décision, droit des décisions automatisées)](sources/ia-classer.md)
- [Module « Les IA qui cherchent et optimisent » (Dijkstra, A*, voyageur de commerce, fourmis, évolution)](sources/ia-chercher.md)
- [Module « Les IA qui voient » (image numérique, Hubel et Wiesel, réseaux convolutifs, reconnaissance faciale, droit)](sources/ia-voir.md)
- [Module « Les IA qui entendent et parlent » (échantillonnage, formants, reconnaissance et synthèse de la parole, voix clonées)](sources/ia-entendre.md)
- [Module « Les IA qui créent » (diffusion, mémorisation, LAION, procès, droit d'auteur, traçabilité)](sources/ia-creer.md)
- [Module « Les IA qui recommandent » (filtrage collaboratif, prix Netflix, objectifs, popularité, bulles de filtre, santé, DSA)](sources/ia-recommander.md)
- [Section « Recommander » (classifications de bibliothèque, guides, palmarès, payola, tri par les notes, faux avis, PageRank, antitrust)](sources/recommander-sans-ia.md)
- [Section « L'intelligence collective » (Galton, Condorcet, cascades, communs numériques, sciences participatives, Polis, Community Notes, travail des données)](sources/intelligence-collective.md)
- [Page « Jeux » (jeux pour apprendre, par thème : vérification des liens, langues, prix, comptes, pisteurs)](sources/jeux.md)
- [Jeux maison « Le routeur », « Casse le code », « Entraîne ton neurone » (RFC du routage, Vigenère et indice de coïncidence, AES, perceptron et XOR)](sources/jeux-maison.md)
- [Module « Faire tenir plus dans moins : la compression » (RLE et fax, Lempel-Ziv, Huffman, entropie de Shannon, JPEG et DCT, MP3, vidéo MPEG, gzip et Brotli)](sources/compression.md)
- [Module « Les couches du réseau : OSI et TCP/IP » (X.200, RFC 1122, encapsulation, TTL et adresses MAC, guerre des protocoles, GOSIP, X.509 et IS-IS)](sources/couches.md)
- [Module « Le logiciel libre et les communs numériques » (quatre libertés, open source, licences GPL, MIT, Apache et Creative Commons, gouvernance, Heartbleed, xz et left-pad, financements publics, codes sources publics en France, changements de licence, IA open source, Stallman)](sources/libre.md)
- [Module « Les ondes : Wi-Fi, 4G, 5G » (longueur d'onde, QAM, canaux Wi-Fi, CSMA/CA et ALOHA, cellules et handover, GSM et 3GPP, ANFR, Arcep et enchères 5G, localisation et L34-1, valeurs limites, CIRC, ANSES, Hedy Lamarr, CSIRO)](sources/ondes.md)
- [Module « Le cloud : l'ordinateur de quelqu'un d'autre » (régions et zones, iCloud, virtualisation et CP-40, conteneurs, serverless, NIST SP 800-145, élasticité, pannes AWS 2017 et 2025, incendie d'OVH, Cloud Act, Schrems, cadre UE–États-Unis, SecNumCloud, CTSS et McCarthy)](sources/cloud.md)

## Dater ce qui bouge vite

Chaque page affiche sous son titre sa date de mise à jour (`<MiseAJour>`, même
date que `verifie` dans `<Sources>`). Quand un sujet évolue vite (procès en
cours, calendrier d'une loi, chiffres d'entreprises), on ajoute `evolutif`
pour que la date devienne un avertissement visible, et l'on écrit « état au
[date] » en tête des encarts concernés (tableaux de procès, « Qui décide ? »).
Lors d'une mise à jour, changer les deux dates ensemble.

