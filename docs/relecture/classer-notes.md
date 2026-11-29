# Relecture : Classer par les notes (`/modules/classer-notes/`)

- Page : `src/pages/modules/classer-notes.astro`
- Animations : `src/components/animations/notes/Palmares.astro`, `Intervalle.astro`, `Tendance.astro`, `AvisJ.astro` (données et calculs : `src/lib/notes.ts`, sans test unitaire ; tirages : `hasard` de `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/recommander-sans-ia.md` (thème 2, § 2.1 à 2.6)
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif="règles sur les faux avis, formules des plateformes" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" …>` et `verifie="2026-11-29"` ; évolutif : oui (inchangé).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits, niveau 🔴, encarts et sources inchangés hors corrections ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « La moyenne trompe », 🔴 : moyenne bayésienne (somme + m × C) / (n + m) ; Wilson : borne basse à 95 % de la part d'avis 4 ou 5 étoiles. Source : IMDb Ratings FAQ (WR = v/(v+m)·R + m/(v+m)·C, algébriquement identique) ; Miller 2009 (dossier § 2.1-2.2) ; code `bayes`, `wilson`, `positifs`. → Vérifié : formules et code concordent ; rien à changer.
- [ ] **F2** · étape « La moyenne trompe », histoire : 2009, Evan Miller, « Comment ne pas trier par note moyenne » ; deux erreurs (soustraire, moyenne) ; intervalle de Wilson, du nom d'E. B. Wilson. Source : Miller, 6 février 2009 (dossier § 2.1). → Vérifié : rien à changer ; la page ne date pas l'article de Wilson (1927, non vérifié au dossier).
- [ ] **F3** · étape « La moyenne trompe », histoire : IMDb publie sa formule du Top 250, « estimation bayésienne », seuil 25 000 votes (état au 25 novembre 2026) ; pour les autres notes, pas de moyenne simple, pondération non révélée. Source : IMDb Ratings FAQ (dossier § 2.2). → Vérifié (dossier ; seuil relevé le 25 novembre 2026, non rouvert dans cette passe : la FAQ n'est lisible que par extraction) : rien à changer.
- [ ] **F4** · étape « Combien d'avis ? », 🔴 : formule de Wilson ; meilleure que l'intervalle « des manuels » pour petits n et parts extrêmes. Source : Miller 2009 (code Ruby) ; code Reddit (dossier § 2.1). → Vérifié : la formule de la page, celle du dossier et `wilson` (`notes.ts`) sont identiques ; rien à changer.
- [ ] **F5** · étape « Combien d'avis ? », histoire : Reddit, tri « meilleurs commentaires », z ≈ 1,28 (80 %) ; dépôt archivé. Source : `_sorts.pyx` (`z = 1.281551565545 # 80% confidence`, dossier § 2.1). → Vérifié : rien à changer (la page n'avance pas la date de 2017, non vérifiée).
- [ ] **F6** · étape « Combien d'avis ? », mythe : 100 % sur deux avis compatible avec environ 34 %. Source : calcul (dossier : 2/0 → 0,34). → Vérifié (recalculé : 0,342) : rien à changer.
- [ ] **F7** · étape « Ce qui est frais », 🔴 : Reddit log₁₀(votes) + secondes / 45 000 ; 45 000 s = 12 h 30 ; Hacker News (Anarki) (points − 1)^0,8 / (âge + 2)^1,8, avec pénalités ; constantes non justifiées. Source : `_sorts.pyx` ; `news.arc` (`gravity* 1.8 timebase* 120`, dossier § 2.3) ; code `chaudReddit`, `chaudHN`. → Vérifié : rien à changer.
- [ ] **F8** · étape « Ce qui est frais », histoire : rares formules publiées ; Hacker News : version libre du logiciel écrit en Arc par Paul Graham, entretenue par des bénévoles, différente du code en production. Source : dépôt Anarki (dossier § 2.3, point d'attention). → Vérifié : rien à changer.
- [ ] **F9** · étape « Les avis en J », 🔴 : double filtre (biais d'achat, biais de déclaration). Source : Hu, Pavlou, Zhang 2007 (dossier § 2.4). → Vérifié : rien à changer.
- [ ] **F10** · étape « Les avis en J », histoire : 2007, N. Hu, P. A. Pavlou, J. Zhang ; presque tous les produits Amazon en J ; « se vanter ou râler » ; expérience avec un disque : cloche, moyenne 3,12 contre 3,54 sur Amazon ; « petite expérience ». Source : document de travail 2007 (66 étudiant·es, 60 réponses ; dossier § 2.4). → Vérifié : rien à changer.
- [ ] **F11** · étape « Les faux avis », 🟡 : Boston, environ 16 % des avis de restaurants Yelp filtrés (filtre imparfait) ; réputation fragile → triche ; Amazon : environ 1 500 produits, moitié des avis supprimés en plus de 100 jours en moyenne, produits de mauvaise qualité. Source : Luca & Zervas 2016 ; INFORMS 2022 (dossier § 2.5). → Vérifié : « écartés par le filtre » (et non « faux ») respecte le point d'attention ; rien à changer.
- [ ] **F12** · étape « Les faux avis », 🟡 : 2022, autorités de 26 pays de l'UE, Islande et Norvège, 223 sites, 144 sans garantie suffisante. Source : Commission européenne, 20 janvier 2022 (dossier § 2.5). → Vérifié : rien à changer.
- [ ] **F13** · étape « Les faux avis », 🔴 : signaux de détection ; DGCCRF (2023) développe un outil d'IA d'analyse de texte. Source : réponse ministérielle, JO 1er août 2023 (dossier § 2.6). → Vérifié : rien à changer.
- [ ] **F14** · étape « Les faux avis », qui décide, UE : directive Omnibus 2019, appliquée depuis le 28 mai 2022 ; citations des points 23 *ter* et 23 *quater*. Source : directive (UE) 2019/2161 (dossier § 2.6). → Vérifié (citations conformes au dossier) : rien à changer ; en-tête « État au 17 octobre 2026 » corrigé le 29/11/2026 en « État au 29 novembre 2026 » (incohérent avec l'« état au 25 novembre » de la puce États-Unis).
- [ ] **F15** · étape « Les faux avis », qui décide, France : loi pour une République numérique (2016) ; selon le gouvernement (2023), deux ans de prison et 300 000 €, jusqu'à 10 % du chiffre d'affaires ; pratiques relevées par la DGCCRF. Source : réponse ministérielle 2023 (dossier § 2.6). → Corrigé le 29/11/2026 : peines de 2023 exactes, mais incomplètes depuis la loi n° 2024-420 du 10 mai 2024 (voir V1) : ajout « Une loi du 10 mai 2024 a alourdi ces peines quand la pratique passe par internet : jusqu'à cinq ans de prison et 750 000 euros d'amende, selon l'analyse du cabinet CMS ».
- [ ] **F16** · étape « Les faux avis », qui décide, États-Unis : règle FTC adoptée à l'unanimité en août 2024, en vigueur le 21 octobre 2024 ; lettres à dix entreprises (décembre 2025) ; 2026, accord TruHeight 750 000 dollars sans reconnaissance de faute ; plainte Premium Home Service en cours. Source : communiqués FTC 2024, 2025, 13 avril et 15 juillet 2026, 11 mai 2026 ; Covington 2026. → Vérifié le 29/11/2026 (recherche web : plainte du 11 mai 2026 toujours sans accord ni jugement) : « état au 29 novembre 2026 ».
- [ ] **F17** · étape « Les faux avis », mythe : « vérifié » veut souvent dire « a acheté » ; achats remboursés contre avis positifs. Source : aucune précise au dossier (la règle FTC vise les avis achetés). → Vérifié : formulé avec « souvent » ; rien à changer. → À trancher : ajouter une source sur les avis « achat vérifié » obtenus contre remboursement (He, Hollenbeck, Proserpio le décrivent, article non lu).
- [ ] **F18** · bilan : réflexes ; « En Europe, il doit expliquer comment il collecte et contrôle les avis, et préciser s'il vérifie que leurs auteur·rices ont acheté ». Source : directive Omnibus (dossier § 2.6). → Vérifié : rien à changer.
- [ ] **F19** · glossaire : `intervalle-de-confiance`. → Vérifié (définition cohérente avec l'animation) : rien à changer.
- [ ] **F20** · `<Sources>` : 16 sources. → Corrigé le 29/11/2026 : 17 sources (ajout CMS Francis Lefebvre, 2024).

## 2. Points de vigilance

- [ ] **V1** · étape « Les faux avis », qui décide, France : les peines (2 ans, 300 000 €) datent d'une réponse de 2023 ; le dossier signalait une source évoquant 5 ans et 750 000 € « pour les infractions en ligne » (non vérifié). Vérifié le 29/11/2026 : la loi n° 2024-420 du 10 mai 2024 a ajouté à l'article L. 132-2 du Code de la consommation une aggravation en ligne (5 ans, 750 000 €, 3,75 M€ pour une personne morale), applicable depuis le 12 mai 2024 (CMS Francis Lefebvre, 28 mai 2024, lu). → Corrigé le 29/11/2026 : voir F15. → À trancher : une seule source lue (cabinet d'avocats) ; Légifrance et la fiche DGCCRF renvoient 403 ; Vie publique écrirait « 75 000 euros » (vu en résumé seulement). Lire le texte consolidé sur Légifrance avant validation.
- [ ] **V2** · animation `Intervalle`, repli : « Avec 100 avis positifs sur 101… au moins 95 % » : la borne basse vaut 94,6 % (le dossier arrondit à 0,95). → Corrigé le 29/11/2026 : « au moins 94 % ».
- [ ] **V3** · étape « Les faux avis » : incohérence de dates (« État au 17 octobre 2026 » en tête d'encart, « état au 25 novembre 2026 » dans une puce). → Corrigé le 29/11/2026 : les deux à « 29 novembre 2026 » après revérification (V1, F16).
- [ ] **V4** · `docs/SOURCES.md`, « Liens morts » : aucun lien d'archive (FAQ IMDb, communiqués FTC). → À trancher : non traité dans cette passe.

## 3. Simplifications à valider

- [ ] **S1** · étape « La moyenne trompe » : Wilson appliqué à « positif = 4 ou 5 étoiles » : on jette l'information des notes 1-3. Choix dit au 🔴 (« le choix… du seuil « positif »… reste une décision humaine »). → Vérifié : rien à changer.
- [ ] **S2** · étape « Ce qui est frais » : les votes inventés suivent une courbe 8 × élan × (1 − e^(−âge/8)) ; votes négatifs absents (Reddit soustrait les votes contre). Acceptable ; annoncé (« Publications et votes inventés »). → Vérifié : rien à changer.
- [ ] **S3** · étape « Les avis en J » : opinions en cloche approchée par la somme de trois tirages ; probabilités d'achat (logistique) et d'écriture (quadratique) inventées. Annoncé (« Simulation : 5 000 opinions inventées »). → Vérifié : rien à changer.
- [ ] **S4** · bilan : « Une note n'est pas une mesure de qualité » : formulation forte mais expliquée (« c'est le résultat d'un calcul, appliqué à des avis écrits par certaines personnes »). → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Palmares` (étape 0) : 7 produits, 4 tris, curseur m (0-100) pour le tri bayésien, C = moyenne du site. Recalculé : par moyenne, la lampe (2 avis) 1ʳᵉ ; par nombre, gourde puis parapluie (le plus décevant) ; bayésien m = 10, casque 1ᵉʳ, lampe 4ᵉ ; Wilson, casque 1ᵉʳ, lampe 6ᵉ. Bouton « 30 faux avis » : la montre monte dans les quatre tris (7ᵉ → 5ᵉ, 5ᵉ → 4ᵉ, 7ᵉ → 5ᵉ, 7ᵉ → 4ᵉ), comme le dit la légende. Repli : chiffres exacts (casque 4,45 ≈ 4,5 sur 300 avis ; 34 %). → Vérifié : rien à changer.
- [ ] **A2** · `Intervalle` (étape 1) : curseurs 0-200, intervalle de Wilson à 95 % ; exemples 2/2, 100/101, 12/20, 120/200. Légendes selon n et la largeur. Repli : voir V2. → Corrigé le 29/11/2026 : voir V2.
- [ ] **A3** · `Tendance` (étape 2) : 8 publications sur 48 h, trois tris. Recalculé : par total, la photo de chat (heure 0) reste en tête de 1 h à 48 h ; à 24 h, Reddit et HN mettent en tête la grenouille (4 h, 110 votes) ; la phrase HN « 2 heures avec 50 votes devant un jour avec 400 votes » est juste (1,86 contre 0,34). → Vérifié : rien à changer.
- [ ] **A4** · `AvisJ` (étape 3) : 5 000 opinions (graine 3) ; sans biais, publiés ≈ cloche (moyenne 3,15 contre 3,25) ; biais d'achat seul : glissement vers le haut (3,62) ; biais de déclaration seul : 3 étoiles quasi absentes (10 sur 571) ; les deux : J (50, 47, 11, 132, 486), moyenne 4,32 contre 3,27. Légendes et repli cohérents. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'classer-notes': '<date>'` dans `src/data/relecture.ts`.
