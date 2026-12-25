# Relecture : Faire tenir plus dans moins : la compression (`/modules/compression/`)

- Page : `src/pages/modules/compression.astro`
- Animations : `src/components/animations/compression/Tailles.astro`, `Plages.astro`, `Dictionnaire.astro`, `Huffman.astro`, `Pigeonnier.astro`, `Jpeg.astro`, `Video.astro` (calculs : `src/lib/compression.ts`, testés par `tests/unit/compression.test.ts` ; parcours dans `tests/navigateur/interactions.spec.ts`)
- Dossier de sources : `docs/sources/compression.md`
- Date de vérification affichée : 24 décembre 2026 (`<MiseAJour date="2026-12-24" />`, identique à `verifie` de `<Sources>`) ; évolutif : non (seule la mesure de la page des bases vieillit, voir V3).
- Préparée le 24 décembre 2026 (avec un assistant d'IA), en même temps que le module ; voir `docs/relecture/README.md`

## 1. Faits à vérifier

- [ ] **F1** · chapo et étape « Pourquoi compresser ? », 🟢 : une photo de 12 Mpx ferait 36 Mo brute (chapo : « Celle que tu envoies en pèse quelques-uns » : ordre de grandeur, voir F3) (3 octets par pixel) ; une chanson de 3 minutes environ 32 Mo. Source : calcul ; profondeur de 8 bits par couleur (programme de SNT) ; son de CD (module « Les IA qui entendent », Noll [12]).
- [ ] **F2** · étape « Pourquoi compresser ? », 🟡 : 176 400 octets par seconde pour un CD ; MP3 environ dix fois plus petit « selon l'institut allemand qui l'a mis au point ». Source : calcul ; Fraunhofer IIS, « 30 Years of .mp3 » (« up to ten times smaller »).
- [ ] **F3** · étape « Pourquoi compresser ? », 🟡 : JPEG vise 1,5 à 2 bits par pixel pour un résultat « souvent impossible à distinguer de l'original ». Source : Wallace (« 1.5-2.0 bits/pixel: usually indistinguishable from the original »). Traduction maison.
- [ ] **F4** · étape « Pourquoi compresser ? », 🔴, et étape « Autour de toi » : page des bases = 99 186 octets de HTML, 20 823 en Brotli, 27 251 en gzip ; `content-encoding: br`. Source : mesure `curl` du 24 décembre 2026 (dossier § 1).
- [ ] **F5** · étape « Les répétitions », 🟡 et 🔴 : fax du groupe 3 (CCITT, aujourd'hui UIT-T) ; ligne de 1 728 points ; plages blanches et noires alternées ; ligne qui commence par une plage blanche ; codes « terminal » (0 à 63) et « de constitution » ; tables blanc / noir ; plage noire d'un point = 3 bits, plage blanche vide = 8 bits. Source : UIT-T T.4 (2003), § 4.1 et table 2.
- [ ] **F6** · étape « Les répétitions », histoire : Joan L. Mitchell, physicienne, entrée chez IBM en 1974 ; norme de compression des fax du groupe 3 en 1978-1979 ; membre du comité JPEG de 1987 à 1994, éditrice de la partie 1. Source : biographie UIT-T (VICA, 2005).
- [ ] **F7** · étape « Le dictionnaire », 🟡 : Lempel et Ziv, Technion, 1977 ; LZ77 = initiales et année ; pas de connaissance préalable ; LZ78 en 1978 ; LZW de Terry Welch (1984), répandu notamment dans GIF. Sources : IEEE Spectrum 2021 et 2023 ; métadonnées des articles (Crossref). L'année 1984 de Welch vient des métadonnées de son article (non lu).
- [ ] **F8** · étape « Le dictionnaire », 🔴 : DEFLATE (RFC 1951) : 32 768 octets en arrière, longueurs 3 à 258 ; utilisé par ZIP, gzip, PNG ; Brotli (RFC 7932) a un dictionnaire statique. Sources : RFC 1951, 1952, 2083, 7932.
- [ ] **F9** · étape « Le dictionnaire », histoire : Ziv né en 1931 à Tibériade ; Lempel informaticien ; savoirs complémentaires ; jalon IEEE en 2004 ; médaille d'honneur 2021 ; Ziv mort en mars 2023 à 91 ans. Sources : IEEE Spectrum 2021, 2023.
- [ ] **F10** · étape « Le dictionnaire », « Qui décide ? » : Sperry Rand, employeur de Lempel, brevette un circuit réalisant LZ78, puis la variante de Welch ; le brevet LZW pousse à créer PNG (RFC 1997), qui utilise DEFLATE parce qu'il est libre de brevets. Sources : IEEE Spectrum 2021 ; RFC 2083 (« patent-free replacement for GIF » ; « supporting its patent-free status »). Voir V4.
- [ ] **F11** · étape « Des codes courts », 🟢 et histoire : en anglais, le e représente environ 12 lettres sur 100, le q presque aucune ; en morse, e = un point, q = quatre signes ; Shannon cite en 1948 le point unique du e. Sources : UIT-R M.1677-1 ; Shannon 1948.
- [ ] **F12** · étape « Des codes courts », histoire : 1951, MIT, cours de Fano, choix entre examen et mémoire ; Shannon et Fano avaient des méthodes non optimales ; Huffman va jeter ses notes ; article en 1952 ; il n'aurait pas essayé s'il avait su. Sources : Huffman 1952 (fac-similé) ; Stix 1991 cité par Pivkina. Voir V1.
- [ ] **F13** · étape « Des codes courts », 🔴 : Huffman optimal parmi les codes à nombre entier de bits ; algorithme glouton ; utilisé par DEFLATE et JPEG ; codage arithmétique en option dans JPEG. Sources : Huffman 1952 ; RFC 1951 ; Wallace ; jpeg.org. Voir S3.
- [ ] **F14** · étape « Des codes courts », histoire : attribution du morse débattue entre Alfred Vail et Samuel Morse. Source : Linda Hall Library (« no evidence ») ; la page de la Smithsonian n'a pas pu être lue (voir V2).
- [ ] **F15** · étape « On ne peut pas tout compresser », 🟡 : DEFLATE grossit au pire de 5 octets par bloc de 32 Ko. Source : RFC 1951, § 1.1 (« simple counting argument »).
- [ ] **F16** · étape « On ne peut pas tout compresser », 🔴 : entropie H = −Σ p·log₂ p ; aucun code sans perte ne descend sous H en moyenne, on peut s'en approcher ; redondance de l'anglais environ 50 % (sur huit lettres environ). Source : Shannon 1948 (théorème 9 ; « roughly 50% »).
- [ ] **F17** · étape « Avec perte », 🟡 et 🔴 : blocs 8 × 8 ; DCT ; quantification = seule étape qui perd ; table de 64 pas choisie par le logiciel, table d'exemple issue d'expériences de perception ; zigzag ; Huffman ; norme UIT-T T.81 = ISO/IEC 10918-1. Sources : Wallace ; jpeg.org ; page T.81.
- [ ] **F18** · étape « Avec perte », 🔴 : « qualité de 1 à 100 » = convention de libjpeg, ×1 à qualité 50. Source : libjpeg-turbo, `jcparam.c`.
- [ ] **F19** · étape « Avec perte », histoire : Nasir Ahmed né en 1940 à Bangalore ; demande de financement refusée en 1972 (« trop simple ») ; publication en 1974 avec Natarajan et Rao. Source : IEEE Spectrum 2024 ; métadonnées de l'article de 1974.
- [ ] **F20** · étape « Avec perte », histoire et mythe : comité commun ISO, CEI, UIT ; début en 1986 ; en 1987, 12 méthodes comparées à l'aveugle, 3 gardées ; DCT 8 × 8 choisie en 1988 ; norme approuvée en septembre 1992 ; « des dizaines de spécialistes de plusieurs pays », « pendant six ans ». Sources : jpeg.org ; Wallace ; UIT-T T.81 ; IEEE Spectrum 2024 (citation d'Ebrahimi). Voir V5.
- [ ] **F21** · étape « Le son et la vidéo », 🟡 et 🔴 : masquage ; bandes critiques ; MP3 = MPEG-1 Audio couche III (ISO/IEC 11172-3), banc de filtres, modèle psychoacoustique, Huffman ; fichiers jusqu'à dix fois plus petits ; images I, P, B ; compensation de mouvement et DCT en vidéo ; H.264 de l'UIT. Sources : Noll 1997 ; Fraunhofer ; Le Gall 1991 ; page H.264.
- [ ] **F22** · étape « Le son et la vidéo », histoire : Erlangen, université puis Fraunhofer IIS ; Dieter Seitzer ; Brandenburg, Grill, Popp, Herre ; normalisé par MPEG ; d'autres contributeurs reconnus par Fraunhofer ; *Tom's Diner* de Suzanne Vega ; nom choisi le 14 juillet 1995 ; MPEG vidéo à partir de 1988 ; Le Gall président du groupe vidéo, article de 1991. Sources : Fraunhofer (deux pages) ; Le Gall 1991.
- [ ] **F23** · étape « Autour de toi », 🔴 et « Qui décide ? » : `Accept-Encoding` / `Content-Encoding` (RFC 9110) ; gzip et DEFLATE (1996) ; Brotli (Alakuijala, Szabadka, Google, 2016) ; Zstandard (Yann Collet, Facebook, RFC 8478 en 2018, RFC 8878 en 2021) ; centaines de millions d'euros de licences MP3 ; fin du programme le 23 avril 2017. Sources : RFC ; Fraunhofer.
- [ ] **F24** · glossaire : `compression`, `entropie`, `codage-huffman`, `lz77` (« LZ77, DEFLATE »), `dct`, `codec` ; termes réutilisés : `octet`, `bit`, `html`, `serveur`, `navigateur`, `http`. Source : définitions ; « codec = codeur-décodeur » sans source (connaissance commune).
- [ ] **F25** · `src/data/profs.ts` : fiche « compression » (1 h 30 ; SNT « La photographie numérique », NSI 1re « algorithmes gloutons », NSI Tle « structure arborescente ») et trois questions « Teste-toi » (dictionnaire, limite, perte). Source : programmes officiels (intitulés recopiés). Voir V6.

## 2. Points de vigilance

- [ ] **V1** · Récit de Huffman : l'article de Stix (*Scientific American*, 1991) n'a été lu qu'à travers la longue citation de Pivkina (NMSU). Proposition : retrouver l'article original ou une seconde source indépendante.
- [ ] **V2** · Morse / Vail : une seule source ouverte (Linda Hall, qui doute du rôle de Vail) ; le blog des archives de la Smithsonian, qui le met en avant, a renvoyé 403. Le module dit « les historien·nes ne sont pas d'accord » : à confirmer en lisant la page de la Smithsonian.
- [ ] **V3** · Mesures de rouages.net (99 186 / 27 251 / 20 823 octets) : elles changent à chaque modification de la page des bases. Proposition : les remesurer avant validation, ou les marquer « mesure du 24 décembre 2026 » (déjà écrit en 🔴 et dans l'encart).
- [ ] **V4** · Lien de cause entre le brevet LZW et la naissance de PNG : RFC 2083 dit « patent-free replacement for GIF », Spectrum parle du brevet LZW ; le module relie les deux (« a poussé des développeur·ses à créer »). Source historique ajoutée à l'intégration (24/12/2026) : Greg Roelofs, membre du groupe qui a créé PNG, « History of the Portable Network Graphics (PNG) Format » (libpng.org, lu) : Unisys réclame des redevances sur LZW, accord avec CompuServe annoncé le 28 décembre 1994, tollé sur comp.graphics, premier brouillon de PNG publié le 4 janvier 1995. À vérifier que la formulation du module reste fidèle.
- [ ] **V5** · Articles de 1974 (Ahmed et al.), 1977 et 1978 (Ziv et Lempel), 1984 (Welch) : lus en métadonnées seulement. Les faits qui en dépendent sont aussi dans IEEE Spectrum.
- [ ] **V6** · Programmes : le lien SNT repose sur le texte introductif du thème (« compression du fichier (TIFF sans perte, JPEG avec perte) ») plus que sur la capacité attendue citée (« Identifier les étapes de la construction de l'image finale »). Le lien NSI 1re « glouton » vaut pour l'algorithme de Huffman, pas pour tout le module.
- [ ] **V7** · « Chaque passage avec perte ajoute ses propres approximations » (étape « Autour de toi ») : déduit du caractère irréversible de la quantification (Wallace) ; aucune mesure de la dégradation par réenregistrements n'est citée.
- [ ] **V8** · Aucune source n'a de lien d'archive : lancer `python3 scripts/sources/archiver.py`.
- [ ] **V9** · Histoire : aucune attribution unique (JPEG, MP3 présentés comme travaux d'équipes et de comités) ; femmes citées : Joan L. Mitchell, Suzanne Vega. Pas de contributeur·rice d'Afrique, d'Amérique latine ou d'Asie de l'Est trouvé·e dans les sources lues.

## 3. Simplifications à valider

- [ ] **S1** · Animation `Plages` : une case pour le compte et une pour le caractère, quel que soit le compte ; les vrais fax codent les longueurs avec des codes de longueur variable (dit en 🔴).
- [ ] **S2** · Animation `Dictionnaire` : 1 octet par lettre et 2 par référence ; DEFLATE code lettres, longueurs et distances par Huffman (dit en 🔴). Les caractères accentués comptent pour un octet.
- [ ] **S3** · « Huffman donne la meilleure façon possible » (🟢) : vrai parmi les codes à nombre entier de bits par symbole (dit en 🔴).
- [ ] **S4** · Étape « Avec perte », 🟢 : « l'œil voit mal les détails très fins » : résumé des seuils de perception (« just noticeable difference ») de Wallace.
- [ ] **S5** · Étape « Le son et la vidéo », 🟢 : « un son fort cache les sons plus faibles de hauteur voisine » : résumé du masquage simultané (Noll). Le masquage temporel n'est pas évoqué.
- [ ] **S6** · Animation `Video` : on envoie les pixels qui changent ; les vrais codecs cherchent le déplacement des blocs (compensation de mouvement, dit en 🔴).
- [ ] **S7** · Animation `Tailles` : photo à 2 bits par pixel, chanson ÷ 10 : ordres de grandeur sourcés, pas des tailles exactes de fichiers réels.

## 4. Animations

- [ ] **A1** · `Tailles` (étape 0) : trois objets, débit de 1 Mbit/s à 1 Gbit/s ; tailles brutes recalculées : 36 Mo, 31,75 Mo, 99 186 octets ; à 8 Mbit/s, chanson brute 31,75 s, compressée 3,2 s (repli : « environ 32 » et « environ 3 secondes »). Repli : liste des trois objets.
- [ ] **A2** · `Plages` (étape 1) : texte de 40 caractères au plus, exemples « Ligne de fax (B blanc, N noir) », « Cri », « Mot ordinaire » ; pas à pas plage par plage ; repli : ligne de fax 10/4/12/2/8 → 10 cases au lieu de 36 ; « banane » → 12 au lieu de 6 (testé).
- [ ] **A3** · `Dictionnaire` (étape 2) : texte de 80 caractères au plus ; LZ77 glouton (fenêtre 32 768, longueurs 3 à 258, chevauchement permis) ; repli : virelangue → `un chasseur sa‹11,3›nt‹17,7›‹16,4›i‹13,12›ns so‹47,4›ien`, 35 octets au lieu de 55 (testé).
- [ ] **A4** · `Huffman` (étape 3) : texte de 30 caractères au plus ; fusion des deux arbres les plus légers (égalités départagées par ordre de création) ; arbre SVG, table des codes, total, entropie. Repli : « abracadabra » → a = 0, c = 100, d = 101, b = 110, r = 111, 23 bits au lieu de 88, entropie ≈ 2,04 bits par lettre (testé).
- [ ] **A5** · `Pigeonnier` (étape 4) : 1 à 4 bits, trois pas ; repli : 8 messages de 3 bits, 7 plus courts.
- [ ] **A6** · `Jpeg` (étape 5) : image dessinée (160 × 112) aux couleurs du thème, compressée par l'encodeur JPEG du navigateur (`toBlob`), taille affichée, comparaison PNG ; bloc 8 × 8 du mur de la maison passé par notre DCT et la table d'exemple mise à l'échelle comme libjpeg. Les tailles varient selon le navigateur et le thème. Repli : description sans chiffre précis de taille JPEG.
- [ ] **A7** · `Video` (étape 6) : 8 images de 20 × 12 pixels ; 8 pixels changent par image ; total 296 au lieu de 1 920 (testé). Repli : même calcul.
- [ ] **A8** · Aucune animation ne boucle ; aucune n'a de mouvement continu (seule la barre de `Tailles` a une transition de 0,3 s, coupée par la règle globale `prefers-reduced-motion`).

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Module validé : ajouter `'compression': '<date>'` dans `src/data/relecture.ts`.
