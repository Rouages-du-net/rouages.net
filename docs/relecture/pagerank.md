# Relecture : PageRank : les liens comme des votes (`/modules/pagerank/`)

- Page : `src/pages/modules/pagerank.astro`
- Animations : `src/components/animations/pagerank/Reseau.astro`, `Surfeur.astro`, `Ferme.astro` (styles : `styles-reseau.css` ; calculs : `src/lib/pagerank.ts`)
- Dossier de sources : `docs/sources/recommander-sans-ia.md` (thème 3 et « Relecture du module PageRank (29 novembre 2026) ») ; mises à jour : `docs/sources/mises-a-jour-2026-11-25.md`
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif="procédures de concurrence contre Google" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif="procédures de concurrence contre Google" />` et `verifie="2026-11-29"` ; « État au 29 novembre 2026 » en tête de l'encart « Qui décide ? » de l'étape 4.
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô et niveaux 🟢 ; faits et sources inchangés hors corrections notées ci-dessous).

## 1. Faits à vérifier

- [ ] **F1** · étape « Un lien, une voix ? », 🟢 et 🟡 : un lien comme une recommandation ; importance partagée entre les liens sortants ; calcul par approximations successives. Source : Brin et Page (1998). → Vérifié : rien à changer.
- [ ] **F2** · étape « Un lien, une voix ? », 🔴 : PR(A) = (1 − d)/N + d · Σ PR(T)/C(T), d = 0,85 ; méthode de la puissance, « une quarantaine de passages » ; quelques heures pour 26 millions de pages (1998). Sources : Brin et Page (« for 26 million web pages can be computed in a few hours », dossier) ; `src/lib/pagerank.ts`. → Vérifié (36 itérations jusqu'à un écart de 10⁻⁹, recalculé) : rien à changer.
- [ ] **F3** · étape « Un lien, une voix ? », histoire : avril 1998, Brin et Page à Brisbane ; inspiration des citations ; brevet au nom de Stanford, délivré en 2001, expiré en 2018 ; annexe sur la publicité (« biaisés en faveur des annonceurs »). Sources : Brin et Page, brevet US 6 285 999 (dossier : dépôt 1998-01-09, délivrance 2001-09-04, « Expired - Lifetime »). → Vérifié : rien à changer.
- [ ] **F4** · étape « Un lien, une voix ? », mythe : deux liens de pages très citées valent plus que dix de pages non citées. Source : définition. → Vérifié : rien à changer.
- [ ] **F5** · étape « Le surfeur aléatoire », 🟡 : PageRank = probabilité de trouver le surfeur sur la page ; sauts au hasard ; 85 fois sur 100. Source : Brin et Page. → Vérifié : rien à changer.
- [ ] **F6** · étape « Le surfeur aléatoire », 🔴 : chaîne de Markov, distribution stationnaire ; formule publiée avec (1 − d), somme égale à N ; version corrigée ; pages sans lien sortant. Source : Brin et Page, dossier. → Vérifié : rien à changer.
- [ ] **F7** · étape « Le surfeur aléatoire », histoire : Geller (1978), marche au hasard des poids d'influence ; Kleinberg (HITS) le rappelle et décrit Brin-Page avec un « saut au hasard ». Source : Kleinberg, *Authoritative Sources* (dossier). → Vérifié : rien à changer.
- [ ] **F8** · étape « Les fermes de liens », 🟡 et 🔴 : fermes de liens ; règles, détection, sources fiables ; TrustRank (vecteur de départ, 178 sites évalués). Source : Gyöngyi, Garcia-Molina, Pedersen (2004). → Vérifié (dossier) : rien à changer.
- [ ] **F9** · étape « Les fermes de liens », histoire : TrustRank 2004, ≈ 1 000 sites d'AltaVista, 13,5 % de spam ; `rel="nofollow"` (janvier 2005, Google, MSN Search, Yahoo!) ; « indice » depuis 2019-2020, `sponsored` et `ugc`. Sources : TrustRank, Google (2005), Google Search Central (2019). → Vérifié : rien à changer.
- [ ] **F10** · étape « Les fermes de liens », qui décide : règles anti-spam de Google (mises à jour en août 2026) ; liens payés admis s'ils sont marqués ; Google écrit, applique et sanctionne. Source : Spam Policies for Google Web Search. → Vérifié (dossier) : rien à changer.
- [ ] **F11** · étape « Bien avant Google », tableau : Katz (1953), Garfield (1955, puis facteur d'impact avec Sher), Spärck Jones (1972, IDF), Pinski et Narin (1976), Robin Li (1996, IDD, RankDex ; Baidu 2000), Kleinberg (1997-1998, Cornell, détachement chez IBM), Brin et Page (1998). Sources : Garfield 1955 et 2006, Spärck Jones 1972, brevet US 5 920 859, EBSCO, Kleinberg (dossier § 3.3). → Vérifié : rien à changer.
- [ ] **F12** · étape « Bien avant Google », 🟡 et 🔴 : différences RankDex / HITS / PageRank ; le brevet PageRank cite Garfield, Pinski et Narin, Katz, Kleinberg ; moteur de 1998 = PageRank + texte. Sources : brevets, Kleinberg, Brin et Page. → Vérifié : rien à changer.
- [ ] **F13** · étape « Bien avant Google », histoire : Garfield et le facteur d'impact ; Kleinberg le juge « trop grossier ». Sources : Garfield 2006, Kleinberg. → Vérifié : rien à changer.
- [ ] **F14** · étape « Bien avant Google », mythe : l'idée vient de l'analyse des citations ; équipes américaines et chinoise. → Vérifié : rien à changer.
- [ ] **F15** · étape « Un classement, des milliards », 🟡 et 🔴 : procédures sur les contrats par défaut et l'auto-préférence ; DMA. → Vérifié : rien à changer.
- [ ] **F16** · étape « Un classement, des milliards », qui décide, États-Unis : août 2024 (« Google est un monopole ») ; septembre 2025 (remèdes) ; appels, pas de décision « au 25 novembre 2026 » ; affaire ad tech (septembre 2026, pas de vente d'AdX, six ans de règles). Sources : DOJ, mémoires D.C. Cir. n° 26-5023, Al Jazeera, DOJ (voir V1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F17** · étape « Un classement, des milliards », qui décide, UE : Google Shopping (CJUE, septembre 2024, 2,4 milliards) ; DMA (23 juillet 2026, 460 + 430 millions) ; AdSense (annulation en 2024, conclusions de l'avocate générale le 12 novembre 2026). Sources : CJUE 135/24, Commission IP/26/1670, CJUE 164/26 (voir V2). → Corrigé le 29/11/2026 : voir V2 (doublon de source).
- [ ] **F18** · étape « Un classement, des milliards », qui décide, Japon (avril 2025) et Royaume-Uni (CMA, juin 2026, application en décembre 2026). Sources : JFTC, CMA. → Vérifié : rien à changer ; à revoir après l'entrée en application de décembre 2026 (voir V3).
- [ ] **F19** · bilan « Et aujourd'hui ? » : PageRank toujours parmi les « systèmes de classement principaux », « a beaucoup évolué » ; poids des liens non public. Source : A Guide to Google Search Ranking Systems. → Vérifié : rien à changer.
- [ ] **F20** · glossaire : `chaine-de-markov`. → Vérifié : définition juste ; rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape 4, qui décide : état daté du 25 novembre 2026 ; un arrêt d'appel aurait pu tomber. → Corrigé le 29/11/2026 : recherche de presse du jour : aucune décision de la cour d'appel du circuit de D.C. (mémoires échangés jusqu'au 21 octobre 2026) ; texte inchangé, « état au 29 novembre 2026 » et « au 29 novembre 2026, la cour d'appel n'a pas encore statué ».
- [ ] **V2** · `<Sources>` : le communiqué IP/26/1670 de la Commission figurait deux fois (deux titres, même URL). → Corrigé le 29/11/2026 : une seule entrée (« amendes de 460 et 430 millions d'euros (890 millions au total) au titre du DMA »).
- [ ] **V3** · étape 4, Royaume-Uni : « l'obligation s'applique six mois plus tard, en décembre 2026 » : échéance très proche. → À trancher : à réécrire au passé après décembre 2026 (vérifier l'entrée en application sur le site de la CMA). → Décidé le 20/12/2026 (D58) : avis lu : obligation en vigueur depuis le 17/12/2026 (six mois après l'avis du 17/06/2026) ; phrase réécrite au présent.
- [ ] **V4** · animation `Ferme`, repli : « avec quelques dizaines de pages, elle passe devant la mairie et le journal ». Recalcul (`src/lib/pagerank.ts`) : dès 5 pages, la boutique (0,125) passe devant la mairie et le journal (0,124). → Corrigé le 29/11/2026 : « dès cinq pages, elle passe devant la mairie et le journal ».
- [ ] **V5** · `docs/SOURCES.md`, « Liens morts » : aucune entrée de `<Sources>` n'a de lien d'archive. → À trancher : non ajoutés. → Liens d'archive ajoutés le 1/12/2026 (`scripts/sources/archiver.py`) pour toutes les sources qu'a capturées la Wayback Machine.

## 3. Simplifications à valider

- [ ] **S1** · étape « Un lien, une voix ? », 🟢 : « un lien, c'est comme une recommandation ». Réalité : beaucoup de liens sont neutres ou critiques ; le bilan pose la question (« un lien est-il vraiment un vote ? »). → Vérifié : rien à changer.
- [ ] **S2** · animations : petit web de sept pages inventées, sans pages pendantes. La note le dit. → Vérifié : rien à changer.
- [ ] **S3** · animation `Ferme` : TrustRank réduit à « repartir du wiki et de la mairie ». Réalité : l'article de 2004 choisit et pondère 178 sites et propage la confiance avec amortissement ; le 🔴 l'explique. → Vérifié : rien à changer.
- [ ] **R92-1** · Sources : les deux entrées « mémoire du gouvernement » (D.C. Cir. n° 26-5023) sont fusionnées. Ce sont deux versions du même mémoire (« Response Brief and Opening Brief on Cross-Appeal for the United States », déposé le 28 juillet 2026, puis sa version finale du 21 octobre 2026 ; `recommander-sans-ia.md` n° 45, `mises-a-jour-2026-11-25.md`). Vérifié le 18 décembre 2026 : les deux adresses du DOJ (`media/1454586` et `media/1470911`) servent aujourd'hui le même PDF, « Final Response Brief… », Document #2199506, déposé le 21/10/2026, 173 pages, texte identique. Entrée gardée : `media/1454586` et son archive du 8 octobre 2026 (version de juillet, non rouverte : Wayback injoignable ce jour), titre « (déposé le 28 juillet 2026, version finale du 21 octobre 2026) » ; entrée `media/1470911` retirée → à relire

## 4. Animations

- [ ] **A1** · `Reseau` (étape 0) : sept pages, liens modifiables, taille selon liens reçus ou PageRank. Repli recalculé : wiki 0,244, forum 0,177, journal et mairie 0,158, club 0,095, blog 0,086, boutique 0,083 : juste. → Vérifié : rien à changer.
- [ ] **A2** · `Surfeur` (étape 1) : marche au hasard comparée au PageRank. Repli : 85 % / 15 %, cohérent. → Vérifié : rien à changer.
- [ ] **A3** · `Ferme` (étape 2) : curseur de 0 à 60 pages, case « sites de confiance ». → Corrigé le 29/11/2026 : voir V4.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'pagerank': '<date>'` dans `src/data/relecture.ts`.
