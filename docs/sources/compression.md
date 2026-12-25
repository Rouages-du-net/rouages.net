# Sources : la compression

Dossier du module « Faire tenir plus dans moins : la compression »
(`/modules/compression/`). Recherche du 24 décembre 2026 (avec un assistant
d'IA). Légende : P = primaire, R = recherche, S = site institutionnel ou
d'entreprise, J = presse. Sauf mention contraire, chaque page a été ouverte et
lue (texte intégral pour les RFC, pour Shannon, Wallace, Noll, Le Gall et la
recommandation T.4 ; fac-similé image pour Huffman, lu page 1).

## 1. Tailles et débits (étape « Pourquoi compresser ? »)

**Faits clés**

- Taille brute d'une photo : 3 octets par pixel (8 bits par couleur, RVB) ;
  12 Mpx → 36 Mo. Calcul ; le programme de SNT dit « la profondeur de couleur
  est en général de 8 bits par pixel et par couleur » [SNT].
- Son de CD : 44 100 mesures par seconde, 2 canaux, 16 bits (déjà sourcé dans
  le module « Les IA qui entendent et parlent ») ; Noll donne 2 × 44,1 kHz ×
  16 bits = 1,41 Mbit/s [12]. 3 minutes → 31 752 000 octets.
- MP3 : fichiers « jusqu'à dix fois plus petits », « pratiquement sans
  différence audible » (« up to ten times smaller, with virtually no audible
  difference ») [15].
- JPEG : 1,5 à 2 bits par pixel, « usually indistinguishable from the
  original » ; 0,25-0,5 bit/pixel « moderate to good quality » ; les
  techniques de l'époque compressent « de 1/10 à 1/50 sans affecter
  visiblement la qualité » [7].
- Mesure faite le 24 décembre 2026 avec `curl` (User-Agent générique) :
  `https://rouages.net/modules/bases/` = 99 186 octets sans compression
  (`Accept-Encoding: identity`), 27 251 en gzip, 20 823 en Brotli ; l'accueil
  29 373 / 10 170 / 8 608. Réponse : `content-encoding: br`, `vary:
  Accept-Encoding`, serveur `o2switch-PowerBoost-v3`. **Chiffre qui vieillit** :
  il change dès que la page change.

## 2. Plages (RLE) et fax

- UIT-T T.4 (07/2003), § 4.1 : codage « one-dimensional run length » ; une
  ligne = 1 728 points de 215 mm ; plages blanches et noires alternées ; chaque
  ligne commence par une plage blanche (longueur zéro si elle commence par du
  noir) ; 0 à 63 points : code « terminating » ; 64 à 1 728 : code
  « make-up » suivi d'un code terminal ; tables différentes pour le blanc et le
  noir. Table 2 : blanc 0 = `00110101` (8 bits), noir 1 = `010` (3 bits) [10].
- Joan L. Mitchell : licence de physique (Stanford, 1969), doctorat (Illinois,
  1974), entrée à IBM Research juste après ; « participated in setting the
  Group 3 2-D Data Compression Standard from 1978-79 » ; membre du JPEG de 1987
  à 1994, « editor of JPEG Part 1 », coautrice du livre sur JPEG (1992) ; IBM
  Fellow 2001 [20].
- Wallace cite le fax du groupe 3 comme exemple de norme de compression qui a
  permis une application [7].

## 3. Dictionnaire : Lempel et Ziv

- J. Ziv, A. Lempel, « A Universal Algorithm for Sequential Data Compression »,
  *IEEE Trans. Inf. Theory* 23(3), p. 337-343, mai 1977 ; « Compression of
  Individual Sequences via Variable-Rate Coding », 24(5), p. 530-536,
  septembre 1978 [3][4]. **Lus en métadonnées seulement** (Crossref) : les
  copies PDF trouvées n'ont pas pu être ouvertes (connexion coupée).
- IEEE Spectrum (2021) : LZ77 nommé d'après les initiales (ordre alphabétique)
  et l'année ; Ziv et Lempel au Technion, « perfect match » (information et
  statistique / algèbre de Boole et informatique) ; but : une méthode qui marche
  sur toutes les données, sans prétraitement, et approche l'entropie ; LZ78 ;
  pendant LZ78, tous deux en sabbatique aux États-Unis ; Sperry Rand,
  l'employeur de Lempel, contourne l'interdiction des brevets logiciels en
  brevetant un circuit, puis la variante de Terry Welch (LZW), « qui s'est le
  plus répandue » ; Ziv né le 27 novembre 1931 à Tibériade [22].
