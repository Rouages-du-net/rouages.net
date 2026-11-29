# Relecture : Les IA qui cherchent et optimisent (`/modules/ia-chercher/`)

- Page : `src/pages/modules/ia-chercher.astro`
- Animations : `src/components/animations/chercher/Itineraire.astro` (étapes 0 et 1), `Tournee.astro`, `Fourmis.astro`, `Evolution.astro` (calculs et données : `src/lib/chercher.ts` ; hasard : `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/ia-chercher.md`
- Date de vérification affichée : 16 octobre 2026 (`<MiseAJour date="2026-10-16" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non (records du voyageur de commerce relus sur le site de W. Cook : inchangés).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés).

## 1. Faits à vérifier

- [ ] **F1** · chapô : le GPS trouve un trajet en une fraction de seconde ; ces IA cherchent, elles n'apprennent pas. Source : Bast et al. 2015 (dossier § 3). → Vérifié : rien à changer.
- [ ] **F2** · étape « Le plus court chemin », 🟢 et 🟡 : Dijkstra avance en onde ; graphe, nœuds, arêtes, coûts ; sûr d'avoir le meilleur trajet en atteignant l'arrivée. Source : Dijkstra 1959 (métadonnées) ; code `chercher` (poids 0). → Vérifié : rien à changer.
- [ ] **F3** · étape « Le plus court chemin », 🔴 : file de priorité, coût de l'ordre de (A + N) log N, pas de coût négatif. Source : dossier § 1 (Schrijver : tas binaire postérieur, Johnson 1972). → Vérifié : rien à changer.
- [ ] **F4** · étape « Le plus court chemin », histoire : 1956, Centre mathématique d'Amsterdam, ARMAC, 64 villes, « une vingtaine de minutes », terrasse d'un café avec sa fiancée, publication en 1959, « Das Dijkstra'sche Verfahren ». Source : entretien OH 330 (Frana, 2001), cité mot pour mot dans le dossier § 1. → Vérifié : rien à changer (fiancée non nommée, comme le demande le dossier).
- [ ] **F5** · étape « Le plus court chemin », mythes : Leyzorek et al. 1957 ; Edward Moore (Bell Labs), appels téléphoniques. Source : Schrijver 2012. → Vérifié : « la même méthode ou des méthodes proches » couvre Moore (méthode de type Bellman-Ford) ; rien à changer.
- [ ] **F6** · étape « Chercher malin : A* », 🟢 : A* ajoute « la distance à vol d'oiseau qui reste ». Source : code (`manhattan`, en pâtés de maisons) ; 🔴 de la même étape (voir V2). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F7** · étape « Chercher malin : A* », 🟡 et 🔴 : heuristique admissible → optimalité ; f = g + h ; f = g + 5h, plus de garantie ; prétraitement des calculateurs réels. Source : Hart, Nilsson, Raphael 1968 ; dossier § 2-3 ; code. → Vérifié : rien à changer.
- [ ] **F8** · étape « Chercher malin : A* », histoire : SRI, Shakey (1966-1972), récit de Nilsson (Nilsson, Raphael, Hart), 1968, nom « A* », dérivés sur les rovers martiens selon l'IEEE. Source : Nilsson 2010 ; IEEE Milestones (« Field D* »). → Vérifié : rien à changer.
- [ ] **F9** · étape « Chercher malin : A* », mythes : les satellites ne donnent qu'une position ; Europe de l'Ouest, 18 millions de carrefours, Dijkstra ≈ 2 s, hiérarchies de contraction ≈ un dixième de milliseconde ; Hannah Bast, Dorothea Wagner, Peter Sanders. Source : GPS.gov ; Bast et al. (2,2 s ; 110 µs). → Vérifié : rien à changer.
- [ ] **F10** · étape « Trop de tournées », 🟢 : 8 hameaux, tout essayer ; 30, plus du tout. Source : calcul ((8 − 1)!/2 = 2 520 ; pour 30, ≈ 4,4 × 10³⁰). → Vérifié : rien à changer.
- [ ] **F11** · étape « Trop de tournées », 🔴 : (n − 1)!/2 tournées ; NP-difficile ; méthodes exactes pour des dizaines de milliers de villes ; « au plus proche » glouton, 2-opt recherche locale. Source : Cook ; Johnson 2012 ; code. → Vérifié : rien à changer.
- [ ] **F12** · étape « Trop de tournées », histoire : manuel de 1832 ; Menger 1930 (« problème du messager ») ; Julia Robinson 1949 (RAND) ; on ne sait pas qui a inventé le nom. Source : Schrijver ; Cook (dossier § 4). → Vérifié : rien à changer.
- [ ] **F13** · étape « Trop de tournées », histoire : 1954, Dantzig, Fulkerson, Johnson, 49 villes ; 1960, Land et Doig, séparation et évaluation ; 1980, Ailsa Land, première femme titulaire d'une chaire de RO au Royaume-Uni ; 1963, Caroline Karel et *branch and bound*. Source : Dantzig et al. 1954 ; Land et Doig 1960 ; LSE ; INFORMS ; Cook 2012. → Vérifié : la nuance « chaire » demandée par le dossier est là ; rien à changer.
- [ ] **F14** · étape « Trop de tournées », histoire : 1972, Karp « range le problème parmi les NP-difficiles » ; Concorde, 85 900 points en 2006 ; 81 998 bars de Corée du Sud en 2025. Source : Johnson 2012 ; Cook (voir V3). → Vérifié pour les records (site de W. Cook relu le 29/11/2026, pas de record plus récent) ; corrigé pour Karp (V3).
- [ ] **F15** · étape « Les fourmis », 🟢 et 🟡 : phéromone, évaporation, émergence ; 20 villes. Source : Dorigo et al. 2006 ; code `Fourmilliere`. → Vérifié : rien à changer.
- [ ] **F16** · étape « Les fourmis », 🔴 : Ant System, probabilité ∝ τ^α · (1/d)^β, α = 1, β = 3, évaporation ρ = 0,3, dépôt inversement proportionnel à la longueur. Source : Dorigo et al. 1996 (métadonnées) ; code (dépôt = moyenne / longueur). → Vérifié (code relu) : rien à changer.
- [ ] **F17** · étape « Les fourmis », histoire : ULB, Goss, Aron, Deneubourg, Pasteels, deux ponts (1989-1990) ; stigmergie de Grassé ; Dorigo, Maniezzo, Colorni, Ant System publié en 1996 ; Kennedy et Eberhart 1995 ; boids de Reynolds (1986), trois règles. Source : dossier § 6-7. → Vérifié : rien à changer (Reynolds : modèle de 1986, article SIGGRAPH de 1987).
- [ ] **F18** · étape « Évoluer », 🟢 et 🟡 : sac de 9 kg, 32 768 sacs, quelques centaines examinés. Source : code (`OBJETS_SAC`, 2¹⁵ = 32 768 ; 24 sacs × une douzaine de générations ≈ 300). → Vérifié : rien à changer.
- [ ] **F19** · étape « Évoluer », 🔴 : population 24, tournoi à deux, croisement en un point, mutation 5 %, élitisme de deux, pénalité de 50 points par kilo. Source : code `Evolution`. → Vérifié : rien à changer.
- [ ] **F20** · étape « Évoluer », histoire : Barricelli à Princeton dès 1953 ; Fraser 1957 ; Rechenberg et Schwefel, années 1960 ; Fogel ; Holland 1975. Source : Taylor, Dorin, Korb 2015 ; Bäck et al. 1997 (dossier § 5). → Vérifié (Taylor et al. relu le 29/11/2026 : « over the period 1953–1956 ») : rien à changer.
- [ ] **F21** · étape « Évoluer », histoire : ST5 lancés le 22 mars 2006, antenne évoluée, « premiers objets “évolués” envoyés dans l'espace » selon la NASA. Source : NASA (Carlisle ; Hornby et al.). → Vérifié : rien à changer.
- [ ] **F22** · étape « Évoluer », histoire : recuit simulé (Kirkpatrick, Gelatt, Vecchi 1983 ; Černý 1985) ; calcul de 1953 cosigné par Arianna Rosenbluth et Augusta Teller. Source : *Science* 1983 ; Metropolis et al. 1953. → Vérifié : « publié aussi par Černý », conforme au dossier ; rien à changer.
- [ ] **F23** · étape « Évoluer », mythes : Holland n'est pas l'inventeur unique ; les méthodes « nature » ne sont pas des garanties. Source : Bäck et al. → Vérifié : rien à changer.
- [ ] **F24** · bilan : UPS ORION, 55 000 chauffeurs, des dizaines de millions de litres par an (chiffres de l'entreprise) ; Parcoursup, adaptation de Gale et Shapley selon Claire Mathieu ; prix 2012 à Shapley et Roth. Source : INFORMS (10 millions de gallons ≈ 38 millions de litres) ; bulletin 1024 ; nobelprize.org. → Vérifié : « selon UPS » et « une adaptation », comme le demande le dossier ; rien à changer.

## 2. Points de vigilance

- [ ] **V1** · chapô (« parmi des millions possibles ») et 🟢 de l'étape 0 (« des millions de trajets possibles ») : ordre de grandeur non chiffré, plausible sur une vraie carte. → Vérifié : formulation d'image, sans chiffre précis ; rien à changer.
- [ ] **V2** · étape « Chercher malin : A* », 🟢 (« la distance à vol d'oiseau qui reste ») et légende d'`Itineraire` (« Son estimation (la distance à vol d'oiseau) ») : l'animation utilise la distance de Manhattan en pâtés de maisons, comme le dit le 🔴. « À vol d'oiseau » (en ligne droite) est le récit historique de Nilsson pour Shakey, pas le calcul de l'animation. → Corrigé le 29/11/2026 : 🟢 « une estimation : le nombre de pâtés de maisons qui restent, comme s'il n'y avait ni bâtiment ni bouchon » ; légende : « son estimation (les pâtés de maisons qui restent, sans obstacle) » ; commentaire de `chercher.ts` aligné.
- [ ] **V3** · étape « Trop de tournées », histoire : « En 1972, Richard Karp range le problème parmi les “NP-difficiles” ». Selon le dossier (Johnson 2012), Karp montre que 21 problèmes sont NP-complets, dont le circuit hamiltonien ; le voyageur de commerce, qui le généralise, est donc NP-difficile. → Corrigé le 29/11/2026 : « En 1972, Richard Karp montre qu'un problème voisin, le circuit hamiltonien, est NP-complet : le voyageur de commerce, qui le contient, est donc “NP-difficile”. »

## 3. Simplifications à valider

- [ ] **S1** · animation `Itineraire` : ville en grille, coûts de 1 ou 5 minutes par case, voisins dans quatre directions. → Vérifié : modèle annoncé tel quel ; rien à changer.
- [ ] **S2** · étape « Trop de tournées », 🟡 : « Personne ne connaît de méthode rapide qui garantisse la meilleure tournée pour un grand nombre de villes. » Exact (question P = NP ouverte) ; le mythe nuance. → Vérifié : rien à changer.
- [ ] **S3** · bilan, tableau « On peut optimiser… ou plutôt » : lignes emploi du temps et hôpital sans source (le dossier le signale). Ce sont des exemples de critères, pas des faits. → Vérifié : acceptable comme illustration ; rien à changer.
- [ ] **S4** · étape « Les fourmis », 🟡 : « D'autres méthodes imitent les vols d'oiseaux ou les bancs de poissons. » Les boids sont un modèle d'animation, l'essaim particulaire en dérive (dossier § 7) ; l'encart histoire le dit. → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Itineraire` (étapes 0 et 1) : calcul refait : Dijkstra 167 carrefours examinés sur 184, 27 minutes ; A* 34 carrefours, 27 minutes ; poids 5 : 22 carrefours, 81 minutes. Chiffres du repli exacts. Animation sautée avec `mouvementReduit`. À regarder : V2. → Corrigé le 29/11/2026 : légende A* (V2).
- [ ] **A2** · `Tournee` (étape 2) : 8 hameaux (graine 3) ; force brute 2 520 essais ; au plus proche 612 km, 2-opt 571 km = optimum 571 km. Tableau du nombre de tournées (5 à 30 villes) affiché aussi sans JavaScript, hameaux activables au clavier. → Vérifié : rien à changer.
- [ ] **A3** · `Fourmis` (étape 3) : 20 villes (graine 5), 12 fourmis (graine 7) ; écart à la référence 2-opt : 26 % à la 1ʳᵉ génération, 3,6 % à la 3ᵉ, 0 % dès la 5ᵉ. Le repli (« au bout de quelques générations… très bonne tournée ») est exact. → Vérifié : rien à changer.
- [ ] **A4** · `Evolution` (étape 4) : optimum exact 75 points, 9 kg (tente, sac de couchage, eau, nourriture, pull, trousse, carte, crème solaire) ; avec la graine 2 de l'animation, trouvé à la 12ᵉ génération (« une douzaine », exact) ; avec d'autres graines, 16 à 40 générations (la légende dit bien que rien ne le garantissait). Repli avec la liste des objets. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-chercher': '<date>'` dans `src/data/relecture.ts`.
