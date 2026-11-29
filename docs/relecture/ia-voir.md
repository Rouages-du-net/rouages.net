# Relecture : Les IA qui voient (`/modules/ia-voir/`)

- Page : `src/pages/modules/ia-voir.astro`
- Animations : `src/components/animations/voir/Pixels.astro`, `Convolution.astro`, `Formes.astro`, `Visages.astro` (calculs : `src/lib/voir.ts` ; hasard reproductible : `hasard` de `src/lib/minilm.ts` ; pas de test unitaire)
- Dossier de sources : `docs/sources/ia-voir.md`
- Date de vérification affichée : 25 novembre 2026 (`<MiseAJour date="2026-11-25" evolutif="règles sur la reconnaissance faciale et la vidéoprotection" />`, identique à `verifie` de `<Sources>`) ; évolutif : oui → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" … />` et `verifie="2026-11-29"` ; encart « Qui décide ? » à « État au 29 novembre 2026 ».
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et un 🟡 ; 🔴, encarts et sources inchangés sur le fond).

## 1. Faits à vérifier

- [ ] **F1** · étape « Des nombres », 🟢/🟡/🔴 : 0 à 255 ; trois nombres par pixel en couleur ; 12 millions de pixels = 36 millions de nombres ; tableau hauteur × largeur × canaux, 8 bits, normalisé. Source : W3C CSS Color 4 (0 à 255) ; calcul. → Vérifié : rien à changer (ton repris).
- [ ] **F2** · étape « Des nombres », histoire : 1957, National Bureau of Standards, Russell Kirsch, SEAC, photo de son fils, 176 × 176 = 30 976 pixels noir ou blanc ; regret du pixel carré. Source : NIST 2007 ; Kirsch 2010. → Vérifié (dossier § 1) : rien à changer ; le fils n'est pas nommé.
- [ ] **F3** · étape « Les filtres », 🟢/🟡/🔴 : convolution 3 × 3, même filtre partout ; formule ; noyaux de Sobel ; bord compté comme vide ; un réseau apprend ses noyaux. Source : code `convoluer`, `NOYAUX`. → Vérifié : formule et noyaux identiques au code (la formule écrite est une corrélation, comme le code et comme les réseaux convolutifs) ; rien à changer.
- [ ] **F4** · étape « Les filtres », histoire : Hubel et Wiesel, fin des années 1950, chat, plaque de verre, bord orienté ; Nobel 1981. Source : conférence Nobel de Hubel ; Fondation Nobel. → Vérifié (dossier § 2) : rien à changer.
- [ ] **F5** · étape « Le réseau », 🟡/🔴 : 4 filtres 3 × 3, ReLU, regroupement 2 × 2 (7 × 7), dense vers 4 sorties, softmax, entropie croisée, paquets de 20, moins de 900 paramètres. Source : code `ReseauConvolutif`, `Formes.astro`. → Vérifié : 828 paramètres, paquets de 20 (`Formes.astro`), entrée 16 × 16 → 14 × 14 → 7 × 7 ; rien à changer.
- [ ] **F6** · étape « Le réseau », histoire : Fukushima 1980 ; LeCun et al. 1989 (9 298 chiffres, Buffalo) ; LeNet-5 1998, chèques ; MNIST avec Corinna Cortes et Christopher Burges, 70 000 chiffres (Bureau du recensement, lycéens). Source : Fukushima 1980 ; LeCun 1989 ; LeCun et al. 1998 ; Google Research. → Vérifié (dossier § 5) : rien à changer.
- [ ] **F7** · étape « Le réseau », histoire : ImageNet 2009 (Fei-Fei Li, Mechanical Turk) ; AlexNet 2012, 1,2 million d'images, premiers filtres en bords orientés et taches de couleur ; Takeo Kanade. Source : Deng et al. 2009 ; Krizhevsky et al. 2012 ; Zeiler et Fergus ; Fondation Inamori. → Vérifié (dossier § 6) : rien à changer ; nombre de travailleur·ses de Mechanical Turk non chiffré (non vérifié, dossier).
- [ ] **F8** · étape « Le réseau », mythes : le « Summer Vision Project » (Papert, 1966) visait « une partie significative » ; l'IA ne voit pas comme nous. Source : AI Memo 100. → Vérifié : rien à changer.
- [ ] **F9** · étape « Les visages », 🟢 : taux d'erreur de trois logiciels commerciaux en 2018. Source : Gender Shades. → Corrigé le 29/11/2026 : voir V1.
- [ ] **F10** · étape « Les visages », 🟡 : écarts dus aux photos d'entraînement et de test, « surtout d'hommes à la peau claire ». Source : Gender Shades (79,6 % et 86,2 % de peaux claires dans IJB-A et Adience). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F11** · étape « Les visages », 🔴 : vérification (un contre un) et identification (un contre des millions) ; une moyenne de 95 % peut cacher 30 % d'erreurs pour un groupe. Source : NISTIR 8280 (distinction) ; exemple chiffré illustratif. → Vérifié : l'exemple est cohérent avec Gender Shades (IBM : 12,1 % en moyenne, 34,7 % pour un groupe) ; rien à changer.
- [ ] **F12** · étape « Les visages », histoire : Panoramic Research de Woody Bledsoe, Helen Chan Wolf, relevés à la main ; 1964, état de l'art dépassé ; financeurs probablement liés à la CIA selon Wired ; photos d'hommes blancs. Source : Bledsoe 1964 ; Wired 2020 ; CHM. → Vérifié (dossier § 4) : « selon une enquête du magazine Wired » ; rien à changer.
- [ ] **F13** · étape « Les visages », histoire : Gender Shades, 1 270 parlementaires de six pays ; audit de suivi de Raji et Buolamwini (sept mois) ; NIST 2019, 189 algorithmes, faux positifs « d'un facteur 10 à plus de 100 », certains sans écart mesurable ; Raesetje Sefala. Source : Gender Shades ; Raji et Buolamwini 2019 ; NISTIR 8280 ; Sefala et al. 2021. → Vérifié (dossier § 8 et 10) : rien à changer.
- [ ] **F14** · étape « Les visages », « Qui décide ? » : règlement IA, art. 5 depuis le 2 février 2025 (moissonnage, identification en temps réel par la police, exceptions). Source : règlement (UE) 2024/1689. → Corrigé le 29/11/2026 : « État au 29 novembre 2026 » (l'en-tête disait 16 octobre) ; aucune modification de l'art. 5 trouvée.
- [ ] **F15** · étape « Les visages », « Qui décide ? » : CNIL, 20 M€ contre Clearview AI (2022) ; loi JO 2024, huit événements, sans reconnaissance faciale ; reconduction validée en mars 2026 jusqu'au 31 décembre 2027 ; Conseil d'État, Nice, janvier 2026 ; CNIL, La Quadrature du Net, Conseil constitutionnel 2023. Source : CNIL ; décisions 2023-850 DC et 2026-902 DC ; Conseil d'État ; La Quadrature du Net. → Corrigé le 29/11/2026 : ajout : les propositions de loi qui voudraient élargir ces logiciels ne sont pas adoptées au 29 novembre 2026 (pages du Sénat relues, renvoi vers « Les IA qui surveillent ») ; source PPL n° 609 ajoutée.
- [ ] **F16** · étape « Les visages », mythe : l'Europe interdit certains usages, pas toute la reconnaissance faciale. Source : règlement (UE) 2024/1689, art. 5. → Vérifié : rien à changer.
- [ ] **F17** · bilan : tableau des usages (téléphone, courrier et chèques, plantes, imagerie médicale, caméras). Source : LeCun 1998 (chèques) ; FDA IDx-DR (imagerie médicale). → Vérifié : rien à changer.

## 2. Points de vigilance

- [ ] **V1** · Gender Shades mesure la **classification de genre**, pas l'identification (point d'attention du dossier) ; le 🟢 parlait de « reconnaître des visages » puis des taux d'erreur de « trois logiciels commerciaux », ce qui laissait croire à une identification. → Corrigé le 29/11/2026 : « trois logiciels commerciaux qui devinent, d'après une photo, si la personne est un homme ou une femme » (la légende de l'animation le disait déjà).
- [ ] **V2** · « Photos… longtemps composées surtout d'hommes à la peau claire » : le dossier ne chiffre que la part de peaux claires. → Corrigé le 29/11/2026 : « surtout de personnes à la peau claire (près de 80 % ou plus dans deux bases d'évaluation courantes en 2018) ».
- [ ] **V3** · Encart « Qui décide ? » daté du 16 octobre 2026 dans une page vérifiée le 25 novembre. → Corrigé le 29/11/2026 : « État au 29 novembre 2026 », après vérification du jour (VSA, règlement IA).

