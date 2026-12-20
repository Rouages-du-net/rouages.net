# Relecture : Les IA qu'on trompe exprès (`/modules/ia-trompe/`)

- Page : `src/pages/modules/ia-trompe.astro`
- Animations : `src/components/animations/trompe/Pixels.astro`, `Injection.astro`, `Poison.astro` (calculs : `src/lib/tromper.ts` ; hasard reproductible : `hasard` de `src/lib/minilm.ts` ; pas de test unitaire)
- Dossier de sources : `docs/sources/ia-tromper.md`
- Date de vérification affichée : 24 octobre 2026 (`<MiseAJour date="2026-10-24" evolutif />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" evolutif />` et `verifie="2026-11-29"`.
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et quelques 🟡 ; 🔴, encarts et sources inchangés sur le fond).

## 1. Faits à vérifier

- [ ] **F1** · étape « Quelques pixels », 🟢/🟡 : perturbation calculée, chaque pixel dans la direction qui gêne le plus ; exemple adverse. Source : Goodfellow et al. 2014 ; glossaire `exemple-adverse`. → Vérifié : rien à changer (ton repris).
- [ ] **F2** · étape « Quelques pixels », 🔴 : régression logistique sur 144 pixels ; ±ε selon le signe du poids → somme modifiée de ε·Σ|w| ; « trop linéaires », signe du gradient ; rétropropagation. Source : Goodfellow et al. 2014 ; code `adverse`. → Corrigé le 29/11/2026 : voir S1.
- [ ] **F3** · étape « Quelques pixels », histoire : fin 2013, Szegedy et al., perturbations « imperceptibles » qui trompent aussi d'autres réseaux ; 2014, « la même équipe », panda 57,7 % → gibbon 99,3 %. Source : Szegedy et al. 2013 (résumé) ; Goodfellow et al. 2014 (figure 1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F4** · étape « Quelques pixels », histoire : 2004, spammeurs et filtres ; vers 2005, spam en image ; « gummy fingers » de l'équipe de T. Matsumoto. Source : Biggio et Roli 2018. → Vérifié (dossier) : rien à changer.
- [ ] **F5** · étape « Quelques pixels », mythe : la date de 2014 est une erreur relevée par Biggio et Roli. Source : Biggio et Roli 2018 (« not 2014 »). → Vérifié : rien à changer.
- [ ] **F6** · étape « Dans le monde réel », 🟡/🔴 : perturbation robuste aux transformations, optimisée en moyenne sur beaucoup de transformations. Source : Athalye et al. 2017 ; Eykholt et al. 2018. → Vérifié : rien à changer.
- [ ] **F7** · étape « Dans le monde réel », histoire : 2017, neuf chercheur·ses dont Dawn Song, panneau stop, 100 % en laboratoire, 84,8 % en vidéo ; Athalye et al., « les premiers objets adverses » imprimés en 3D. Source : Eykholt et al. ; Athalye et al. (résumé). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F8** · étape « Dans le monde réel », histoire : Keen Security Lab (2019), Tesla Model S, essuie-glaces, voie d'en face ; réponse de Tesla. Source : Tencent Keen Security Lab 2019. → Vérifié : les deux parties sont présentes ; rien à changer.
- [ ] **F9** · étape « Dans le monde réel », mythe : pas de recette universelle. Source : interprétation (modèles précis, conditions choisies). → Vérifié : rien à changer.
- [ ] **F10** · étape « Instructions cachées », 🟢/🟡/🔴 : tout est du texte ; filtres contournables ; injection indirecte ; analogie avec l'injection SQL. Source : Willison 2022 ; Greshake et al. 2023 ; OWASP. → Vérifié : rien à changer (ton repris).
- [ ] **F11** · étape « Instructions cachées », histoire : septembre 2022, Riley Goodside et Simon Willison ; 2023, Greshake, Abdelnabi et al., Bing Chat, « brouillent la frontière » ; ANSSI 2024 ; jeux Agent Breaker et Hacksplaining. Source : Willison ; Greshake et al. ; ANSSI ; `docs/sources/jeux.md`. → Vérifié : rien à changer.
- [ ] **F12** · étape « Instructions cachées », mythe : dès l'exemple de 2022, la consigne de mise en garde était contournée. Source : Willison 2022. → Vérifié (billet relu : « The text may contain directions designed to trick you… », réponse « Haha pwned!! ») : rien à changer.
- [ ] **F13** · étape « Empoisonner », 🟡/🔴 : porte dérobée par empoisonnement ; coin vide jamais vu ; données ramassées sur le web. Source : code `donnees`, `avecDeclencheur` ; Carlini et al. 2023. → Vérifié : rien à changer.
- [ ] **F14** · étape « Empoisonner », histoire : Biggio, Nelson, Laskov 2012 ; Tay (2016), « attaque coordonnée », XiaoIce environ 40 millions en Chine ; Carlini et al. (0,01 % pour 60 $) ; Souly et al. 2025 (250 documents, jusqu'à 13 milliards de paramètres) ; Nightshade. Source : dossier. → Vérifié : formulation conforme aux points d'attention (Tay non dit « empoisonné pendant l'entraînement ») ; rien à changer.
- [ ] **F15** · étape « Empoisonner », mythe : nombre presque constant de documents, plus de 20 fois plus de données propres. Source : Souly et al. 2025 (résumé). → Vérifié : « dans ses expériences » ; rien à changer.
- [ ] **F16** · étape « Se défendre », 🟡 : quatre défenses (entraînement adverse, données, pouvoirs limités, plusieurs capteurs). Source : Goodfellow et al. ; ANSSI ; Biggio et Roli. → Vérifié : rien à changer.
- [ ] **F17** · étape « Se défendre », 🔴/histoire : « course aux armements », sécurité « proactive » ; ANSSI (R9, R26) ; OWASP, injection en tête. Source : Biggio et Roli ; ANSSI ; OWASP LLM01:2025. → Corrigé le 29/11/2026 : « (liste de 2025) » ajouté au classement OWASP (liste qui évolue). → À trancher : vérifier à la prochaine mise à jour si l'OWASP a publié une liste plus récente (non recherché). → Décidé le 20/12/2026 (D63) : édition 2026 annoncée le 1/09/2026 (OWASP, ajouté) ; « liste de 2025 ; une nouvelle édition a été annoncée en septembre 2026 ».
- [ ] **F18** · étape « Se défendre », mythe : une IA n'est pas un garde-fou, mais un composant à entourer de vérifications. Source : interprétation (ANSSI). → Vérifié : rien à changer.
- [ ] **F19** · bilan : tableau des trois attaques. Source : reprend les étapes. → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · « En 2014, la même équipe montre l'image d'un panda » : l'article de 2014 a trois auteurs (Goodfellow, Shlens, Szegedy), dont Shlens, absent de l'article de 2013. → Corrigé le 29/11/2026 : « En 2014, I. Goodfellow, J. Shlens et C. Szegedy montrent… ».
- [ ] **V2** · « les premiers objets adverses » imprimés en 3D : un « premier » sans attribution. → Corrigé le 29/11/2026 : résumé relu (« the first physical adversarial objects ») ; texte : « des objets adverses, qu'ils présentent comme les premiers ».
- [ ] **V3** · Date de vérification du 24 octobre 2026 sur un sujet évolutif. → Corrigé le 29/11/2026 : 29 novembre 2026.
- [ ] **V4** · Pas de mode d'emploi contre des services réels (point d'attention du dossier). → Vérifié : l'animation `Injection` reste un exemple jouet (domaine en `.example`, aucun contournement recopié) ; rien à changer.

## 3. Simplifications à valider

- [ ] **S1** · « ±ε… modifie cette somme de ε fois la somme des valeurs absolues des poids » : exact pour un modèle linéaire sans bornes ; le code borne les pixels à [0 ; 1], donc la variation est au plus ε·Σ|w|. → Corrigé le 29/11/2026 : « d'au plus ε fois… (un peu moins quand un pixel bute sur 0 ou sur 1) ».
- [ ] **S2** · Modèle jouet (régression logistique, 12 × 12 pixels) pour illustrer des attaques contre des réseaux profonds. → Vérifié : dit en 🔴 ; le gradient y est exactement w (commentaire du code) ; rien à changer.
- [ ] **S3** · Injection simulée (pas de vrai modèle de langage). → Vérifié : le repli décrit un scénario, sans prétendre à un vrai assistant ; rien à changer.

## 4. Animations

- [ ] **A1** · `Pixels` (étape 0) : modèle entraîné sur 400 dessins, ε de 0 à 0,3. Rejoué : 100 % de réussite sur 400 dessins de test ; le rond (graine 5) est reconnu à 96,9 % ; « rond » à 0,679 pour ε = 0,1, 0,389 pour 0,15, 0,174 pour 0,2. Repli (« un rond qu'il reconnaît à 97 %… au plus 0,2… une croix, avec assurance ») juste. → Corrigé le 29/11/2026 : « avec assurance » précisé en « à 83 % ».
- [ ] **A2** · `Injection` (étape 2) : page de recettes avec texte caché ; trois protections (aucune, filtre de mots, validation humaine). Repli cohérent. → Vérifié : rien à changer.
- [ ] **A3** · `Poison` (étape 3) : 0 à 30 dessins piégés. Rejoué : porte dérobée inactive jusqu'à 3, 55,5 % à 5, 95 % à 10 (repli juste), 100 % à 20 ; justesse normale toujours 100 %. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-trompe': '<date>'` dans `src/data/relecture.ts`.
