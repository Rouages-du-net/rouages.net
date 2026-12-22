# Jeux maison : Le routeur, Casse le code, Entraîne ton neurone

Dossier de sources des trois mini-jeux ajoutés le 22 décembre 2026
(`/jeux/routeur/`, `/jeux/casse-le-code/`, `/jeux/neurone/`). Mécaniques et
univers propres au site ; logique dans `src/lib/routeur.ts`,
`src/lib/casse-le-code.ts`, `src/lib/neurone.ts`, testée dans
`tests/unit/jeux.test.ts` et `tests/navigateur/jeux.spec.ts`.

Légende : **[lu]** texte ouvert et lu le 22 décembre 2026 ; **[méta]** seules
les métadonnées (notice, DOI) ont été vues ; **[repris]** source lue lors d'un
dossier antérieur du site, non rouverte ce jour.

## 1. Le routeur

- **TTL** : champ de 8 bits ; « every module that processes a datagram must
  decrease the TTL by at least one » ; à 0, le datagramme est détruit.
  RFC 791 (1981), § 3.1 — https://www.rfc-editor.org/rfc/rfc791 **[lu]**
- **Routeurs** : « Each router … MUST decrement the TTL by at least one » ; si
  le TTL tombe à 0, le paquet est détruit et un ICMP Time Exceeded, code 0,
  est envoyé à la source ; « the TTL is effectively a hop count limit ».
  Choix de route par plus longue correspondance (« longest match »).
  RFC 1812 (1995), § 5.3.1 — https://www.rfc-editor.org/rfc/rfc1812 **[lu]**
- **ICMP Time Exceeded** : RFC 792 (1981) — https://www.rfc-editor.org/rfc/rfc792 **[lu]**
- **IPv6 Hop Limit** : « Decremented by 1 by each node that forwards the
  packet ». RFC 8200 (2017) — https://www.rfc-editor.org/rfc/rfc8200 **[lu]**
- **OSPF, état de liens** : base de données d'état de liens identique dans
  chaque routeur, diffusée par inondation ; chaque routeur construit « a tree
  of shortest paths with itself as root » (algorithme de Dijkstra, § 16.1) ;
  coût de sortie d'interface ; RouterDeadInterval « some multiple of the
  HelloInterval (say 4) ». RFC 2328 (1998) — https://www.rfc-editor.org/rfc/rfc2328 **[lu]**
- **RIP, vecteur de distance** : métrique 16 = « infinity » ; problème du
  « counting to infinity ». RFC 2453 (1998) — https://www.rfc-editor.org/rfc/rfc2453 **[lu]**
- **Dijkstra 1959** : DOI 10.1007/BF01386390 **[méta]** (voir `ia-chercher.md`).
- Simplifications assumées et dites dans la page : une seule destination, pas
  de préfixes, pas de partage de charge (ECMP) ; les coûts du réseau sont
  choisis pour éviter les égalités. BGP seulement mentionné.

## 2. Casse le code

