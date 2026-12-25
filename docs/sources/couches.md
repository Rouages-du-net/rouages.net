# Dossier de sources : « Les couches du réseau : OSI et TCP/IP »

Module `src/pages/modules/couches.astro`, données `src/lib/couches.ts` et
`src/data/couches.ts`. Recherche du 25 décembre 2026.

Légende : **P** source primaire (norme, RFC, texte officiel), **R** recherche
ou histoire, **S** site institutionnel. **[lu]** : texte ouvert et lu ;
**[notice]** : seulement la notice ou les métadonnées (Crossref).

## 1. Le modèle OSI

- **Rec. UIT-T X.200 (07/94) | ISO/IEC 7498-1:1994**, texte français
  (PDF de l'UIT, accès libre) — P — **[lu]**.
  https://www.itu.int/rec/T-REC-X.200-199407-I/fr
  - Avant-propos : approuvée le 1er juillet 1994, publiée « sous forme
    identique » comme ISO/CEI 7498-1.
  - § 6.1.2 : les sept couches, « application (couche 7) ; présentation (6) ;
    session (5) ; transport (4) ; réseau (3) ; liaison de données (2) ;
    physique (1) ».
  - Figure 11 : « protocole d'homologue à homologue » ; figure 12 : systèmes
    « relais » qui n'utilisent que les couches basses.
  - § 6.2.1 j : « permettre la modification de fonctions ou de protocoles à
    l'intérieur d'une couche sans que les autres couches en soient
    affectées » ; note du § 6.2.1 : « Il peut s'avérer difficile de prouver
    qu'une stratification particulière est la meilleure des solutions
    possibles. »
  - § 6.3.1 : les services et protocoles de chaque couche « font l'objet de
    normes séparées ».
  - Article 7, rôle de chaque couche (résumés du module) : 7.1.2 (application,
    seul accès à l'environnement OSI), 7.2.2 (présentation, « indépendance
    syntaxique »), 7.3.2 (session, « organiser et synchroniser leur
    dialogue »), 7.4.2 (transport, de bout en bout, « entre systèmes ouverts
    OSI d'extrémité »), 7.5.2 (réseau, « acheminement et relayage »), 7.6.2
    (liaison, détecte et corrige éventuellement les erreurs de la couche
    physique), 7.7.2 (physique, transmission de bits).
  - Unités : la norme parle d'« unité de données de protocole (N) ». Les noms
    trame / datagramme / segment viennent des RFC (voir § 3).
- Page des versions de X.200 à l'UIT : seules les éditions 11/88 et 07/94 y
  figurent — S — **[lu]** — https://www.itu.int/rec/T-REC-X.200/en
- Page ISO de la norme 7498-1 (https://www.iso.org/standard/20269.html) : non
  lue (protection anti-robots). Le texte de l'UIT est identique.
- Moyen mnémotechnique « Pour Le Réseau, Tout Se Passe Automatiquement » :
  présenté comme aide-mémoire, pas comme un fait.

## 2. Le modèle d'internet (TCP/IP)

- **R. Braden (dir.), RFC 1122, *Requirements for Internet Hosts —
  Communication Layers*, octobre 1989** — P — **[lu]** —
  https://www.rfc-editor.org/rfc/rfc1122
  - § 1.1.3 : quatre couches, *Application, Transport, Internet, Link*.
  - Application : « essentially combines the functions of the top two layers
    -- Presentation and Application -- of the OSI reference model » ; pas de
    subdivision. DNS cité parmi les protocoles de soutien (*support
    protocols*, avec SNMP, BOOTP, RARP).
  - Internet : « The datagram or connectionless nature of the IP protocol is a
    fundamental and characteristic feature of the Internet architecture.
    Internet IP was the model for the OSI Connectionless Network Protocol. »
    ICMP « integral part of IP ».
  - Link : « the communication protocol used to interface to that network » ;
    le support physique n'est pas décrit. ARP est traité au § 2.3.2, dans le
    chapitre « Link Layer ».
  - Le module dit « réunit pour l'essentiel » (traduction de *essentially
    combines*). La couche 5 n'est pas citée par la RFC : « pas de case à
    elle » est notre lecture.
- **RFC 1123** (application et soutien), compagnon de la RFC 1122 — P — titre
  vérifié — https://www.rfc-editor.org/rfc/rfc1123
- **R. Bush, D. Meyer, RFC 3439, décembre 2002**, § 3 « Layering Considered
  Harmful » — P — **[lu]** — https://www.rfc-editor.org/rfc/rfc3439 :
  « structured layering implies that the functions of each layer are carried
  out completely before the protocol data unit is passed to the next layer.
  This means that the optimization of each layer has to be done separately »
  ; « One could accuse the layered model (e.g., TCP/IP and ISO OSI) » ;
  « Layering of this type does have various conceptual and structuring
  advantages ».

## 3. Encapsulation : champs et comportements

- **RFC 791** (IPv4, 1981) — P — **[lu]** : TTL (« every module that processes
  a datagram must decrease the TTL by at least one ») ; somme de contrôle de
  l'en-tête « recomputed and verified at each point that the internet header
  is processed » ; champ Protocole (6 = TCP).
- **RFC 1812** (routeurs IPv4, 1995), § 5.3.1 — P — **[lu]** : « When a router
  forwards a packet, it MUST reduce the TTL by at least one » ; à zéro, paquet
  jeté et ICMP *Time Exceeded* envoyé à la source.
- **RFC 8200** (IPv6, 2017) — P — **[lu]** : *Hop Limit* « Decremented by 1 by
  each node that forwards the packet » ; pas de somme de contrôle dans
  l'en-tête IPv6 (format de l'en-tête, § 3).
- **RFC 9293** (TCP, 2022) — P — titre et terme *segment* (déjà utilisé dans
  `entree-a-la-page`).
- **RFC 894** (C. Hornig, 1984) — P — **[lu]** : « IP datagrams are transmitted
  in standard Ethernet frames. The type field of the Ethernet frame must
  contain the value hexadecimal 0800 » ; Ethernet « 48-bit addresses ».
- **RFC 826** (D. Plummer, 1982, ARP) — P — **[lu]** : « 48.bit Ethernet
  address ».
- **IEEE Registration Authority**, page MAC (MA-L : « includes an OUI ») et
  page OUI (« 24-bit ») — S — **[lu]** —
  https://standards.ieee.org/products-programs/regauth/mac/ . Le module dit
  « la première moitié est en général un identifiant de fabricant » : « en
  général » parce qu'il existe des adresses administrées localement (et
  aléatoires sur les téléphones), point non développé.
