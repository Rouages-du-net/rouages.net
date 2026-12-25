# Relecture : Les couches du réseau : OSI et TCP/IP (`/modules/couches/`)

- Page : `src/pages/modules/couches.astro`
- Animations : `src/components/animations/couches/Encapsulation.astro`, `Classer.astro` (données et calculs : `src/lib/couches.ts` ; carte des modules : `src/data/couches.ts` ; testés par `tests/unit/couches.test.ts` ; parcours dans `tests/navigateur/interactions.spec.ts`)
- Dossier de sources : `docs/sources/couches.md`
- Date de vérification affichée : 25 décembre 2026 (`<MiseAJour date="2026-12-25" />`, identique à `verifie` de `<Sources>`) ; évolutif : non.
- Préparée le 25 décembre 2026 (avec un assistant d'IA), en même temps que le module ; voir `docs/relecture/README.md`
- Composant modifié pour ce module : `Etape` affiche désormais le contenu sans slot (liste des sept couches, carte des modules) à tous les niveaux, sous le texte.

## 1. Faits à vérifier

- [ ] **F1** · étape « Pourquoi des couches ? », 🔴 : service / protocole, « protocole d'homologue à homologue » ; citations du § 6.2.1 j (« permettre la modification… ») et de sa note (« difficile de prouver… »). Source : X.200 (1994), texte français, § 6.2.1 et figure 11.
- [ ] **F2** · étape « Pourquoi des couches ? », mythe : une carte réseau fait le travail des couches 1 et 2, le système d'exploitation celui des couches 3 et 4. Source : aucune citée (description courante) ; voir V5.
- [ ] **F3** · étape « Les sept couches », liste et 🔴 : noms et numéros des sept couches ; rôles résumés ; « font l'objet de normes séparées » (§ 6.3.1) ; unité de données de protocole (N). Source : X.200, § 6.1.2, 6.3.1, article 7. Les résumés de rôle sont nos reformulations (voir S1).
- [ ] **F4** · étape « Les sept couches », 🟡 et 🔴 : couches 1 à 3 dans chaque appareil traversé, 4 à 7 aux deux bouts ; trame (RFC 894, *frame*), datagramme (RFC 791), segment (RFC 9293). Source : X.200, figure 12 et § 7.4.2.3 ; RFC citées.
- [ ] **F5** · étape « Les sept couches », « Vérifie toi-même » : Wireshark libre, GNU GPL v2 ; panneau des détails couche par couche, libellés « Frame », « Ethernet II »… Source : FAQ Wireshark (licence) ; libellés non vérifiés dans une documentation (voir V6).
- [ ] **F6** · étape « TCP/IP », 🔴 : RFC 1122, octobre 1989, quatre couches ; application qui « réunit pour l'essentiel » présentation et application d'OSI ; liaison sans description du support ; datagramme « fondamental » ; ICMP partie intégrante d'IP. Source : RFC 1122, § 1.1.3.
- [ ] **F7** · étape « TCP/IP », 🟡 et tableau : correspondance OSI ↔ TCP/IP ; couche 5 « aucune couche à part ». Source : RFC 1122 (qui ne cite que présentation et application ; la place de la session est notre lecture, voir V2).
- [ ] **F8** · étape « L'enveloppe », animation et 🔴 : adresse MAC de 48 bits ; première moitié en général identifiant de fabricant attribué par l'IEEE ; type `0x0800` pour IPv4 ; FCS en fin de trame. Sources : RFC 894, RFC 826, IEEE RA ; FCS : voir V3.
- [ ] **F9** · étape « L'enveloppe », animation et 🔴 : chaque routeur diminue le TTL d'au moins 1, à zéro paquet jeté et ICMP *Time Exceeded* ; somme de contrôle recalculée en IPv4 ; *Hop Limit* et pas de somme de contrôle en IPv6 ; TTL initial de 64 sous Linux. Sources : RFC 1812 § 5.3.1, RFC 791, RFC 8200, documentation du noyau Linux.
- [ ] **F10** · étape « L'enveloppe », animation : port source 52100 (plage dynamique) ; adresses IP et MAC de documentation ; `example.org`. Sources : RFC 6335, RFC 5737, RFC 9542 § 2.1.4, RFC 2606.
- [ ] **F11** · étape « L'enveloppe », « Vérifie toi-même » : `ip addr`, `ipconfig /all` (libellé « Adresse physique »), `ip neigh` / `arp -a`, `ss -tn`, `netstat -n`, onglet Réseau. Sources : pages de manuel `ip-address`, `ss` ; documentation Microsoft (ipconfig, netstat). Libellé « Adresse physique » et `ip neigh` / `arp -a` non sourcés (voir V6).
- [ ] **F12** · étape « À chacun sa couche », 🔴 et exercice : DNS parmi les protocoles « de soutien » ; ARP au § 2.3.2 de la RFC 1122 ; titre de la norme IEEE 802.11 ; 802.3 couvre aussi les couches 1 et 2. Sources : RFC 1122 ; notice IEEE 802.11-2020.
- [ ] **F13** · exercice `Classer` : réponses acceptées : fibre 1 ; MAC 2 ; commutateur 2 ; Wi-Fi 1 ou 2 ; IP 3 ; routeur 3 ; port 4 ; TCP 4 ; ARP 2 ou 3 ; TLS 5, 6 ou 7 ; QUIC 4 ; HTTP 7 ; DNS 7. Source : RFC 1122, RFC 8446, RFC 9000 ; voir S3.
- [ ] **F14** · étape « Quand ça déborde », 🔴 : TLS « indépendant du protocole d'application », transport fiable et ordonné ; QUIC intègre la poignée de main TLS et circule dans UDP ; NAT traduit adresses et ports (RFC 3022) ; IP dans IP (RFC 2003) ; RFC 3439 de Bush et Meyer, § « Layering Considered Harmful ». Sources : RFC citées.
- [ ] **F15** · étape « La guerre des protocoles », 🟡 : INWG en 1972, présidé par Cerf, avec Pouzin, Zimmermann, Davies ; datagramme ; rejet par le CCITT en 1975 ; Cerf rejoint Kahn. Source : Russell 2013.
- [ ] **F16** · étape « La guerre des protocoles », 🟡 : 1977, comité ISO à la demande de l'industrie britannique, présidé par Charles Bachman, inspiré notamment de SNA d'IBM ; Zimmermann venu de CYCLADES ; norme internationale en 1984 ; options datagramme et circuits virtuels gardées toutes deux ; TCP/IP gratuit, normes OSI vendues sur papier. Source : Russell 2013. Voir V1.
- [ ] **F17** · étape « La guerre des protocoles », 🟡 et 🔴 : en 1988, achats fédéraux OSI exigés à partir d'août 1990 (GOSIP) ; en 1995, FIPS 146-2 supprime l'obligation. Sources : Russell 2013 ; NIST, FIPS 146-2.
- [ ] **F18** · étape « La guerre des protocoles », 🔴 : article de Zimmermann (1980) ; synthèse Day et Zimmermann (1983) ; Zimmermann remercié dans la RFC 675 (1974) ; IP modèle de CLNP (RFC 1122) ; « révolte de palais » de 1992. Sources : Crossref (notices) ; RFC 675 ; RFC 1122 ; Russell 2013.
- [ ] **F19** · étape « La guerre des protocoles », 🔴 et mythe : X.509 publié en 1988 dans la série X.500 (RFC 5280) ; IS-IS conçu par Radia Perlman dans les années 1980, adapté à IP en 1990 (RFC 1195), « sert toujours à router IP » (Internet Hall of Fame).
- [ ] **F20** · étape « La guerre des protocoles », histoire : citations de Stefferud et de Marshall Rose (1990), avis de Russell. Traductions des Rouages du net. Source : Russell 2013.
- [ ] **F21** · étape « La guerre des protocoles », histoire : Radia Perlman, arbre couvrant (1985). Sources : article SIGCOMM '85 ; Internet Hall of Fame (déjà relus pour `entree-a-la-page`).
- [ ] **F22** · étape « Chaque couche sur le site » : chaque renvoi pointe vers une étape qui traite vraiment la couche (lire les 22 renvois de `src/data/couches.ts`) ; « reprise de session » de TLS citée en 🔴 sans source (voir V4).
- [ ] **F23** · glossaire : `modele-osi`, `encapsulation`, `adresse-mac`, `trame`, `ethernet`, `arp` (nouveaux) ; termes réutilisés : `tcp`, `udp`, `paquet`, `routeur`, `commutateur`, `adresse-ip`, `port`, `dns`, `box`, `tls`, `quic`, `nat`, `cookie`. Sources : X.200, RFC 826, RFC 894, IEEE.
- [ ] **F24** · `src/data/profs.ts` : fiche « couches » (1 h à 2 h ; SNT « Distinguer le rôle des protocoles IP et TCP », NSI 1re « … paquets et de leur encapsulation », BTS SIO « Concevoir une solution d'infrastructure réseau ») et trois questions « Teste-toi » (pourquoi, encapsulation, TCP/IP). Source : programme de NSI 1re (lu) ; autres intitulés repris des fiches existantes. Voir V7.

## 2. Points de vigilance

- [ ] **V1** · Date de la norme ISO 7498 : le texte de Russell dit 1984, la frise du même article « May 1983 ». Le module dit « devient une norme internationale en 1984 » et le glossaire « normalisé en 1984 ». Proposition : confirmer avec le catalogue de l'ISO (page non lisible par l'assistant) ou une seconde source.
- [ ] **V2** · Couche 5 : la RFC 1122 ne parle que des couches 6 et 7. « Pas d'équivalent net » / « réparti entre TCP, TLS et les applications » est une lecture courante, non citée. À valider.
- [ ] **V3** · FCS (code de contrôle de 32 bits en fin de trame) : la norme IEEE 802.3 n'a pas été lue (payante). Fait très établi ; trouver une source ouverte si on veut l'appuyer.
- [ ] **V4** · « Reprise de session » de TLS (étape « carte », 🔴) : non sourcée ; existe dans la RFC 8446 (« session resumption »), non citée précisément. À vérifier ou retirer.
- [ ] **V5** · Mythe de l'étape 0 (carte réseau = couches 1 et 2, système = 3 et 4) : simplification sans source ; les cartes modernes délèguent parfois des calculs TCP (déchargement). À valider.
- [ ] **V6** · Libellés d'interface (« Adresse physique » de Windows, panneau de Wireshark) et commandes `ip neigh`, `arp -a` : non vérifiés dans une documentation.
- [ ] **V7** · Fiche profs : le lien BTS SIO est large (bloc 2 SISR). La durée « 1 h à 2 h » est une estimation.
- [ ] **V8** · Articles de Zimmermann (1980) et de Day et Zimmermann (1983) : lus en métadonnées seulement. Les faits qui en dépendent (date, revue) viennent de Crossref.
- [ ] **V9** · Aucune source nouvelle n'a de lien d'archive : lancer `python3 scripts/sources/archiver.py`.
- [ ] **V10** · Histoire : aucune attribution unique (OSI = comités, TCP/IP = groupe) ; acteurs de France, Royaume-Uni, États-Unis ; femme citée : Radia Perlman. Pas de contributeur·rice d'Asie, d'Afrique ou d'Amérique latine trouvé·e dans les sources lues (Russell mentionne seulement des gouvernements d'Asie qui soutenaient OSI, non repris).
- [ ] **V11** · Lien `ondes` (module écrit en parallèle) : tant que `src/pages/modules/ondes.astro` n'existe pas, la carte affiche « (module à venir) » sans lien. À l'intégration : retirer `ondes` de `A_VENIR` dans `src/data/couches.ts` et ajouter l'ancre la plus pertinente (le test unitaire l'exige).

