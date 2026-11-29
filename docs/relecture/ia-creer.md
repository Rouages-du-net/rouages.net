# Relecture : Les IA qui créent (`/modules/ia-creer/`)

- Page : `src/pages/modules/ia-creer.astro`
- Animations : `src/components/animations/creer/Diffusion2D.astro`, `DiffusionImage.astro`, `Melodie.astro` (calculs et données : `src/lib/creer.ts` ; formes : `src/lib/voir.ts` ; hasard : `src/lib/minilm.ts`)
- Dossier de sources : `docs/sources/ia-creer.md` (état des procès au 16 octobre 2026) et `docs/sources/mises-a-jour-2026-11-25.md` (§ 1, état au 25 novembre 2026)
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif="procès en cours, règles européennes" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui (« état au 25 novembre 2026 » dans le tableau et la ligne *NYT*) → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" … />`, `verifie="2026-11-29"`, « état au 29 novembre 2026 » (voir V1).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡 ; faits et sources inchangés).

## 1. Faits à vérifier

- [ ] **F1** · étape « Du bruit à la forme », 🟢 et 🟡 : partir du bruit, l'enlever pas à pas ; à l'entraînement, abîmer les exemples et apprendre à les retrouver. Source : Sohl-Dickstein et al. 2015 ; Ho et al. 2020 (dossier § 1). → Vérifié : rien à changer.
- [ ] **F2** · étape « Du bruit à la forme », 🔴 : x_t = √ᾱ_t · x₀ + √(1 − ᾱ_t) · ε ; débruiteur idéal pour 160 exemples (moyenne pondérée) ; DDIM en 40 pas. Source : code `src/lib/creer.ts` (`bruiter`, `debruiter`, `remonter`, `ETAPES = 40`, `etoile(…, 160)`). → Vérifié (code relu : poids ∝ exp(−‖x_t − √ᾱ_t·e‖² / 2(1 − ᾱ_t)), pas DDIM déterministe ; ᾱ₄₀ ≈ 0,004) : rien à changer.
- [ ] **F3** · étape « Du bruit à la forme », histoire : Georg Nees (Stuttgart, février 1965), Frieder Nake, A. Michael Noll ; Vera Molnár dès 1968 ; Lillian Schwartz, *Pixillation* (1970) ; AARON, « le plus ancien programme d'IA consacré à l'art » selon le Whitney. Source : DAM ; Centre Pompidou ; Boston Globe ; Whitney (dossier § 2). → Vérifié : attributions prudentes ; rien à changer.
- [ ] **F4** · étape « Du bruit à la forme », histoire : GAN (2014, Montréal) ; diffusion proposée en 2015, performante en 2019-2020 ; diffusion latente (2022, Munich, Runway), Stability AI, LAION. Source : arXiv 1406.2661, 1503.03585, 1907.05600, 2006.11239, 2112.10752 ; dépôt CompVis. → Vérifié : rien à changer.
- [ ] **F5** · étape « Du bruit à la forme », mythes : le modèle ne découpe pas d'images, mais peut en retenir. Source : Carlini et al. 2023. → Vérifié : rien à changer.
- [ ] **F6** · étape « Une image qui sort du bruit », 🟡 et 🔴 : mémoire parfaite → copie ; généralisation ; condition par le texte, guidage, espace latent. Source : Rombach et al. ; code. → Vérifié : rien à changer.
- [ ] **F7** · étape « Une image qui sort du bruit », histoire : Carlini et al. (175 millions d'images, 109 copies presque identiques, images répétées des centaines de fois) ; Somepalli et al. (environ 2 %). Source : dossier § 3 (94 extractions au sens strict, 109 après inspection ; 1,88 %). → Vérifié : rien à changer.
- [ ] **F8** · étape « Une image qui sort du bruit », histoire : LAION-5B (2022, 5,85 milliards de liens) ; rapport de Stanford fin 2023 ; retrait, puis Re-LAION en 2024. Source : Schuhmann et al. ; Thiel 2023 ; LAION (dossier § 4). → Vérifié : rien à changer.
- [ ] **F9** · étape « Composer une mélodie », 🟢, 🟡 et 🔴 : trois comptines, chaîne de Markov d'ordre 2 sur (hauteur, durée), température (comptes à la puissance 1/T), plus longue sous-suite commune. Source : code `Melodiste`, `plusLongueCopie`. → Vérifié (voir A3 et V3).
- [ ] **F10** · étape « Composer une mélodie », histoire : *Illiac Suite* (1957, Hiller et Isaacson, « l'une des toutes premières ») ; EMI de David Cope (1981). Source : University at Buffalo ; UC In Memoriam (dossier § 8). → Vérifié : rien à changer.
- [ ] **F11** · étape « Composer une mélodie », histoire : plaintes de juin 2024 contre Suno et Udio ; accords Universal–Udio, Warner–Udio, Warner–Suno ; nouvelle plainte de Universal et Sony contre Suno (septembre 2026) ; GEMA contre Suno (Munich, juillet 2026) ; SACEM depuis octobre 2023. Source : Music Business Worldwide ; LG München I, communiqué 16/2026 ; ZDFheute ; Assemblée nationale (dossier § 8). → Vérifié : rien à changer.
- [ ] **F12** · étape « À qui appartient l'œuvre ? », 🟢 et 🟡 : la plupart des pays réservent le droit d'auteur aux créations humaines ; deux questions (sorties, entraînement). Source : Copyright Office 2025 ; Thaler ; CSPLA 2026. → Vérifié : rien à changer.
- [ ] **F13** · étape « À qui appartient l'œuvre ? », 🔴 : directive 2019/790, art. 4, opposition « lisible par machine » ; cour d'appel de Hambourg sur les conditions d'utilisation. Source : directive ; OLG Hamburg, 10 décembre 2025 (dossier § 5). → Vérifié : rien à changer.
- [ ] **F14** · étape « À qui appartient l'œuvre ? », histoire : *Portrait d'Edmond de Belamy*, 432 500 dollars, octobre 2018 ; code de Robbie Barrat. Source : Hyperallergic ; Smithsonian. → Vérifié : rien à changer.
- [ ] **F15** · étape « À qui appartient l'œuvre ? », histoire : Karla Ortiz (« sans consentement, crédit ni rémunération ») ; Glaze et Nightshade ; contournements ; Sougwen Chung, Linda Dounia Rebeiz, Stephanie Dinkins. Source : dossier § 9. → Vérifié : rien à changer.
- [ ] **F16** · tableau des affaires : Thaler (appel de mars 2025 ; certiorari refusé le 2 mars 2026). Source : SCOTUSblog (dossier § 5). → Vérifié : rien à changer.
- [ ] **F17** · tableau des affaires : Getty contre Stability AI (novembre 2025 ; appel entendu en novembre 2026 ; décision en 2027). Source : jugement [2025] EWHC 2863 (Ch) ; BCLP (mises à jour du 25 novembre, § 1.1). → Vérifié : rien à changer.
- [ ] **F18** · tableau des affaires : Kneschke contre LAION (Hambourg, décembre 2025 ; BGH, audience de septembre 2026, décision le 17 décembre 2026). Source : DLA Piper ; Bundesgerichtshof, I ZR 281/25. → Vérifié : rien à changer (décision encore à venir au 29 novembre 2026).
- [ ] **F19** · tableau des affaires : GEMA contre OpenAI (Munich, novembre 2025 ; appel). Source : CMS ; Bayern.Recht (6 U 3662/25 e). → Vérifié : rien à changer.
- [ ] **F20** · tableau des affaires : artistes contre Stability AI et al. (audience repoussée à février 2027). Source : GovInfo ; ChatGPT Is Eating the World (dossier § 5 : jugements sommaires au 17 février 2027). → Vérifié : rien à changer.
- [ ] **F21** · tableau des affaires : *New York Times* contre OpenAI et Microsoft (demandes de jugement sans procès en septembre 2026 ; pas de décision ; avis du ministère de la Justice). Source : Merit AC News ; Yahoo Finance. → Vérifié (recherche du 29/11/2026 : aucune décision signalée ; MLex du 23 octobre 2026 décrit encore l'échange de mémoires) : « état au » mis à jour (V1).
- [ ] **F22** · tableau des affaires : Like Company contre Google, « première affaire sur l'IA générative devant la Cour de justice de l'UE » ; conclusions de l'avocat général du 3 novembre 2026. Source : Curia ; conclusions (Courthouse News, mises à jour du 25 novembre, § 1.8). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F23** · qui décide : Copyright Office (janvier 2025) ; rapport au CSPLA (juillet 2026, « création hybride ») ; obligations des fournisseurs de grands modèles depuis le 2 août 2025. Source : Copyright Office ; CSPLA ; règlement (UE) 2024/1689, art. 53 et 113. → Vérifié : rien à changer.
- [ ] **F24** · mythes : contenu en ligne ≠ libre de droits ; opposition possible en Europe. Source : directive 2019/790. → Vérifié : rien à changer.
- [ ] **F25** · bilan : C2PA (2021, Adobe, BBC, Microsoft…), SynthID, détecteurs peu fiables ; marquage obligatoire à partir du 2 août 2026 (2 décembre 2026 pour les systèmes déjà sur le marché) ; code de bonnes pratiques de juin 2026. Source : C2PA ; Google DeepMind ; Saberi et al. 2023 ; version consolidée du règlement (art. 50 et 113) ; Jones Day (dossier § 6-7). → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · tableau des affaires (légende et ligne *NYT*) : « état au 25 novembre 2026 ». → Corrigé le 29/11/2026 : « état au 29 novembre 2026 » ; aucune décision nouvelle trouvée entre le 25 et le 29 novembre (recherche sur *NYT* c. OpenAI ; décision de la BGH toujours annoncée pour le 17 décembre 2026).
- [ ] **V2** · ligne Like Company : « Première affaire sur l'IA générative devant la Cour de justice de l'UE » : formule « premier X » qui ne vient que d'une analyse interne (mises à jour du 25 novembre, § 1.8), pas d'une source citée. → Corrigé le 29/11/2026 : « Une affaire sur l'IA générative renvoyée par un tribunal hongrois devant la Cour de justice de l'UE » ; texte intégral des conclusions (Courthouse News, lu le 25 novembre) ajouté à `<Sources>`.
- [ ] **V3** · animation `Melodie` : légende pour une température basse : « Peu d'audace : la machine suit ses habitudes et recopie beaucoup. » Calcul refait sur 300 mélodies par réglage : plus longue copie moyenne de 12,2 notes à T = 0,3, 11,4 à T = 1, 11,0 à T = 3. L'effet existe mais est faible : sur les 38 paires de notes apprises, 28 n'ont qu'une suite possible et plusieurs des 10 autres ont des suites à égalité, où la température ne change rien. → Corrigé le 29/11/2026 : légende « Peu d'audace : elle suit encore plus ses habitudes. Ici, l'effet reste faible : avec trois comptines, la plupart des paires de notes n'ont qu'une suite possible. »

## 3. Simplifications à valider

- [ ] **S1** · animations de diffusion : pas de réseau, débruiteur idéal calculé sur les exemples ; « mémoire floue » obtenue en ajoutant une variance (`flou`). Le 🔴 et les commentaires le disent. → Vérifié : rien à changer.
- [ ] **S2** · étape « Composer une mélodie », 🟡 : « Les générateurs de musique actuels apprennent sur des millions de morceaux, et fabriquent directement le son. » Ordre de grandeur non chiffré dans le dossier. → Vérifié : formulation générale ; rien à changer.
- [ ] **S3** · bilan : trois familles d'outils de détection, limites résumées. → Vérifié : rien à changer.

## 4. Animations

- [ ] **A1** · `Diffusion2D` (étape 0) : 160 exemples en étoile, 40 points générés en 40 pas. Calcul refait (graines 2 et 3) : mémoire parfaite → 31 et 37 points sur 40 tombent sur un exemple (« presque chaque point ») ; mémoire « un peu floue » → 3 et 1 ; « floue » → 1 et 1. Pauses supprimées avec `mouvementReduit`. Repli cohérent. → Vérifié : rien à changer.
- [ ] **A2** · `DiffusionImage` (étape 1) : 24 exemples 16 × 16 (6 par forme) ; mémoire parfaite → écart 0,000 avec un exemple, pour les quatre formes (copie exacte, comme le dit le repli) ; mémoire floue → écart de 0,18 à 0,22 (image nouvelle). → Vérifié : rien à changer.
- [ ] **A3** · `Melodie` (étape 2) : trois airs du domaine public, notes vérifiées (*Au clair de la lune*, *Frère Jacques*, *Ah ! vous dirai-je, maman*) ; 28 notes générées ; copie la plus longue surlignée (7 à 17 notes selon la graine). Son seulement après un clic. À regarder : V3. → Corrigé le 29/11/2026 : légende (V3).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-creer': '<date>'` dans `src/data/relecture.ts`.