- **Al-Kindi**, analyse des fréquences, vers 850 : M. I. Al-Suwaiyel, « Arab
  Origins of Cryptology », Muslim Heritage, 2018 — **[repris]** de
  `se-proteger.md` (le 22 décembre 2026, le site renvoie une page de
  vérification anti-robot ; capture Wayback non joignable depuis
  l'environnement).
- **Bellaso 1553, Vigenère 1586** : P. Bonavoglia, « Trithemius, Bellaso,
  Vigenère: Origins of the Polyalphabetic Ciphers », HistoCrypt 2020 —
  https://ep.liu.se/ecp/171/007/ecp2020_171_007.pdf **[lu]**
- **Kasiski 1863, Babbage non publié** : C.-K. Shene, Michigan Tech, « Kasiski's
  Method » — https://pages.mtu.edu/~shene/NSF-4/Tutorial/VIG/Vig-Kasiski.html **[lu]**
  (date de Babbage contestée : non reprise).
- **Indice de coïncidence, Friedman 1922** : même auteur, « Index of
  Coincidence » — https://pages.mtu.edu/~shene/NSF-4/Tutorial/VIG/Vig-IOC.html **[lu]** ;
  W. F. Friedman, *The Index of Coincidence and Its Applications in
  Cryptanalysis*, réédition Aegean Park Press 1987 —
  https://cryptomuseum.com/people/friedman/files/TIOC_Aegean_1987.pdf **[lu]**
  (introduction).
- **AES** : FIPS 197 (2001, mise à jour 2023) — https://csrc.nist.gov/pubs/fips/197/final **[lu]**
  (clés de 128, 192, 256 bits ; 10 tours pour 128 bits). Vecteur de test de
  l'annexe C.1 (clé 000102…0f, clair 00112233…ff, chiffré
  69c4e0d86a7b0430d8cdb78070b4c55a) lu dans l'édition de 2001 —
  https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.197.pdf **[lu]** ; il sert de
  test unitaire au code WebCrypto du jeu.
- **Concours AES, Daemen et Rijmen, 12 pays, sans redevances, 2^128 ≈ 340
  undecillions** : NIST, communiqué du 4 décembre 2001 **[lu]**.
- **Meilleure attaque connue** : A. Bogdanov, D. Khovratovich, C. Rechberger,
  « Biclique Cryptanalysis of the Full AES », ePrint 2011/449, complexité
  2^126.1 pour AES-128 — https://eprint.iacr.org/2011/449 **[lu]** (résumé).
- **DES cassé en 56 heures (juillet 1998)** : EFF, DES Cracker FAQ **[lu]**.
- **Kerckhoffs 1883** : Ph. Guillot, BibNum, 2013 — https://journals.openedition.org/bibnum/555 **[lu]** (résumé de l'éditeur avec la citation).
- **Diffie-Hellman 1976** : PDF scanné sur le site de Hellman **[méta]** (PDF ouvert, sans couche texte).
- **Elizebeth Smith Friedman**, plus de 12 000 messages pour les garde-côtes
  entre 1928 et 1930 : George C. Marshall Foundation **[lu]**.
- **Avalanche** : nombre de bits changés mesuré dans le jeu (test unitaire :
  entre 40 et 88 bits sur 128 pour une lettre changée).

## 3. Entraîne ton neurone

- **Rosenblatt 1958**, *Psychological Review* 65(6) — DOI 10.1037/h0042519 **[méta]**
  (page APA PsycNet) ; chronologie dans `ia.md` **[repris]**.
- **McCulloch et Pitts 1943** — DOI 10.1007/BF02478259 **[méta]**.
- **Théorème de convergence** : Novikoff 1962, PDF ouvert —
  https://cs.uwaterloo.ca/~y328yu/classics/novikoff.pdf (image sans couche
  texte : **[méta]**) ; énoncé lu chez Olazaran ci-dessous.
- **XOR, unité cachée connue avant 1969, problème de l'entraînement des
  couches cachées, financements, rétropropagation dans les années 1980** :
  M. Olazaran, « A Sociological History of the Neural Network Controversy »,
  *Advances in Computers* 37, 1993 — https://gwern.net/doc/ai/nn/1993-olazaran.pdf **[lu]**
  (p. 351-352 sur XOR et les couches cachées ; parité et connexité analysées par
  Minsky et Papert).
- **XOR et réseau à une couche cachée de deux unités** : Goodfellow, Bengio,
  Courville, *Deep Learning*, § 6.1 — https://www.deeplearningbook.org/contents/mlp.html **[lu]**.
- *Perceptrons* (Minsky et Papert, 1969) : page de l'éditeur MIT Press
  inaccessible (403) ; le livre n'est cité qu'à travers Olazaran.
- Données des messages (part de majuscules, nombre de liens) : inventées pour
  le jeu, et dites telles dans la page.