## 3. Simplifications à valider

- [ ] **S1** · Réseau jouet de 828 paramètres sur des formes de 16 × 16, comparé aux grands réseaux. → Vérifié : le 🟡 et le 🔴 le disent (« Les grands réseaux empilent des dizaines de couches ») ; rien à changer.
- [ ] **S2** · Pixels noir et blanc sur 0-255 dans l'animation, couleurs évoquées en texte. → Vérifié : rien à changer.
- [ ] **S3** · Hubel et Wiesel : les réseaux convolutifs s'en inspirent « de loin ». → Vérifié : nuance présente ; rien à changer.

## 4. Animations

- [ ] **A1** · `Pixels` (étape 0) : grille 16 × 16 à dessiner, valeurs 0 à 255 affichées. Repli (256 nombres, 36 millions en couleur) juste. → Vérifié : rien à changer.
- [ ] **A2** · `Convolution` (étape 1) : cinq noyaux (identité, flou, Sobel vertical et horizontal, contours) sur un dessin de maison. Repli juste (« −1 à gauche et +1 à droite »). → Vérifié : rien à changer.
- [ ] **A3** · `Formes` (étape 2) : 400 formes d'entraînement, 200 d'examen, 4 passages par clic, paquets de 20, pas 0,08. Rejoué : 189 sur 200 après 4 passages (94,5 %), 196 après 16. Repli (« environ 95 % ») juste. → Vérifié : rien à changer.
- [ ] **A4** · `Visages` (étape 3) : taux d'erreur de Microsoft, Face++ et IBM par groupe ; le tableau sert de repli sans JavaScript. Données identiques au tableau 4 de Gender Shades (dossier § 8) ; légende juste. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'ia-voir': '<date>'` dans `src/data/relecture.ts`.