- IEEE Spectrum (2023) : Ziv mort le 26 mars 2023 à 91 ans ; médaille
  d'honneur de l'IEEE 2021 ; jalon (« Milestone ») IEEE en 2004 ; en 1977, Ziv
  en sabbatique aux Bell Labs [21]. La page ETHW du jalon a renvoyé une erreur
  403 (non lue).
- T. Welch, « A Technique for High-Performance Data Compression », *Computer*
  17(6), 1984 : **métadonnées seulement** (Crossref), non cité dans le module.
- RFC 1951 (DEFLATE, P. Deutsch, mai 1996) : LZ77 + Huffman ; distances
  limitées à 32 Ko, longueurs de 3 à 258 ; « can be implemented readily in a
  manner not covered by patents » [8].
- RFC 7932 (Brotli, J. Alakuijala et Z. Szabadka, Google, juillet 2016) :
  LZ77 + Huffman, fenêtre jusqu'à 16 Mo, et « a string reference may instead
  refer to a static dictionary entry » [16].
- RFC 2083 (PNG, mars 1997) : « a patent-free replacement for GIF » ; méthode
  de compression 0 = deflate, « Extensive research has been done supporting its
  patent-free status » [11].
- Le lien entre le brevet LZW et la création de PNG est formulé à partir de
  ces deux sources (Spectrum : brevet LZW ; RFC 2083 : remplaçant libre de
  brevets de GIF). Le nom d'Unisys (successeur de Sperry) n'est pas dans les
  sources lues : non cité.

## 4. Huffman, morse, entropie

- D. A. Huffman, « A Method for the Construction of Minimum-Redundancy
  Codes », *Proc. IRE* 40(9), p. 1098-1101, septembre 1952 ; manuscrit reçu le
  6 décembre 1951 ; MIT. Résumé : « An optimum method of coding an ensemble of
  messages… ». Il écrit que les procédures de Shannon et de Fano « are not
  optimum, but approach the optimum behavior when N approaches infinity » [2]
  (fac-similé lu en image).
- Récit du mémoire : G. Stix, *Scientific American*, septembre 1991, cité par
  I. Pivkina (NMSU) : en 1951, choix entre mémoire et examen final ; Fano donne
  le problème ; Huffman cherche des mois, va jeter ses notes quand la solution
  vient ; il n'aurait sans doute pas essayé s'il avait su que Fano et Shannon
  y avaient travaillé [19]. **Article de Stix lu seulement à travers cette
  citation.**
- Morse : UIT-R M.1677-1 (2009) : e = `.`, t = `−`, q = `−−.−` ; un trait vaut
  trois points ; espace entre lettres = trois points [9]. Shannon (1948) :
  « using the shortest channel symbol, a dot, for the most common English letter
  E » ; E a une probabilité d'environ 0,12 en anglais [1].
- Attribution du code à Morse ou à Vail : la Linda Hall Library (W. Ashworth)
  écrit que certains historiens l'attribuent à Vail, « But there is really no
  evidence for this, and Vail never claims to have done so » [23]. Le blog des
  archives de la Smithsonian (« A Forgotten History: Alfred Vail and Samuel
  Morse ») a renvoyé 403 : **non lu** ; d'après le résumé d'un moteur de
  recherche, il attribue à Vail un code alphabétique plus simple. Le module dit
  seulement que les historien·nes ne sont pas d'accord. L'anecdote des casses
  d'imprimerie (Vail comptant les caractères d'un journal) n'est **pas**
  reprise : aucune source solide ouverte.
- Shannon (1948) : définition de l'entropie H = −Σ pᵢ log pᵢ ; « bits », mot
  suggéré par J. W. Tukey ; redondance de l'anglais « roughly 50% » (sans
  structure au-delà d'environ huit lettres) ; théorème 9 (codage sans bruit) ;
  exemple A ½, B ¼, C ⅛, D ⅛ → codes 0, 10, 110, 111, 7/4 bit par symbole [1].
