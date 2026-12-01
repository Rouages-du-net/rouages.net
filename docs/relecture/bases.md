# Relecture : Compter en binaire, octal et hexadécimal (`/modules/bases/`)

- Page : `src/pages/modules/bases.astro`
- Animations : `src/components/animations/bases/Paquets.astro`, `CompteurRouages.astro`, `Conversion.astro`, `GroupesBits.astro` (calculs : `src/lib/bases.ts`, testés par `tests/unit/bases.test.ts`)
- Dossier de sources : `docs/sources/bases-ip.md` (§ 1 et § 6) ; Leibniz : `docs/sources/ordinateur.md` (§ « Binaire : Leibniz (1703) »)
- Date de vérification affichée : 5 novembre 2026 (`<MiseAJour date="2026-11-05" />`, identique à `verifie` de `<Sources>`) ; évolutif : non → Corrigé le 29/11/2026 : `<MiseAJour date="2026-11-29" />` et `verifie="2026-11-29"` ; évolutif : non (rien qui bouge vite).
- Préparée le 29 novembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`
- Ton : repris le 29 novembre 2026 (chapô, niveaux 🟢 et 🟡, mythes ; faits et sources inchangés).

## 1. Faits à vérifier

- [ ] **F1** · étape « Compter par paquets », 🟢 : en décimal, paquets de 10, puis de 100 ; en binaire, paquets de 2, donc deux chiffres (0 et 1). Source : définition (glossaire `base`). → Vérifié : définition exacte ; rien à changer.
- [ ] **F2** · étape « Compter par paquets », 🟡 : poids 1, 2, 4, 8, 16… en base 2 ; 1, 8, 64, 512… en base 8 ; 1, 16, 256… en base 16 ; il faut autant de chiffres que la base. Source : calcul. → Vérifié (puissances recalculées) : rien à changer.
- [ ] **F3** · étape « Compter par paquets », 🔴 : formule d<sub>k</sub>×b<sup>k</sup> + … + d<sub>0</sub> ; n chiffres en base b donnent b<sup>n</sup> valeurs ; 8 bits = 256 valeurs, de 0 à 255. Source : calcul. → Vérifié : rien à changer.
- [ ] **F4** · étape « Compter par paquets », histoire : les Babyloniens comptaient en base 60 avec seulement deux symboles. Source : MacTutor, *Babylonian numerals* [1]. → Vérifié (« only had to learn two symbols to produce their base 60 positional system ») : rien à changer.
- [ ] **F5** · étape « Compter par paquets », histoire : « il en reste nos 60 minutes et 60 secondes ». Source : MacTutor, *Babylonian numerals* d'après le dossier (voir V1). → Corrigé le 29/11/2026 : voir V1.
- [ ] **F6** · étape « Compter par paquets », histoire : les Mayas comptaient en base 20. Source : MacTutor, *Mayan mathematics* [2] (voir S1). → Corrigé le 29/11/2026 : voir S1 (exception du troisième rang ajoutée).
- [ ] **F7** · étape « Compter par paquets », histoire : la numération positionnelle décimale avec un zéro vient d'Inde, passe au monde arabe puis à l'Europe. Source : MacTutor, *Indian numerals* [3]. → Vérifié (« The Indians were the first to develop a base 10 positional system » ; « transmitted to the Arabs and later into Europe ») ; « avec un zéro » retiré de la phrase pendant la reprise du ton : la page MacTutor *Indian numerals* renvoie à un autre article pour le zéro, non lu.
- [ ] **F8** · étape « Compter par paquets », histoire : en 1703, Leibniz publie à Paris l'*Explication de l'arithmétique binaire*, avec la table des nombres en 0 et 1. Source : fac-similé HAL (dossier `ordinateur.md`, § 2 : *Mémoires de l'Académie royale des sciences*, année 1703, p. 85-89). → Corrigé le 29/11/2026 : « publie dans les *Mémoires* de l'Académie royale des sciences, à Paris » (lieu précisé, conforme au dossier).
- [ ] **F9** · étape « Compter par paquets », mythe : 13 s'écrit avec 2 chiffres en décimal, 4 en binaire (1101). Source : calcul. → Vérifié : rien à changer.
- [ ] **F10** · étape « Le compteur à rouages », 🟢 : un compteur kilométrique mécanique est fait de roues ; la roue des unités qui passe de 9 à 0 fait avancer celle des dizaines (retenue). Source : aucune (connaissance commune). → Vérifié : rien à changer ; « compteur de vélo » retiré (les compteurs de vélo actuels sont électroniques), « vieille voiture » gardé.
- [ ] **F11** · étape « Le compteur à rouages », 🟡 : de 15 à 16, F devient 10 en hexadécimal ; « en binaire, quatre roues tournent d'un coup (1111 devient 10000) ». Source : calcul (voir V2). → Corrigé le 29/11/2026 : voir V2.
- [ ] **F12** · étape « Le compteur à rouages », 🔴 : sur 8 bits, 255 + 1 donne 0 et la retenue sort du registre ; le compteur s'arrête à 4 095, la plus grande valeur sur 12 bits. Source : calcul (2<sup>12</sup> − 1 = 4 095) ; voir S3. → Vérifié : rien à changer.
- [ ] **F13** · étape « Le compteur à rouages », mythe : « 10 » vaut deux en binaire, huit en octal, seize en hexadécimal. Source : calcul. → Vérifié : rien à changer.
- [ ] **F14** · étape « Passer d'une base à l'autre », 🟢 et 🟡 : divisions successives, restes lus de bas en haut ; A = 10… F = 15 ; 2F = 2 × 16 + 15 = 47. Source : calcul. → Vérifié : rien à changer.
- [ ] **F15** · étape « Passer d'une base à l'autre », 🔴 : préfixes `0x2F`, `0o57`, `0b101111` (Python, par exemple). Source : Python, *Lexical analysis* [7]. → Vérifié (grammaire : `0x`/`0X`, `0o`/`0O`, `0b`/`0B` ; 0o57 = 0b101111 = 47 recalculé) : rien à changer.
- [ ] **F16** · étape « Passer d'une base à l'autre », mythe : lus de haut en bas, les restes de 13 donneraient 1011 (11). Source : calcul. → Vérifié : rien à changer.
- [ ] **F17** · étape « Hexadécimal et octal », 🟢 : un chiffre hexadécimal = 4 bits, un chiffre octal = 3 bits ; on groupe depuis la droite. Source : calcul. → Vérifié : rien à changer.
- [ ] **F18** · étape « Hexadécimal et octal », 🟡 : un octet s'écrit de 00 à FF ; #FF0000 pour le rouge ; les adresses IPv6 s'écrivent en hexadécimal ; `chmod 755` = rwx, r-x, r-x. Sources : CSS Color 4 [6], POSIX chmod [5] ; IPv6 : aucune dans `<Sources>` (voir V3). → Corrigé le 29/11/2026 : RFC 4291 § 2.2 ajoutée (voir V3) ; CSS Color 4 § 5.2 et POSIX vérifiés.
- [ ] **F19** · étape « Hexadécimal et octal », 🔴 : les droits Unix tiennent sur 9 bits ; 7 = rwx, 5 = r-x, 4 = r--. Source : POSIX chmod [5] (voir V4). → Corrigé le 29/11/2026 : voir V4.
- [ ] **F20** · étape « Hexadécimal et octal », 🔴 : on peut s'exercer aux droits dans Quêtes de Sysadmin. Source : aucune dans le dossier (voir V5). → Vérifié : voir V5.
- [ ] **F21** · étape « Hexadécimal et octal », mythe : A à F sont des chiffres en plus ; majuscules ou minuscules, même valeur. Sources : CSS Color 4 (« the case of the letters doesn't matter »), Python (« case-insensitive »). → Vérifié : rien à changer.
- [ ] **F22** · bilan : cinq points (base = taille des paquets, retenue, recettes, 4 et 3 bits, usages : couleurs, droits, adresses IP). Source : reprise des étapes. → Vérifié : cohérent avec les étapes ; rien à changer.
- [ ] **F23** · glossaire : `base`, `hexadecimal`, `octet` (« Une lettre simple tient en un octet »), `bit`. Source : définitions. → Vérifié : justes (« lettre simple » : lettre sans accent, un octet en ASCII comme en UTF-8) ; rien à changer.

## 2. Points de vigilance

- [ ] **V1** · étape « Compter par paquets », histoire : « il en reste nos 60 minutes et 60 secondes ». La page MacTutor *Babylonian numerals* citée ne parle ni de minutes ni de secondes (lue le 29/11/2026) ; le dossier le signalait déjà comme « formulation courante ». Proposition : citer la page MacTutor *An overview of Babylonian mathematics*, qui le dit. → Corrigé le 29/11/2026 : MacTutor *Babylonian mathematics* lue (« divided the day into 24 hours, each hour into 60 minutes, each minute into 60 seconds. This form of counting has survived for 4000 years ») et ajoutée à `<Sources>` et au dossier ; texte : « Ils divisaient l'heure en 60 minutes et la minute en 60 secondes : cette façon de compter a traversé 4 000 ans. »
- [ ] **V2** · étape « Le compteur à rouages », 🟡 : « quatre roues tournent d'un coup (1111 devient 10000) ». Cinq roues bougent : quatre finissent leur tour (1 → 0) et la cinquième avance (0 → 1). Proposition : « quatre roues finissent leur tour d'un coup et la cinquième avance ». → Corrigé le 29/11/2026 : formulation proposée reprise.
- [ ] **V3** · étape « Hexadécimal et octal », 🟡 : « comme les adresses IPv6 » sans source dans `<Sources>` (la RFC 4291 n'est citée que dans la partie « Adresses IP » du dossier). → Corrigé le 29/11/2026 : RFC 4291 § 2.2 lue (« one to four hexadecimal digits of the eight 16-bit pieces ») et ajoutée à `<Sources>`.
- [ ] **V4** · étape « Hexadécimal et octal », 🔴 : « Les droits Unix tiennent sur 9 bits ». POSIX définit aussi trois bits de plus (4000 S_ISUID, 2000 S_ISGID, 1000 S_ISVTX), notés par un quatrième chiffre octal. Proposition : « Les droits de base… » et une phrase sur les trois bits spéciaux. → Corrigé le 29/11/2026 : « Les droits de base d'un fichier Unix tiennent sur 9 bits » + « Trois bits de plus (set-user-ID, set-group-ID, sticky) forment un quatrième chiffre, à gauche : POSIX les note 4000, 2000 et 1000 » (table POSIX lue).
- [ ] **V5** · étape « Hexadécimal et octal », 🔴 : « Tu peux t'y exercer dans le jeu Quêtes de Sysadmin » n'est sourcé nulle part. Proposition : vérifier dans le jeu. → Vérifié (code publié du jeu lu le 29/11/2026 : le chapitre « root » fait utiliser `chmod`, qui accepte un mode octal de 3 ou 4 chiffres) : l'affirmation est juste ; noté au dossier (§ 6). Le dépôt du jeu n'a pas été consulté.
- [ ] **V6** · date : `<MiseAJour>` et `verifie` du 5 novembre 2026. → Corrigé le 29/11/2026 : les deux dates passées au 29 novembre 2026.
- [ ] **V7** · histoire : aucun « premier·e X » (Leibniz n'est pas présenté comme l'inventeur du binaire) ; l'histoire cite Babylone, les Mayas, l'Inde et le monde arabe. Le module ne mentionne pas le Yi Jing, que le dossier `ordinateur.md` traite avec prudence. → Vérifié : rien à changer ; le Yi Jing est traité dans le module « Comment marche un ordinateur ».
- [ ] **V8** · `docs/SOURCES.md`, « Liens morts » : aucune source web de `<Sources>` n'a de lien d'archive. → À trancher : liens d'archive non ajoutés (aucun ouvert ce jour) ; à faire par un humain. → Liens d'archive ajoutés le 1/12/2026 (`scripts/sources/archiver.py`) pour toutes les sources qu'a capturées la Wayback Machine.

## 3. Simplifications à valider

- [ ] **S1** · étape « Compter par paquets », histoire : « Les Mayas comptaient en base 20 ». Réalité : dans le compte du calendrier, le troisième rang vaut 360 (18 × 20) et non 400 (MacTutor). → Corrigé le 29/11/2026 : « avec une entorse : leur troisième rang valait 360 (18 × 20) et non 400 ».
- [ ] **S2** · étape « Compter par paquets », 🟡 : « il faut exactement autant de chiffres que la base ». Réalité : vrai pour une numération positionnelle classique ; les Babyloniens n'avaient que deux symboles pour 59 chiffres (combinés). Acceptable : l'histoire le dit. → Vérifié : rien à changer.
- [ ] **S3** · étape « Le compteur à rouages », 🔴 : « 255 + 1 donne 0 et la retenue sort du registre (un « débordement ») ». Réalité : pour les entiers non signés, le processeur lève l'indicateur de retenue ; le mot « débordement » (overflow) désigne en principe le cas signé. Acceptable en vulgarisation. → Vérifié : acceptable ; rien à changer.
- [ ] **S4** · étape « Hexadécimal et octal », 🟡 : « L'octal sert surtout pour les droits des fichiers sous Linux ». Réalité : aussi sous les autres Unix (POSIX) ; le 🔴 dit « Unix ». → Vérifié : rien à changer.
- [ ] **S5** · animation `Paquets` : 0 à 100 jetons, au-delà de 64 jetons un paquet est affiché par son nombre. Simplification graphique. → Vérifié : acceptable.

## 4. Animations

- [ ] **A1** · `Paquets` (étape 0) : curseur 0 à 100 jetons, bases 10, 2, 8, 16 ; pas à pas, regroupements successifs, lecture finale avec vérification (somme des chiffres × poids). Repli : 13 en base 2 (6 paires, 3 paquets de 4, 1 paquet de 8 + 1 paquet de 4 → 1101), recalculé : juste. → Vérifié : rien à changer.
- [ ] **A2** · `CompteurRouages` (étape 1) : quatre rangées (4 roues décimales, 4 octales, 3 hexadécimales, 12 binaires ; maximum 4 095 = 7777 en octal = FFF en hexadécimal), boutons ±1, comptage automatique limité à 16 pas (pas de boucle infinie), roues binaires cliquables (`aria-pressed`). Repli : tableau de 0 à 16 dans les quatre bases, cohérent. Rotation et halo coupés par `prefers-reduced-motion` (règle globale de `global.css`). → Vérifié : rien à changer.
- [ ] **A3** · `Conversion` (étape 2) : deux sens, bases 2, 8, 16, saisie libre jusqu'à un million, message d'erreur si un chiffre n'existe pas dans la base. Repli : 13 → 1101 par divisions, 2F → 47 : juste. → Vérifié : rien à changer.
- [ ] **A4** · `GroupesBits` (étape 3) : 12 bits cliquables, groupes de 4 ou de 3 ; exemples `chmod 755` (493), `chmod 644` (420), `#F00` (3840), `101010101010` (2730), recalculés : justes. Repli : 1111 0000 1010 → F0A, 111 101 101 → 755 « rwxr-xr-x » : juste. À regarder : la couleur affichée est la donnée elle-même (pastille sans texte) ; le code `#…` est écrit à côté, donc l'information ne passe pas que par la couleur. → Vérifié : rien à changer.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'bases': '<date>'` dans `src/data/relecture.ts`.