## 3. Simplifications à valider

- [ ] **S1** · Rôles des couches (liste de l'étape 1) : une phrase par couche, reformulée depuis l'article 7 de X.200 ; la couche liaison « détecte » les erreurs (la norme dit « détecte et éventuellement corrige »).
- [ ] **S2** · Animation `Encapsulation` : en-têtes réduits à quelques champs ; HTTP en clair sur le port 80 (la note dit que HTTPS chiffrerait cette partie) ; réseau sans NAT (adresses de documentation, la box est évoquée en 🔴) ; poignée de main TCP et ARP déjà faits ; commutateur seulement côté client.
- [ ] **S3** · Exercice `Classer` : plusieurs réponses acceptées pour Wi-Fi, ARP et TLS ; QUIC accepté seulement en 4 (l'explication dit qu'il déborde).
- [ ] **S4** · Analogie de la lettre (étape 0, 🟡) : limites dites (enveloppe du bas refaite à chaque routeur).

## 4. Animations

- [ ] **A1** · `Encapsulation` (étape 3) : 12 étapes ; descente 7 → 4 → 3 → 2 → 1 chez le client ; commutateur (rien ne change) ; routeur (TTL 64 → 63, nouvelles adresses MAC, adresses IP inchangées) ; remontée 2 → 3 → 4 → 7 chez le serveur. Bits affichés : les 3 premiers octets de l'adresse MAC de destination en binaire (`00000000 00000000 01011110`, testé). Repli : liste des 12 étapes avec les en-têtes en texte.
- [ ] **A2** · `Classer` (étape 4) : 13 éléments, un à la fois ; boutons des couches 7 à 1 ; correction expliquée ; récapitulatif ; pas de score. Repli : liste des 13 éléments avec leur couche et l'explication.
- [ ] **A3** · Aucune animation ne boucle ni ne bouge seule ; tout avance au clic.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Traduction anglaise (`src/pages/en/modules/couches.astro`, animations comprises) relue par une personne anglophone : mêmes faits, mêmes sources, mêmes dates que le français (voir `docs/TRADUCTION.md`).
- [ ] Module validé : ajouter `'couches': '<date>'` dans `src/data/relecture.ts`.