- « Algorithme glouton » pour Huffman : propriété de l'algorithme (fusion la
  moins coûteuse à chaque pas) ; Pivkina qualifie de glouton le codage de
  Shannon-Fano [19]. À confirmer par une source pour Huffman si nécessaire.
- Optimalité « parmi les codes à nombre entier de bits par symbole » et
  codage arithmétique : formulation de vulgarisation ; jpeg.org confirme que la
  norme JPEG prévoit une option de codage arithmétique [6].

## 5. Le pigeonnier

- RFC 1951, § 1.1 : « A simple counting argument shows that no lossless
  compression algorithm can compress every possible input data set. For the
  format defined here, the worst case expansion is 5 bytes per 32K-byte block »
  [8]. Le décompte 2ⁿ / 2ⁿ − 1 est un calcul (testé dans
  `tests/unit/compression.test.ts`).

## 6. JPEG et DCT

- N. Ahmed, T. Natarajan, K. R. Rao, « Discrete Cosine Transform », *IEEE
  Trans. Computers* C-23(1), p. 90-93, janvier 1974 [5] : **métadonnées
  seulement** (Crossref).
- N. Ahmed, « How I came up with the discrete cosine transform », *Digital
  Signal Processing* 1(1), p. 4-5, 1991 : **métadonnées seulement**.
- IEEE Spectrum (W. D. Jones, 19 août 2024) : Ahmed né à Bengaluru en 1940,
  élevé par ses grands-parents ; études à l'université du Nouveau-Mexique ;
  demande de financement en 1972 refusée (« the reviewers said the idea was too
  simple ») ; travaille l'été sur ses économies avec sa femme ; article de
  janvier 1974 avec ses deux collaborateurs ; citation de T. Ebrahimi :
  « several dozen bright minds are behind the success of advances such as
  JPEG » [18]. Le module écrit « Bangalore », ancien nom courant de Bengaluru.
- jpeg.org : JPEG 1 (ISO/IEC 10918 | UIT-T T.81) « created in 1992 … as the
  result of a process that started in 1986 » ; option de codage arithmétique,
  mode sans perte, mode hiérarchique [6] ; le comité est l'ISO/IEC JTC 1/SC
  29/WG 1, « Joint » renvoie à la collaboration avec l'UIT [6b].
- UIT-T T.81 (09/92), approuvée le 18 septembre 1992, en vigueur [6c].
- G. K. Wallace (DEC) : comité ISO/CCITT ; juin 1987, sélection en aveugle de
  12 méthodes réduites à 3 ; janvier 1988, la proposition « ADCT », fondée sur
  la DCT 8 × 8, donne la meilleure qualité ; 1988-1990, définition des
  détails ; quantification par une table de 64 pas (1 à 255) choisie par
  l'application, « principal source of lossiness » ; « many-to-one mapping » ;
  tables issues d'expériences psychovisuelles données à titre d'information ;
  lecture en zigzag ; Huffman ou codage arithmétique [7]. La table de luminance
  (16 11 10 16 24 40 51 61…) figure dans Wallace et dans libjpeg-turbo [24].