- **IEEE 802.11-2020**, notice : titre « Wireless LAN Medium Access Control
  (MAC) and Physical Layer (PHY) Specifications » — P — **[notice]** —
  https://standards.ieee.org/ieee/802.11/7028/ . IEEE 802.3 : notice ouverte,
  titre non extrait ; le module dit seulement que 802.3 couvre aussi les deux
  couches basses, comme le glossaire existant.
- **FCS** (contrôle d'erreur de 32 bits en fin de trame Ethernet) : norme
  IEEE 802.3 non lue (payante). Fait très établi ; à confirmer par le·la
  relecteur·rice si besoin (voir grille, V3).
- **Table du commutateur** (adresse MAC → prise) : décrite sans détail
  (apprentissage non affirmé), norme IEEE 802.1D/802.1Q non lue.
- **Documentation du noyau Linux**, *IP Sysctl* — P — **[lu]** :
  « ip_default_ttl … Default: 64 (as recommended by RFC1700) ».
- **RFC 6335**, § 6 : ports dynamiques 49152-65535 — P — **[lu]** (le port
  source 52100 de l'animation est dans cette plage).
- **Adresses d'exemple** : RFC 5737 (192.0.2.0/24, 198.51.100.0/24) — P —
  **[lu]** ; RFC 9542, § 2.1.4, adresses MAC de documentation
  « 00-00-5E-00-53-00 through 00-00-5E-00-53-FF » — P — **[lu]** ; nom
  `example.org` : RFC 2606 (déjà cité ailleurs sur le site).

## 4. Débordements

- **RFC 8446** (TLS 1.3, 2018) — P — **[lu]** : « TLS is application protocol
  independent; higher-level protocols can layer on top of TLS
  transparently » ; seul besoin : un transport fiable et ordonné.
- **RFC 9000** (QUIC, 2021) — P — **[lu]** : « QUIC integrates the TLS
  handshake » ; « QUIC packets are carried in UDP datagrams [UDP] to better
  facilitate deployment in existing systems and networks ».
- **RFC 3022** (NAT traditionnel, 2001) — P — **[lu]** (résumé) : traduction
  d'adresse et de ports TCP/UDP.
- **RFC 2003** (IP dans IP, 1996) — P — **[lu]** (résumé) : un datagramme IP
  « encapsulated (carried as payload) within an IP datagram ».
- Tor : renvoi au module `dark-net` (étape « oignon »), sans nouveau fait.

## 5. Histoire : la guerre des protocoles

- **A. L. Russell, « OSI: The Internet That Wasn't », *IEEE Spectrum*, juillet
  2013 (numéro d'août 2013)** — R — **[lu]** —
  https://spectrum.ieee.org/osi-the-internet-that-wasnt
  - 1972 : INWG, présidé par Vint Cerf ; membres actifs dont Alex McKenzie,
    Donald Davies, Roger Scantlebury, Louis Pouzin et Hubert Zimmermann.
    Promotion du datagramme de Pouzin.
  - 1975 : proposition de l'INWG rejetée par le CCITT ; Cerf quitte la
    présidence fin 1975 et rejoint Bob Kahn à l'ARPA.
  - 1977 : à la demande de représentants de l'industrie informatique
    britannique (soutenus par les États-Unis et la France), l'ISO crée un
    comité ; président : Charles Bachman (prix Turing quatre ans plus tôt) ;
    vision inspirée « by IBM's Systems Network Architecture in particular ».
  - Zimmermann, « a veteran of Cyclades and INWG » ; compromis : options
    « connectionless » et circuits virtuels incluses toutes deux.
  - « published the OSI reference model as an international standard in
    1984 » (la frise du même article indique « May 1983 » pour ISO 7498 :
    **écart interne** ; le module retient 1984, date de publication ; voir
    grille V1).
  - 1985 : recommandation du National Research Council ; 1988 : le
    département du Commerce impose OSI pour les achats fédéraux après
    août 1990.
  - 1er janvier 1983 : passage de l'ARPANET à TCP/IP.
  - Normes OSI vendues sur papier par l'ISO, « one copy at a time » ;
    protocoles d'internet gratuits.
  - Juillet 1992 : « palace revolt », rejet de CLNP comme remplaçant d'IPv4.
  - Citations : Einar Stefferud, « OSI is a beautiful dream, and TCP/IP is
    living it! » ; Marshall Rose (1990), « OSI technology is ugly in
    comparison to Internet technology » ; l'article défend l'apport d'OSI
    (formation d'une génération d'ingénieur·es) et les « contradictions » de
    l'ouverture.
- **H. Zimmermann, « OSI Reference Model—The ISO Model of Architecture for
  Open Systems Interconnection », *IEEE Trans. Commun.* 28(4), avril 1980,
  p. 425-432**, DOI 10.1109/TCOM.1980.1094702 — P — **[notice]** (Crossref).
- **J. D. Day, H. Zimmermann, « The OSI reference model », *Proc. IEEE* 71(12),
  1983, p. 1334-1340**, DOI 10.1109/PROC.1983.12775 — R — **[notice]**
  (Crossref).
- **RFC 675** (décembre 1974) remercie G. LeLann, M. Elie et H. Zimmermann, de
  l'équipe CYCLADES — P — déjà vérifié dans `docs/sources/internet.md`.
- **NIST, FIPS PUB 146-2 (avis de modification du 20 juin 1995, reprise du
  *Federal Register* du 15 mai 1995)** — P — **[lu]** —
  https://nvlpubs.nist.gov/nistpubs/Legacy/FIPS/fipspub146-2.pdf : « modifies
  FIPS 146-1 by removing the requirement that Federal agencies specify GOSIP
  protocols » ; normes ouvertes « such as those developed by the Internet
  Engineering Task Force (IETF), the [ITU-T] and [ISO] ».
- **RFC 5280** (2008) — P — **[lu]** : X.509 « first published in 1988 as part
  of the X.500 directory recommendations ».
- **RFC 1195** (R. Callon, décembre 1990) — P — **[lu]** : IS-IS d'OSI adapté
  au routage TCP/IP ; **RFC 1142** (1990), republication d'ISO DP 10589 — P —
  **[lu]** (en-tête).
- **Internet Hall of Fame, « Radia Perlman »** — S — **[lu]** : « The particular
  protocol she designed in the 1980s (IS-IS) continues to flourish for routing
  IP today » ; arbre couvrant pour Ethernet. Article de 1985 : déjà au dossier
  `internet.md`.

## 6. Vérifie toi-même

- `ip address` : https://man7.org/linux/man-pages/man8/ip-address.8.html — P —
  **[lu]** ; `ss` : https://man7.org/linux/man-pages/man8/ss.8.html — P —
  **[lu]** (« ss is used to dump socket statistics … similar to netstat ») ;
  `ip neigh` et `arp -a` : usage courant, pages de manuel non citées.
- Windows : `ipconfig /all` (« Affiche la configuration TCP/IP complète ») et
  `netstat -n` (« Affiche les connexions TCP actives … numériquement »),
  documentation Microsoft en français — P — **[lu]**. Libellé « Adresse
  physique » : interface française de Windows, non vérifié dans la
  documentation.
- Wireshark : FAQ (« released under the GNU General Public License version
  2 ») et page *About* (projet commencé en 1998) — S — **[lu]** —
  https://www.wireshark.org/faq.html . Libellés du panneau (« Ethernet II »,
  « Internet Protocol »…) : ceux de l'interface anglaise, à vérifier par le·la
  relecteur·rice.

## 7. Programmes scolaires (fiche profs)

- NSI première (BO spécial n° 1 du 22 janvier 2019), « Architectures
  matérielles et systèmes d'exploitation » : « Mettre en évidence l'intérêt du
  découpage des données en paquets et de leur encapsulation » ; commentaire :
  « Le lien est fait avec ce qui a été vu en classe de seconde sur le protocole
  TCP/IP » — P — **[lu]** — https://eduscol.education.fr/document/30007/download
- SNT, « Distinguer le rôle des protocoles IP et TCP » et BTS SIO, « Concevoir
  une solution d'infrastructure réseau » : intitulés repris des fiches
  existantes (`src/data/profs.ts`).

## Wikipédia

- EN « Protocol Wars » : **Good article** (catégorie vérifiée par l'API le
  25 décembre 2026) — cité en « pour aller plus loin ».
- EN « OSI model », « Internet protocol suite » : sans label. FR « Modèle
  OSI » : label non vérifié (API limitée, erreur de débit) ; non cité.

## Points d'attention

- Date de la norme ISO 7498 : 1983 ou 1984 selon la frise et le texte de
  Russell ; le module dit 1984.
- « TCP/IP déjà en service, et gratuit » : formulation tirée de Russell (et du
  témoignage de Marc Levilion qu'il rapporte).
- Le module ne dit pas qu'OSI a « échoué » sans nuance : il présente aussi
  l'avis de Russell et les héritages (X.509, IS-IS).
- Zimmermann « y joue un grand rôle » : Russell le présente comme « other
  active member » et artisan de l'alliance avec le CCITT.
