# Sources : les ondes (Wi-Fi, 4G, 5G)

Dossier du module « Les ondes : Wi-Fi, 4G, 5G » (`/modules/ondes/`).
Recherche du 25 décembre 2026 (avec un assistant d'IA). Légende : P = primaire,
R = recherche, S = site institutionnel ou d'entreprise, J = presse. Sauf mention
contraire, chaque page a été ouverte et lue. Les pages qui n'ont pas pu être
lues sont signalées en fin de dossier.

## 1. Une onde, c'est quoi ? (étape 0)

**Faits clés**

- λ = c / f, c = 299 792 458 m/s (définition du mètre, connaissance commune).
  Longueurs calculées (`src/lib/ondes.ts`) : FM 100 MHz 3,0 m ; 700 MHz
  42,8 cm ; 2,437 GHz 12,3 cm ; 3,5 GHz 8,57 cm ; 5,5 GHz 5,45 cm ; 6,2 GHz
  4,84 cm ; 26 GHz 1,15 cm.
- Affaiblissement en espace libre entre antennes isotropes :
  L = 32,4 + 20 log f(MHz) + 20 log d(km) dB (équation 6) [1]. À 100 m :
  52,4 dB (FM) à 100,7 dB (26 GHz).
- Rayonnements non ionisants, effet établi = échauffement : base des limites
  ICNIRP 1998 reprises par le décret 2002-775 [32] [34].

1. UIT-R, Recommandation P.525-5 (11/2024), PDF en français —
   https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.525-5-202411-I!!PDF-F.pdf
   (lu) ; fiche : https://www.itu.int/rec/R-REC-P.525/en — P

## 2. Mettre des bits sur une onde (étape 1)

**Faits clés**

- 5G NR : modulations descendantes de QPSK à 1024QAM, montantes jusqu'à 256QAM
  (§ 5.1) [2].
- Wi-Fi 6 : 1024-QAM et OFDMA ; Wi-Fi 7 : 4K-QAM (4096), canaux de 320 MHz en
  6 GHz [3].
- Constellations de l'animation : QAM carrée, code de Gray, puissance moyenne 1,
  bruit gaussien ; graine fixe (reproductible). Exemple du repli : 12 symboles,
  σ = 0,14 (signal/bruit ≈ 14 dB) : 0 erreur en 4-QAM, 1 en 16-QAM, 7 en 64-QAM.
- CSIRO : équipe John O'Sullivan, Terry Percival, Diet Ostry, Graham Daniels,
  John Deane (radiophysique, radioastronomie) ; 220 M$ en 2012 (AT&T, Verizon,
  T-Mobile), 205 M$ en 2009 (14 entreprises), 23 licenciés, plus de 430 M$ ;
  « many of the major communications companies around the world were trying to
  solve the same problem » [4]. La devise n'est pas précisée par l'article
  (probablement des dollars australiens) : le module écrit « dollars ».
- Brevet US 5 487 069 « Wireless LAN », délivré le 23 janvier 1996, dépôts
  1992-1993 ; principe : découper sur plusieurs fréquences pour résister aux
  trajets multiples ; Radiata ; brevet antérieur proche de Wi-LAN (Canada) ;
  procès au Texas depuis 2005, réexamens ; l'auteur défend le CSIRO [5].
- Controverse : Joe Mullin (CSIRO absent de la première norme 802.11), Florian
  Mueller (« government-funded patent troll »), Craig Tyler (« CSIRO is a
  troll. But who cares? »), choix du tribunal texan ; Summerfield : idée reprise
  dans 802.11a/g « because no better solution was put forward » [6].

2. 3GPP / ETSI, TS 38.300 v17.0.0 —
   https://www.etsi.org/deliver/etsi_ts/138300_138399/138300/17.00.00_60/ts_138300v170000p.pdf — P — en
3. Wi-Fi Alliance, « Wi-Fi CERTIFIED 7 » —
   https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7 — S — en
4. J. Norrie, « Patently Australian: CSIRO settles suits over Wi-Fi », The
   Conversation, 31 mars 2012 —
   https://theconversation.com/patently-australian-csiro-settles-suits-over-wi-fi-6184 — J — en
5. M. Summerfield, « The Story Behind CSIRO's Wi-Fi Patent 'Windfall' »,
   Patentology, 5 avril 2012 —
   https://blog.patentology.com.au/2012/04/story-behind-csiros-wi-fi-patent.html — J — en
6. iTnews, « Defining the patent troll », page 2 —
   https://www.itnews.com.au/news/defining-the-patent-troll-302655/page2 — J — en

## 3. Bandes et canaux ; Hedy Lamarr (étape 2)

**Faits clés**

- Canal n à 2,4 GHz : 2 407 + 5n MHz (canal 14 : 2 484) ; 5 GHz : 5 000 + 5n ;
  6 GHz : 5 950 + 5n [7].
- Règles françaises dans la base réglementaire de Linux (pays FR) :
  2 400-2 483,5 MHz (100 mW) ; 5 150-5 250 (200 mW, intérieur) ; 5 250-5 350
  (100 mW, intérieur, DFS) ; 5 470-5 725 (500 mW, DFS) ; 5 945-6 425 (intérieur,
  basse puissance) [8]. Sert de recoupement, pas de source réglementaire.
- Arcep, décision 2021-2184 : bande 5 945-6 425 MHz (480 MHz) ouverte aux RLAN,
  base non exclusive, en application de la décision (UE) 2021/1067 [9].
- Consultation Arcep de septembre 2025 : tableau des bandes RLAN en vigueur
  (2 400-2 483,5 intérieur et extérieur ; 5 150-5 350 intérieur, extérieur sous
  conditions ; 5 470-5 725 ; 5 945-6 425) et projet de transposition de la
  décision (UE) 2025/913 [10]. L'adoption finale n'a pas été vérifiée.
- Trois canaux sans chevauchement à 2,4 GHz : 1, 6 et 11 ; 13 canaux en Europe ;
  plan 1-5-9-13 « small amount of frequency overlap » ; même canal = « co-channel
  interference/cooperation » (les radios s'attendent), canaux qui se chevauchent
  = « adjacent cell interference » (corruption de données) [11]. Source
  d'entreprise (Extreme Networks) : voir V3.
- Largeur de canal de 20 MHz : simplification de l'animation (802.11b occupait
  environ 22 MHz ; non lu dans une source primaire, voir S2).
- Brevet US 2 292 387, « Secret Communication System », Hedy Kiesler Markey et
  George Antheil, déposé le 10 juin 1941, délivré le 11 août 1942 ; torpilles
  radioguidées ; deux rouleaux synchrones de type piano mécanique ; 88 rangées
  → 88 fréquences ; exemple détaillé à 7 fréquences ; « remote control of the
  torpedo … is old » [12]. NIHF 2014, EFF 1997 [13]. Dossier déjà fait :
  `docs/sources/informatique.md`, « Mythe : Hedy Lamarr et le Wi-Fi ».
- IEEE 802.11-1997, approuvée le 26 juin 1997 : radios 2,4 GHz FHSS et DSSS,
  et infrarouge [14]. Bluetooth : FHSS, 79 canaux de 1 MHz (Classic), 40 de
  2 MHz (LE) [15].
- Précurseurs du saut de fréquence (Scholtz 1982, Price 1983) : métadonnées
  seulement (voir V2).
- Commandes : `nmcli device wifi list` liste les points d'accès visibles [16] ;
  `netsh wlan show interfaces`, `netsh wlan show networks mode=bssid` [17]. Les
  noms de colonnes `CHAN` et `SIGNAL` de nmcli n'ont pas été vérifiés dans la
  documentation (voir V4).

7. Noyau Linux, `net/wireless/util.c` —
   https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/plain/net/wireless/util.c — P — en
8. wireless-regdb, `db.txt` —
   https://git.kernel.org/pub/scm/linux/kernel/git/wens/wireless-regdb.git/plain/db.txt — P — en
9. Arcep, « Bandes libres : RLAN en bande 6 GHz », 13 décembre 2021 —
   https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/bandes-libres-rlan-bande-6-ghz-131221.html — P
10. Arcep, consultation publique Wi-Fi 6 GHz, septembre 2025 —
    https://www.arcep.fr/uploads/tx_gspublication/consultation-transposition-decision-UE-2025-0913-Wifi-6-GHz_sept2025.pdf — P
11. D. Coleman, « 2.4 GHz Channel Planning », Extreme Networks —
    https://www.extremenetworks.com/resources/blogs/2-4-ghz-channel-planning — S — en
12. Brevet US 2 292 387 (Google Patents et PDF) —
    https://patents.google.com/patent/US2292387A/en — P — en
13. National Inventors Hall of Fame, Hedy Lamarr —
    https://www.invent.org/inductees/hedy-lamarr — S — en
14. IEEE SA, IEEE 802.11-1997 — https://standards.ieee.org/ieee/802.11/1163/ — P — en
15. Bluetooth SIG, Technology Overview —
    https://www.bluetooth.com/learn-about-bluetooth/tech-overview/ — S — en
16. NetworkManager, `nmcli` — https://networkmanager.dev/docs/api/latest/nmcli.html — P — en
17. Microsoft, « Netsh Commands for Wireless Local Area Network (WLAN) » —
    https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc755301(v=ws.10) — P — en

## 4. Écouter avant de parler ; ALOHA ; normalisation (étape 3)

**Faits clés**

- CSMA/CA de 802.11 : détection de porteuse, DIFS, décompte aléatoire, ACK
  explicite après SIFS, fenêtre doublée après échec (CWmin 31, CWmax 1023 en
  802.11b), terminal caché, RTS/CTS [18]. Une autre analyse : fenêtre initiale
  [1, 32], doublée jusqu'à 1 024 ; injustice à court terme [19].
- Simulation (graine 7, 200 tours) : 2 appareils 19 collisions, 90/91 trames,
  canal utile 58 % ; 4 appareils 27 collisions, 46/49/45/33, 66 % ; 8 appareils
  46 collisions, de 4 à 28 trames, 63 %.
- ALOHA : deux canaux de 100 kHz (407,350 et 413,475 MHz), envoi non
  synchronisé, accusé de réception, réémission après délai différent ; paquets
  de 704 bits ; utilisation maximale 1/(2e) ≈ 0,186 [20]. Diffusion en service
  en juin 1971 ; Oahu, Kauai, Maui, Hawaï [21]. Inspiration d'Ethernet,
  ancêtre de GSM, Wi-Fi, 3G, Bluetooth [22].
- IEEE 802.11ax approuvée le 9 février 2021 [23] ; 802.11be le 26 septembre 2024
  [24]. Présidences : Vic Hayes jusqu'en 2000, puis notamment Dorothy Stanley
  jusqu'en 2024, Robert Stacey ensuite [25]. Wi-Fi Alliance créée en 1999, nom
  « Wi-Fi » adopté en 2000 [26].

18. K. Park, CS 422, Purdue — https://cs.purdue.edu/homes/park/cs422-wireless-2-06s.pdf — R — en
19. arXiv 1607.07021 — https://arxiv.org/pdf/1607.07021 — R — en (non cité sur la page)
20. N. Abramson, « The ALOHA System », FJCC 1970 —
    https://people.eecs.berkeley.edu/~pister/290Q/Papers/MAC%20protocols/ALOHA%20abramson%201970.pdf — P — en
21. N. Abramson, « Development of the ALOHANET », 1985 —
    https://www.eng.hawaii.edu/wp-content/uploads/2020/06/abramson1985-Development-of-the-ALOHANET.pdf — P — en
22. Computer History Museum, Revolution —
    https://www.computerhistory.org/revolution/networking/19/381 — S — en
23. IEEE SA, 802.11ax — https://standards.ieee.org/ieee/802.11ax/7180/ — P — en
24. IEEE SA, 802.11be — https://standards.ieee.org/ieee/802.11be/7516/ — P — en
25. IEEE 802.11, Officer Honor Roll — https://www.ieee802.org/11/80211_honor_roll.html — P — en
26. Wi-Fi Alliance, History — https://www.wi-fi.org/who-we-are/history — S — en

## 5. Cellules et antennes ; GSM, 3GPP (étape 4)

**Faits clés**

- Handover NR : le gNB source configure les mesures, le téléphone envoie des
  rapports, « The source gNB decides to handover the UE, based on
  MeasurementReport » (§ 9.2.3.2.1) [2].
- Observatoire ANFR au 1er septembre 2026 (métropole) : 54 698 sites 5G
  autorisés (3,5 GHz 36 896 ; 2 100 MHz 28 371 ; 700 MHz 35 809), 48 975 en
  service ; 4G : 68 817 autorisés, 65 252 en service [27]. Les éditions
  suivantes n'ont pas été trouvées (404 aux adresses supposées) : état au
  25 décembre 2026 = dernier chiffre lu.
- Bande 3,5 GHz : 70 à 90 MHz par opérateur [29].
- GSM : travaux sur une technologie cellulaire européenne harmonisée au début
  des années 1980 sous l'égide de la CEPT, sous-groupe « Groupe Spécial Mobile » ;
  ETSI créé en 1988 ; secrétariat à Paris puis Sophia Antipolis [28a].
  1987 : protocole d'accord GSM signé ; janvier 1988 : création de l'ETSI ;
  premières spécifications GSM en 1988 [28b].
- 3GPP : sept organismes (ARIB, ATIS, CCSA, ETSI, TSDSI, TTA, TTC), créé en
  1998 ; spécifications par contributions des entreprises membres [28c].
- Modèle de l'animation : 46 dBm à l'émission, perte en espace libre à 1 km
  à 1 800 MHz puis 35 dB par décade, route à 300 m des antennes, marge de
  3 dB. Bascules aux km 2,5 (B) et 6,5 (C). Hypothèses pédagogiques (S3).

27. ANFR, Observatoire au 1er septembre 2026 —
    https://www.anfr.fr/fileadmin/mediatheque/documents/Observatoire/0926/Observatoire_mobile_Metropole_1er_sept_2026.pdf — P
28a. 3GPP, GSM history — https://www.3gpp.org/specifications/gsm-history — S — en
28b. ETSI, Our history — https://www.etsi.org/about/history — S — en
28c. 3GPP, Introducing 3GPP — https://www.3gpp.org/about-us/introducing-3gpp — S — en

## 6. Qui attribue les fréquences ? (étape 5)

**Faits clés**

- Fréquences = domaine public de l'État ; l'ANFR gère le spectre, établit le
  tableau national de répartition (déclinaison du Règlement des
  radiocommunications de l'UIT), autorise les sites de plus de 5 W, contrôle
  l'exposition, traite les brouillages ; affectataires : sept administrations,
  l'Arcom et l'Arcep ; l'Arcep attribue aux opérateurs ; bandes libres sans
  demande ; consultations sur les futures attributions [30].
- 5G, bande 3,4-3,8 GHz : appel à candidatures le 31 décembre 2019 ; 4 blocs de
  50 MHz à 350 M€ contre engagements ; enchère principale du 29 septembre au
  1er octobre 2020, 17 tours, 11 blocs de 10 MHz, prix de réserve 70 M€, dernier
  prix 126 M€ ; total 2 786 M€ pour 310 MHz (Orange 90 MHz 854 M€, SFR 80 MHz
  728 M€, Bouygues Telecom 70 MHz 602 M€, Free Mobile 70 MHz 602 M€) ; enchère
  de positionnement le 20 octobre ; autorisations le 12 novembre 2020 [29] [31].

29. Arcep, attribution des fréquences 5G en métropole —
    https://www.arcep.fr/la-regulation/grands-dossiers-reseaux-mobiles/la-5g/attribution-des-frequences-en-metropole.html — P
30. Arcep, « Les fréquences en France » —
    https://www.arcep.fr/la-regulation/grands-dossiers-reseaux-mobiles/les-frequences-en-france.html — P
31. Arcep, communiqué du 1er octobre 2020 —
    https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/5g-011020.html — P

## 7. Ta position (étape 6)

**Faits clés**

- CPCE, art. L34-1 (version en vigueur au 15 juin 2025) : effacement ou
  anonymisation sauf exceptions ; identité civile 5 ans ; données techniques
  d'identification de la source d'une connexion 1 an ; III : injonction du
  Premier ministre (menace grave pour la sécurité nationale) de conserver un an les données de trafic et de
  localisation ; V : localisation seulement pour l'acheminement, sinon
  consentement ; appel d'urgence ; VI : jamais le contenu [35].
- Réponse ministérielle de 2009 : localisation par les relais, quelques
  centaines de mètres en ville à plusieurs kilomètres en zone rurale [37].
  Chiffre ancien : la densité des antennes a augmenté depuis (V5).
- Programme de SNT : « Régler les paramètres de confidentialité d'un téléphone
  pour partager ou non sa position » [42].

## 8. Les ondes et la santé (étape 7)

**Faits clés**

- Décret 2002-775, annexe : 28 V/m (10-400 MHz), 1,375 √f (400-2 000 MHz), 61 V/m
  (2-300 GHz) ; DAS tête et tronc 2 W/kg, corps entier 0,08 W/kg [34].
- Brochure ANFR : limites fondées sur la recommandation européenne et l'ICNIRP
  1998 ; Wi-Fi 61 V/m ; mesures gratuites (environ 3 000 par an) publiées sur
  Cartoradio ; Cartoradio = sites de plus de 5 W et résultats des mesures [32].
- Mesures 2024 : 2 373 lieux ; médiane 0,48 V/m ; moyenne 1,2 V/m ; 68,2 %
  sous 1 V/m ; 3,8 % au-dessus de 6 V/m ; au-delà de 6 V/m, « points
  atypiques » analysés en détail ; maximum 27,1 V/m [33].
- Loi 2015-136, art. 7 : pas de Wi-Fi dans les espaces dédiés à l'accueil des
  moins de 3 ans ; Wi-Fi désactivé hors activités numériques pédagogiques dans
  les classes de primaire [36].
- CIRC, 31 mai 2011 : groupe 2B ; indices « limited » (gliome, neurinome de
  l'acoustique) ; 31 scientifiques de 14 pays ; Jonathan Samet, président du
  groupe : « there could be some risk, and therefore we need to keep a close
  watch » ; mesures pragmatiques (mains libres, SMS) [38].
- Priorités CIRC 2025-2029 : radiofréquences en priorité haute, nouvelles
  données justifiant une réévaluation ; aucune date de réunion trouvée (état au
  25 décembre 2026) [39].
- Revue commandée par l'OMS (Karipidis et al., *Environment International*,
  2024) : plus de 5 000 études examinées, 63 retenues (1994-2022) ; pas
  d'association avec le cancer du cerveau, y compris après 10 ans ou plus [40].
  Article lui-même non ouvert : résumé des auteurs (V1).
- ANSES, 5G (avril 2021) : « peu probable » que la 5G à 3,5 GHz présente de
  nouveaux risques ; 26 GHz : données insuffisantes ; associations : incertitude
  « stupéfiante » ; Lille avait voté un moratoire en octobre 2020 [41a].
  Avis actualisé de février 2022 : conclusions confirmées, 26 GHz en suspens,
  suivi de l'exposition [41b]. EHS (avis du 26 mars 2018) : pas de preuve
  expérimentale solide d'un lien de causalité, souffrance reconnue [41c].
  Les avis de l'ANSES n'ont pas pu être lus directement (V1).

32. ANFR, brochure « exposition aux ondes » —
    https://www.anfr.fr/fileadmin/mediatheque/documents/expace/ANFR-Brochure-exposition-aux-ondes.pdf — P
33. ANFR, analyse des mesures 2024 —
    https://www.anfr.fr/fileadmin/user_upload/2025_Analyse_mesures_2024_vf.pdf — P
34. Décret 2002-775, annexe (Légifrance) —
    https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006427413 — P
35. CPCE, art. L34-1 — https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051741279 — P
36. Loi 2015-136, art. 7 — https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000030214114 — P
37. Assemblée nationale, QE 28047 (JO du 27 janvier 2009) —
    https://www.assemblee-nationale.fr/dyn/13/questions/QANR5L13QE28047.pdf (PDF lu) — P
38. CIRC, communiqué n° 208 — https://www.iarc.who.int/wp-content/uploads/2018/07/pr208_E.pdf — P — en
39. Groupe consultatif des Monographies du CIRC, Lancet Oncology 2024 —
    https://pmc.ncbi.nlm.nih.gov/articles/PMC12640648/ — R — en
40. S. Loughran et K. Karipidis, « Mobile phones are not linked to brain
    cancer », republié par l'université de Wollongong, 4 septembre 2024 —
    https://www.uow.edu.au/media/2024/mobile-phones-are-not-linked-to-brain-cancer.php — J — en
41a. Maire-info, 21 avril 2021 — https://www.maire-info.com/imprimer2.php?param=25246 — J
41b. Siècle Digital, 18 février 2022 —
     https://siecledigital.fr/2022/02/18/lanses-confirme-que-la-5g-nentrainera-pas-de-nouveaux-risques-pour-la-sante/ — J
41c. Assemblée nationale, QE 17569 (JO du 14 mai 2019) —
     https://questions.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE17569.pdf (PDF lu) — P
42. Programme de SNT (2019) —
    https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/08/5/spe641_annexe_1063085.pdf — P

## Ce qui n'a pas pu être lu

- anses.fr : erreur TLS puis page de vérification anti-robots, non contournée.
  Les avis de 2018, 2021 et 2022 sont cités par des relais (41a, 41b, 41c).
- Article de Karipidis et al. (2024) : non ouvert ; texte des auteurs (40).
- Scholtz (1982) et Price (1983) : métadonnées Crossref seulement (non cités
  sur la page ; la phrase « d'autres travaux antérieurs ou parallèles » s'appuie
  sur le dossier `informatique.md`).
- csiro.au, csiropedia, nma.gov.au, gsma.com (403 ou 503) ; arpansa.gov.au
  (délai dépassé) ; manoa.hawaii.edu (TLS) ; americanscientist.org (503).
- Premier appel GSM (1991, Finlande) : résumé de recherche seulement, non
  utilisé.
- Archives web.archive.org : erreurs 429 pendant la recherche ; seuls les liens
  d'archive déjà présents dans `informatique.md` (brevet, IEEE 802.11-1997)
  sont repris sur la page.
- CNIL, page sur la géolocalisation des applications : téléchargée, non
  analysée, non citée.