- Mise à l'échelle « qualité 1-100 » : libjpeg-turbo, `jpeg_quality_scaling`
  (5000/q sous 50, 200 − 2q au-dessus ; table d'origine à q = 50) ; ce n'est
  pas dans la norme (Wallace : la table « must be specified by the
  application ») [24][7].
- Dans l'animation, l'image est compressée par l'encodeur du navigateur
  (`canvas.toBlob('image/jpeg', q/100)`), dont la correspondance exacte avec la
  qualité libjpeg n'est pas garantie : le module dit « l'encodeur JPEG de ton
  navigateur ». Le bloc à la loupe utilise notre DCT et la table d'exemple
  mise à l'échelle comme dans libjpeg.

## 7. Son et vidéo

- Fraunhofer IIS, page « mp3 » : programme de licences de Technicolor et
  Fraunhofer « terminated » le 23 avril 2017 ; développement commencé à la fin
  des années 1980 « based on previous development results at the University
  Erlangen-Nuremberg » [15b].
- Fraunhofer IIS, « 30 Years of .mp3 » (4 juillet 2025) : Dieter Seitzer
  voulait transmettre de la musique par le téléphone ; équipe : Bernhard Grill,
  Karlheinz Brandenburg, Harald Popp, Jürgen Herre « and others » ; normalisé
  par le comité ISO-MPEG ; nom choisi le 14 juillet 1995 par un vote interne par
  courriel ; « hundreds of millions of euros in licensing revenue » ;
  l'équipe a buté sur *Tom's Diner* de Suzanne Vega (récit de J. Herre, 2006) ;
  « other institutes did their own research … and mp3 also includes some
  contributions by developers who were not part of the mp3 team » [15].
- P. Noll, « MPEG Digital Audio Coding », *IEEE Signal Processing Magazine*,
  septembre 1997, p. 59 et suiv. : masquage, bandes critiques, seuil de
  masquage (« just noticeable distortion »), masquage temporel ; couche III :
  banc de filtres hybride, quantification, codage de Huffman ; MPEG-1 =
  IS 11172 [12].
- D. Le Gall, « MPEG: A Video Compression Standard for Multimedia
  Applications », *CACM* 34(4), 1991 : activité du comité MPEG commencée en
  1988 ; images I, P et B (« Interpolated pictures (B-for bidirectional
  prediction) ») ; compensation de mouvement ; DCT ; Le Gall « chairperson of
  the MPEG-Video group », chez C-Cube Microsystems [13]. Sa nationalité n'est
  pas dans la source : non citée.
- UIT-T H.264 « Advanced video coding for generic audiovisual services »,
  édition en vigueur 06/2026 (page de la recommandation) [14].
- La phrase « un son fort cache les sons plus faibles de hauteur voisine »
  résume Noll (masquage simultané, plus fort dans la bande critique du son
  masquant).

## 8. Web, formats, brevets

- RFC 9110, § 8.4 (Content-Encoding) et § 12.5.3 (Accept-Encoding) [17].
- RFC 1952 (gzip, mai 1996) : en-tête ID1 = 31 (0x1f), ID2 = 139 (0x8b) [8b].
- RFC 8478 (Zstandard, Y. Collet, Facebook, octobre 2018), remplacée par la
  RFC 8878 (février 2021) ; « zstd was developed by Yann Collet » [16b]. Sa
  nationalité n'est pas dans les sources lues : non citée.
- « PNG pour les schémas, JPEG pour les photos » : conseil pratique ; Wallace
  présente JPEG pour les images « continuous-tone » ; RFC 2083, PNG sans perte.
- « Chaque passage avec perte ajoute ses propres approximations » : déduction
  de Wallace (quantification « many-to-one », irréversible). Pas de mesure
  sourcée de la dégradation par réenregistrements successifs.

## Sources

1. C. E. Shannon, « A Mathematical Theory of Communication », 1948 — https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf — P — en
2. D. A. Huffman, 1952, fac-similé — http://compression.ru/download/articles/huff/huffman_1952_minimum-redundancy-codes.pdf — P — en
3. Ziv, Lempel 1977 — https://doi.org/10.1109/TIT.1977.1055714 — P — en (métadonnées)
4. Ziv, Lempel 1978 — https://doi.org/10.1109/TIT.1978.1055934 — P — en (métadonnées)
5. Ahmed, Natarajan, Rao 1974 — https://doi.org/10.1109/T-C.1974.223784 — P — en (métadonnées)
6. JPEG, « Overview of JPEG 1 » — https://jpeg.org/jpeg/index.html — S — en ; 6b. « About JPEG » — https://jpeg.org/about.html — S — en ; 6c. UIT-T T.81 — https://www.itu.int/rec/T-REC-T.81-199209-I/en — P — en
7. G. K. Wallace, « The JPEG Still Picture Compression Standard » — https://www.comp.nus.edu.sg/~cs5342/readings/wallace.pdf — R — en
8. RFC 1951 — https://www.rfc-editor.org/rfc/rfc1951 — P — en ; 8b. RFC 1952 — https://www.rfc-editor.org/rfc/rfc1952 — P — en
9. UIT-R M.1677-1 — https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en (PDF lu) — P — en
10. UIT-T T.4 — https://www.itu.int/rec/T-REC-T.4/en (PDF 07/2003 lu) — P — en
11. RFC 2083 — https://www.rfc-editor.org/rfc/rfc2083 — P — en
12. P. Noll, 1997 — https://www.csd.uoc.gr/~hy474/bibliography/MPEG_Audio.pdf — R — en
13. D. Le Gall, 1991 — https://sites.cs.ucsb.edu/~almeroth/classes/W10.290F/papers/legall-acm-91.pdf — R — en
14. UIT-T H.264 — https://www.itu.int/rec/T-REC-H.264 — P — en
15. Fraunhofer IIS, « 30 Years of .mp3 » — https://www.iis.fraunhofer.de/en/magazin/panorama/2025/30-years-of-mp3.html — S — en ; 15b. « mp3 » — https://www.iis.fraunhofer.de/en/ff/amm/consumer-electronics/mp3.html — S — en
16. RFC 7932 — https://www.rfc-editor.org/rfc/rfc7932 — P — en ; 16b. RFC 8878 — https://www.rfc-editor.org/rfc/rfc8878 — P — en (RFC 8478 ouverte pour la date)
17. RFC 9110 — https://www.rfc-editor.org/rfc/rfc9110 — P — en
18. W. D. Jones, « Nasir Ahmed: An Unsung Hero of Digital Media », IEEE Spectrum, 2024 — https://spectrum.ieee.org/compression-algorithms — J — en
19. I. Pivkina, « Discovery of Huffman Codes » — https://www.cs.nmsu.edu/historical-projects/Projects/18920140825Huffman.pdf — R — en
20. UIT-T, biographie de J. L. Mitchell (VICA, 2005) — https://itu.int/ITU-T/worksem/vica/docs/bios/S4_bio1_mitchell.pdf — S — en
21. A. Davis, « Remembering Data Compression Pioneer Jacob Ziv », IEEE Spectrum, 2023 — https://spectrum.ieee.org/remembering-jacob-ziv — J — en
22. « From WinZips to Cat GIFs, Jacob Ziv's Algorithms Have Powered Decades of Compression », IEEE Spectrum, 2021 — https://spectrum.ieee.org/from-winzips-to-cat-gifs-jacob-zivs-algorithms-have-powered-decades-of-compression — J — en
23. W. Ashworth, « Alfred Vail », Linda Hall Library — https://www.lindahall.org/about/news/scientist-of-the-day/alfred-vail/ — S — en
24. libjpeg-turbo, `src/jcparam.c` — https://github.com/libjpeg-turbo/libjpeg-turbo/blob/main/src/jcparam.c (fichier brut lu) — P — en
- [SNT] Programme de SNT (2019), thème « La photographie numérique » — https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/08/5/spe641_annexe_1063085.pdf — P — fr

## Points d'attention

- Aucune source n'a encore de lien d'archive : lancer
  `python3 scripts/sources/archiver.py` (non fait : réseau limité pendant la
  recherche, `web.archive.org` a coupé la connexion).
- Wikipédia n'est pas citée.
- Pas d'illustration de Wikimedia Commons ajoutée (portraits de Joan Mitchell,
  Nasir Ahmed… à chercher, licences à vérifier).
- Femmes citées : Joan L. Mitchell, Suzanne Vega ; histoire mondiale : Inde
  (Ahmed), Israël (Ziv, Lempel), Allemagne (Fraunhofer), comités
  internationaux (ISO, CEI, UIT). Pas de source trouvée pour d'autres
  contributions (Japon, Afrique, Amérique latine) : piste à creuser
  (membres du comité MPEG, par exemple).


## Ajout à l'intégration (24 décembre 2026)

- Greg Roelofs, « History of the Portable Network Graphics (PNG) Format », http://www.libpng.org/pub/png/pnghist.html (lu ; texte de janvier 1997, page modifiée le 20 septembre 2015). Unisys poursuit à partir de 1993 les logiciels qui utilisent LZW ; accord avec CompuServe annoncé le 28 décembre 1994 pour percevoir des redevances sur les logiciels lisant le GIF ; la semaine suivante, tollé sur comp.graphics ; premier brouillon (« PBF ») posté le 4 janvier 1995. Appuie le lien de cause « brevet LZW → PNG » (point V4).
