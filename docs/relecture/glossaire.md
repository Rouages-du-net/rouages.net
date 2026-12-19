# Relecture : Glossaire (`/glossaire/`) et définitions de `src/data/glossaire.ts`

- Page : `src/pages/glossaire.astro` (liste triée de A à Z, ancre `#<id>` par entrée, liens « Voir aussi »)
- Données : `src/data/glossaire.ts` (125 entrées au 18 décembre 2026 : `terme`, `definition`, `voirAussi`)
- Composants : `src/components/Terme.astro` (lien pointillé vers `/glossaire/#<id>` et bulle de définition au survol ou au focus, dans tous les modules) ; les mêmes définitions sont reprises par `/notions/` et `/question/`
- Dossier de sources : aucun dossier propre ; chaque définition se vérifie contre le module qui l'emploie (indiqué pour chaque case) et son dossier dans `docs/sources/`
- Date de vérification affichée : aucune (ni `<MiseAJour>` ni `<Sources>` sur la page)
- Préparée le 18 décembre 2026 (avec un assistant d'IA) ; voir `docs/relecture/README.md`

Le glossaire n'est pas un module : pas de bandeau « en construction » ni d'entrée dans `src/data/relecture.ts`. Une case par définition ; le module indiqué est celui (ou ceux) où le terme est balisé avec `<Terme>` : la définition doit y être juste **et** cohérente avec ce que dit le module.

## 1. Faits à vérifier

### Page

- [ ] **F1** · chapo : « Les mots d'internet, expliqués simplement » (aussi dans la description) · source : `glossaire.ts` (le glossaire couvre aussi l'informatique, l'IA, Linux, les statistiques, les savoirs) → à vérifier (voir V1)
- [ ] **F2** · « Partout sur le site, les termes soulignés en pointillé renvoient ici » · source : `Terme.astro` (soulignement pointillé, lien vers `/glossaire/#<id>`) → à vérifier

### Réseau et web

- [ ] **adresse-ip** · numéro qui identifie une machine sur internet ; IPv4 : quatre nombres (ex. 203.0.113.42) ; IPv6 beaucoup plus longue · source : `adresses-ip`, `client-serveur`, `gouvernance-technique`, `entree-a-la-page` → à vérifier
- [ ] **ipv6** · assez d'adresses pour chaque appareil ; remplace progressivement IPv4, « dont les réserves d'adresses libres sont épuisées » · source : `adresses-ip`, `gouvernance-technique`, `entree-a-la-page` (état d'épuisement par registre, AFRINIC compris) → à vérifier
- [ ] **nom-de-domaine** · se loue auprès d'un bureau d'enregistrement ; traduit en adresse IP par le DNS · source : `entree-a-la-page` → à vérifier
- [ ] **dns** · « l'annuaire décentralisé d'internet », traduit les noms en adresses IP · source : `client-serveur`, `gouvernance-technique`, `entree-a-la-page` → à vérifier
- [ ] **resolveur** · souvent celui du fournisseur d'accès ; interroge les autres serveurs DNS · source : `entree-a-la-page` → à vérifier
- [ ] **serveur-racine** · 13 identités (a à m), 12 organisations, « plus de 2 000 exemplaires (instances) » · source : `entree-a-la-page` (2 046 instances au 28 novembre 2026), `gouvernance-technique` (« des milliers d'instances ») → à vérifier (voir V4)
- [ ] **ttl** · DNS : durée de conservation d'une réponse ; paquet IP : nombre de routeurs qu'il peut encore traverser · source : `entree-a-la-page` → à vérifier
- [ ] **box** · fournie par le FAI ; cuivre ou fibre ; routeur, borne Wi-Fi, « fait souvent du NAT » · source : `entree-a-la-page` → à vérifier
- [ ] **nat** · la box ou l'opérateur fait partager une même adresse publique en réécrivant les adresses des paquets · source : `entree-a-la-page` → à vérifier
- [ ] **paquet** · tout ce qui circule sur internet est découpé en paquets « qui voyagent indépendamment » · source : `entree-a-la-page` → à vérifier
- [ ] **routeur** · choisit vers quel voisin envoyer chaque paquet · source : `entree-a-la-page` → à vérifier
- [ ] **tcp** · numérote, vérifie l'arrivée, renvoie les données perdues, livre dans l'ordre · source : `entree-a-la-page` → à vérifier
- [ ] **udp** · sans accusé de réception ni remise en ordre ; QUIC construit par-dessus · source : `entree-a-la-page` → à vérifier
- [ ] **quic** · chiffré, sur UDP, fait le travail de TCP et TLS « en économisant un aller-retour », porte HTTP/3 · source : `entree-a-la-page` → à vérifier
- [ ] **tls** · chiffre la connexion et vérifie l'identité du serveur ; « le S de HTTPS et le cadenas » · source : `entree-a-la-page` → à vérifier
- [ ] **certificat** · signé par une autorité de certification ; ne garantit pas l'honnêteté du site · source : `entree-a-la-page` → à vérifier
- [ ] **diffie-hellman** · « Méthode (1976) » pour fabriquer une clé commune sans l'envoyer · source : `entree-a-la-page` (Diffie et Hellman 1976, Merkle, GCHQ) → à vérifier (voir V5)
- [ ] **bgp** · les grands réseaux s'annoncent les adresses qu'ils savent atteindre ; « tient » internet ensemble · source : `etats-regulation`, `entree-a-la-page` → à vérifier
- [ ] **point-echange** · souvent dans un datacenter ; exemple en France : France-IX · source : `entree-a-la-page` → à vérifier
- [ ] **cable-sous-marin** · « L'immense majorité du trafic intercontinental passe par ces câbles, pas par satellite » · source : `entree-a-la-page`, `materialite` → à vérifier
- [ ] **http** · requête « GET / », réponse « 200 OK » · source : `client-serveur`, `entree-a-la-page` → à vérifier
- [ ] **code-http** · 200, 404, 500, 503 et leur sens · source : `client-serveur`, `entree-a-la-page` → à vérifier
- [ ] **serveur** · programme qui attend des demandes, par extension l'ordinateur ; « N'importe quel ordinateur peut être serveur » · source : `client-serveur`, `entree-a-la-page` → à vérifier
- [ ] **hebergeur** · loue de la place sur ses serveurs ; un serveur peut héberger de nombreux sites · source : `entree-a-la-page` → à vérifier
- [ ] **client** · le programme qui demande, ouvre la connexion et envoie la requête · source : `client-serveur` → à vérifier
- [ ] **url** · protocole, serveur, port éventuel, chemin (exemple `https://cours.example/reseau/ports.html`) · source : `client-serveur` → à vérifier
- [ ] **port** · numéro du programme destinataire ; « Le web chiffré utilise le port 443 » · source : `client-serveur` → à vérifier
- [ ] **https** · HTTP protégé par TLS ; le cadenas ne garantit pas l'honnêteté du site · source : `client-serveur` → à vérifier
- [ ] **sftp** · transfert dans une connexion SSH (port 22) ; pas une version de FTP ; FTP + TLS = FTPS · source : `client-serveur` → à vérifier
- [ ] **navigateur** · exemples Firefox, Chrome, Safari, Edge ; demande les fichiers puis dessine la page · source : aucun module (terme jamais balisé) → à vérifier (voir V3)
- [ ] **requete** · « Une seule page web en déclenche souvent des dizaines » · source : aucun module (terme jamais balisé) → à vérifier (voir V3)
- [ ] **html** · décrit la structure d'une page · source : `entree-a-la-page` → à vérifier
- [ ] **css** · décrit l'apparence d'une page · source : `entree-a-la-page` → à vérifier
- [ ] **dom** · arbre construit à partir du HTML, modifiable par les scripts · source : `entree-a-la-page` → à vérifier
- [ ] **script** · petit programme « (en JavaScript) » exécuté par le navigateur · source : aucun module (terme jamais balisé) → à vérifier (voir V3)
- [ ] **cache** · copie de ce qu'on a déjà obtenu pour ne pas le redemander · source : `entree-a-la-page` → à vérifier
- [ ] **cookie** · le site enregistre une information dans le navigateur ; cookies tiers « servent souvent au pistage » · source : `entree-a-la-page` → à vérifier
- [ ] **datacenter** · bâtiment de serveurs avec alimentation, refroidissement, raccordement · source : `entree-a-la-page`, `materialite` → à vérifier
- [ ] **fai** · « Entreprise ou association » qui te relie à internet · source : `entree-a-la-page` → à vérifier
- [ ] **registre** · gère une extension ; Verisign pour .net, l'Afnic pour .fr · source : `entree-a-la-page` → à vérifier
- [ ] **autorite-certification** · vérifie le contrôle du domaine, signe le certificat ; liste des autorités acceptées par les navigateurs (ex. Let's Encrypt) · source : aucun module (terme jamais balisé ; `entree-a-la-page` en parle) → à vérifier (voir V3)
- [ ] **commutateur** · relie les machines d'un même réseau ; ne choisit pas de route à travers internet · source : aucun module (terme jamais balisé) → à vérifier (voir V3)
- [ ] **anycast** · même adresse annoncée depuis de nombreux endroits ; « ta requête arrive au serveur le plus proche » ; utilisé par les serveurs racine · source : `gouvernance-technique` → à vérifier (voir S2)
- [ ] **sni** · le navigateur indique « en clair » le nom du site au début d'une connexion HTTPS ; permet de filtrer · source : `etats-regulation` (le module `entree-a-la-page` cite l'exception ECH, RFC 9849) → à vérifier (voir V6)
- [ ] **vpn** · tunnel chiffré jusqu'à un serveur ; cache le trafic au FAI, change l'adresse IP vue ; « ce n'est pas un outil d'anonymat » · source : `etats-regulation` → à vérifier

### Gouvernance et régulation

- [ ] **ietf** · « organisation ouverte » ; normes par « consensus approximatif » publiées en RFC · source : `gouvernance-technique`, `entree-a-la-page` ; fiche *ietf* des institutions (« communauté sans personnalité juridique ni membres ») → à vérifier (voir V7)
- [ ] **rfc** · publiés par le RFC Editor, pour la plupart issus de l'IETF ; normes, informations ou expériences · source : `gouvernance-technique`, `entree-a-la-page` → à vérifier
- [ ] **icann** · à but non lucratif, coordonne noms et adresses au niveau mondial ; sa filiale PTI assure la fonction IANA · source : `gouvernance-technique`, `entree-a-la-page`, fiches *icann* et *iana* des institutions → à vérifier
- [ ] **iana** · tient racine du DNS, grands blocs d'adresses, numéros de protocoles ; « Née du carnet de Jon Postel dans les années 1970 » ; assurée par PTI · source : `gouvernance-technique` ; fiche *iana* (« registres tenus par Jon Postel dès 1972 ») → à vérifier
- [ ] **rir** · cinq registres et leurs régions (RIPE NCC : Europe, Moyen-Orient ; APNIC ; ARIN : Amérique du Nord ; LACNIC ; AFRINIC) ; règles écrites par consensus · source : `gouvernance-technique` ; fiche *rir* des institutions → à vérifier (voir S3)
- [ ] **w3c** · « fondée en 1994 par Tim Berners-Lee » ; a des membres, surtout entreprises et universités · source : `gouvernance-technique` ; fiche *w3c* (« créée en octobre 1994 au MIT ») → à vérifier
- [ ] **multipartite** · entreprises, « techniciens », société civile et États discutent ensemble ; opposé au modèle intergouvernemental · source : `gouvernance-technique` → à vérifier (voir V8)
- [ ] **rgpd** · loi européenne de 2016, appliquée depuis 2018 ; droits d'accès, d'effacement, de portabilité · source : `etats-regulation`, `entree-a-la-page` → à vérifier
- [ ] **dsa** · règlement de 2022 ; contenus illégaux, transparence, évaluation des risques pour les plus grandes ; ne définit pas lui-même ce qui est illégal · source : `etats-regulation` → à vérifier
- [ ] **neutralite-du-net** · traiter tout le trafic de la même façon ; « inscrit dans le droit européen depuis 2015 » · source : `etats-regulation` → à vérifier
- [ ] **arcep** · régulation des télécoms ; veille à la neutralité du net ; « elle ne bloque pas de sites » · source : `entree-a-la-page` ; fiche *arcep* des institutions → à vérifier
- [ ] **arcom** · régulation de l'audiovisuel et du numérique ; intervient dans certains blocages (piratage, pornographie sans vérification d'âge) · source : `entree-a-la-page` ; fiche *arcom* des institutions → à vérifier

### Sécurité

- [ ] **double-authentification** · deux preuves de types différents (savoir, avoir, être) · source : `se-proteger` → à vérifier
- [ ] **passkey** · paire de clés par site ; le site garde la clé publique ; clé privée sur l'appareil ou dans un trousseau chiffré synchronisé ; liée au vrai domaine · source : `se-proteger` → à vérifier
- [ ] **hachage** · empreinte de taille fixe, « sans retour possible » ; les sites devraient stocker l'empreinte des mots de passe · source : `se-proteger` (« salée et lente à calculer (Argon2, bcrypt) ») → à vérifier (voir S4)
- [ ] **chiffrement** · rend un message illisible sans la clé ; « On dit « chiffrer » (et non « crypter ») » · source : aucun module (terme jamais balisé) → à vérifier (voir V3)
- [ ] **chiffrement-bout-en-bout** · seuls expéditeur et destinataire ont les clés ; le service voit les métadonnées (qui, quand) · source : `se-proteger` → à vérifier
- [ ] **rancongiciel** · chiffre les fichiers et réclame une rançon ; « meilleure parade : mises à jour et sauvegardes débranchées » · source : `se-proteger` → à vérifier
- [ ] **hameconnage** · imite un site ou un message de confiance pour obtenir mot de passe ou coordonnées bancaires · source : `se-proteger`, `entree-a-la-page` → à vérifier

### Ordinateur, bases et adresses

- [ ] **bit** · 0 ou 1 ; tension basse ou haute ; huit bits forment un octet · source : `ordinateur` → à vérifier
- [ ] **octet** · 8 bits, de 0 à 255 ; « Une lettre simple tient en un octet » · source : `ordinateur`, `adresses-ip`, `bases` → à vérifier
- [ ] **transistor** · interrupteur sans pièce mobile ; « une puce récente en contient des dizaines de milliards » · source : `ordinateur` → à vérifier
- [ ] **porte-logique** · quelques transistors ; ET, OU, NON ; toute l'électronique de calcul est faite de portes · source : `ordinateur` → à vérifier
- [ ] **processeur** · cherche, décode, exécute les instructions, « des milliards de fois par seconde » · source : `ordinateur` → à vérifier
- [ ] **registre-processeur** · petite mémoire très rapide dans le processeur · source : `ordinateur` → à vérifier
- [ ] **horloge** · se mesure en hertz ; « 3 GHz, c'est 3 milliards de tics par seconde » · source : `ordinateur` → à vérifier
- [ ] **memoire-vive** · cases numérotées (adresses) ; s'efface sans courant, contrairement au stockage · source : `ordinateur` → à vérifier
- [ ] **compilateur** · traduit avant l'exécution un langage lisible (C, Rust…) en instructions d'un processeur précis · source : `ordinateur` → à vérifier
- [ ] **base** · 10 en décimal, 2 en binaire, 8 en octal, 16 en hexadécimal ; « taille des paquets qu'on forme » · source : `bases` → à vérifier
- [ ] **hexadecimal** · chiffres 0 à 9 puis A à F ; un chiffre = 4 bits ; un octet de 00 à FF · source : `adresses-ip`, `bases` → à vérifier
- [ ] **masque-reseau** · 32 bits en IPv4, les 1 à gauche pour la partie réseau ; 255.255.255.0 = /24 · source : `adresses-ip`, `sous-reseaux` → à vérifier
- [ ] **cidr** · barre oblique et nombre de bits du réseau ; « remplace en 1993 les classes A, B et C » · source : `sous-reseaux` → à vérifier

### Linux et logiciel libre

- [ ] **linux** · noyau lancé en 1991 par Linus Torvalds, GPL depuis 1992 ; distributions ; « Sur la liste TOP500 de novembre 2026, les 500 plus puissants supercalculateurs du monde l'utilisent » · source : `linux` (« état au 28 novembre 2026 ; c'est le cas depuis 2017 », page marquée évolutive) → à vérifier (voir V9)
- [ ] **noyau** · partage processeur, mémoire, périphériques ; « Linux est un noyau » · source : `linux`, `construire-ensemble` → à vérifier
- [ ] **shell** · lit les commandes (bash, zsh…), affiche l'invite (alice@machine:~$), remplace ~ par le dossier personnel · source : `linux` → à vérifier
- [ ] **root** · UID 0 ; passe outre presque tous les droits ; pour exécuter un fichier il faut au moins un x ; ≠ racine « / » · source : `linux` → à vérifier
- [ ] **sudo** · vérifie `/etc/sudoers`, demande en général le mot de passe de la personne ; « Par défaut, chaque utilisation est journalisée » · source : `linux` → à vérifier
- [ ] **ssh** · terminal distant ou transfert, connexion chiffrée, port 22 ; serveur et personne prouvent leur identité, souvent par des clés · source : `linux` → à vérifier
- [ ] **bastion** · machine d'entrée unique et surveillée ; on « rebondit » avec `ssh -J` · source : `linux` → à vérifier
- [ ] **logiciel-libre** · utiliser, étudier, modifier, redistribuer ; « Son code source est donc public » ; « open source », nuance de philosophie · source : `construire-ensemble` → à vérifier (voir V10)

### Intelligence artificielle

- [ ] **modele-de-langage** · calcule la probabilité de chaque suite possible ; les LLM font tourner ChatGPT, Gemini ou Le Chat · source : `ia-texte` → à vérifier
- [ ] **token** · mot courant, bout de mot ou signe, manipulé sous forme de numéro ; lu et écrit token par token · source : `ia-collective`, `ia-texte` → à vérifier
- [ ] **plongement** · liste de nombres ; sens proches, plongements proches ; appris, pas choisis à la main · source : `ia-texte` → à vérifier
- [ ] **neurone-artificiel** · multiplie par des poids, additionne, transforme ; en couches · source : `apprendre`, `ia-texte`, `ia-jouent` → à vérifier
- [ ] **parametre** · nombre réglé pendant l'apprentissage ; un grand modèle de langage en compte des milliards · source : `apprendre`, `ia-texte` → à vérifier
- [ ] **descente-de-gradient** · mesurer l'erreur, trouver la pente, corriger un peu, recommencer · source : `apprendre`, `ia-texte` → à vérifier
- [ ] **retropropagation** · calcule le sens de correction de chaque paramètre, de la sortie vers l'entrée · source : `apprendre`, `ia-trompe` → à vérifier
- [ ] **sur-apprentissage** · apprendre « par cœur » jusqu'aux détails accidentels ; repéré par un test sur des exemples mis de côté · source : `apprendre` → à vérifier
- [ ] **apprentissage-automatique** · la machine déduit les règles d'exemples ; supervisé, non supervisé, par renforcement · source : `ia`, `ia-collective` → à vérifier
- [ ] **attention** · chaque token « regarde » les autres (ex. à qui renvoie « il ») · source : `ia-texte` → à vérifier
- [ ] **transformeur** · « publiée en 2017 » ; « celle de tous les grands modèles de langage actuels (le T de GPT) » · source : `ia-texte` (« l'architecture de tous les grands modèles ») → à vérifier (voir V11)
- [ ] **temperature** · réglage du hasard dans le choix du token suivant · source : `ia-texte` → à vérifier
- [ ] **hallucination** · réponse fausse, plausible et assurée ; découle du fonctionnement du modèle, « qui produit du vraisemblable, pas du vérifié » · source : `ia-texte` → à vérifier
- [ ] **classifieur-bayesien** · compte les fréquences des indices par catégorie, règle de Bayes ; « naïf » = indices supposés indépendants · source : `ia-classer` → à vérifier
- [ ] **faux-positif** · faux positif, faux négatif (exemples du spam) ; baisser l'un fait souvent monter l'autre · source : `ia-classer` → à vérifier
- [ ] **heuristique** · règle approximative qui guide la recherche ; ne garantit pas toujours la meilleure solution · source : `ia-chercher`, `ia-jouent` → à vérifier
- [ ] **algorithme-genetique** · population notée, croisement, mutation, générations · source : `ia-chercher` → à vérifier
- [ ] **minimax** · on suppose que l'adversaire choisit la pire réponse pour nous ; élagage alpha-bêta · source : `ia-jouent` → à vérifier
- [ ] **renforcement** · essais et erreurs, récompense ou pénalité « souvent tard » · source : `ia-jouent`, `objectifs-mal-poses` → à vérifier
- [ ] **convolution** · petit filtre (3 × 3) glissé sur l'image ; flou, bords, textures ; filtres appris par les réseaux convolutifs · source : `ia-voir` → à vérifier
- [ ] **formant** · fréquences renforcées par bouche, langue, gorge ; « Les deux premiers formants suffisent presque à reconnaître une voyelle, que la voix soit grave ou aiguë » · source : `ia-entendre` (« les formants bougent un peu, mais chaque voyelle garde sa signature ») → à vérifier (voir S5)
- [ ] **modele-de-diffusion** · part d'un bruit et l'enlève pas à pas ; appris en débruitant · source : `ia-creer` → à vérifier
- [ ] **regression-logistique** · probabilité à partir d'une somme pondérée de critères lisibles ; scores de risque · source : `ia-decident` → à vérifier
- [ ] **expression-reguliere** · langage de motifs de texte (« je suis, puis n'importe quoi ») · source : `machine-pense` (ELIZA) → à vérifier
- [ ] **annotation** · étiqueter des exemples ; « souvent fait par des personnes payées à la tâche » · source : `ia-collective` → à vérifier
- [ ] **exemple-adverse** · donnée modifiée presque invisiblement (pixels, autocollants sur un panneau) · source : `ia-trompe` → à vérifier
- [ ] **injection-instructions** · un texte lu par l'assistant contient des ordres ; « Le modèle ne sait pas distinguer sûrement les données des instructions » · source : `ia-trompe` → à vérifier
- [ ] **empoisonnement** · exemples piégés dans les données d'entraînement, porte dérobée possible · source : `ia-trompe` → à vérifier
- [ ] **porte-derobee** · comportement caché déclenché par un signal connu de l'attaquant · source : `ia-trompe` → à vérifier

### Recommandation, foules et statistiques

- [ ] **filtrage-collaboratif** · goûts d'autres personnes, « sans analyser le contenu lui-même » · source : `ia-recommander`, `deliberer` → à vérifier
- [ ] **bulle-de-filtre** · « Expression d'Eli Pariser (2011) » ; ampleur discutée par les recherches · source : `ia-recommander` → à vérifier
- [ ] **intervalle-de-confiance** · se resserre quand l'échantillon grandit ; « à 95 % » = la méthode tombe juste dans 95 % des cas · source : `classer-notes` → à vérifier
- [ ] **chaine-de-markov** · l'étape suivante ne dépend que de l'état présent ; la part du temps dans chaque état « se stabilise » · source : `pagerank` → à vérifier (voir S6)
- [ ] **biais** · erreur toujours dans le même sens ; la moyenne efface le hasard, pas le biais · source : `sagesse-des-foules` → à vérifier
- [ ] **communs** · ressource gérée par sa communauté avec ses règles (pâturage, pêcherie, encyclopédie, carte libres) · source : `construire-ensemble` → à vérifier
- [ ] **acp** · résume un tableau en quelques directions de plus grande variation ; carte en deux dimensions de personnes décrites par des votes · source : `deliberer` (Polis) → à vérifier
- [ ] **k-moyennes** · k centres, rattachement, recentrage, jusqu'à stabilité · source : `deliberer` → à vérifier

### Savoirs

- [ ] **acces-ouvert** · lecture gratuite ; voie verte (archive ouverte), dorée, « diamant si personne ne paie » · source : `savoirs` → à vérifier
- [ ] **evaluation-par-les-pairs** · relecture avant publication ; « en général faite sans rémunération de l'éditeur » · source : aucun module (terme jamais balisé ; `savoirs` en parle) → à vérifier (voir V3)
- [ ] **prepublication** · mise en ligne avant évaluation (arXiv, bioRxiv, HAL) ; « à lire avec prudence » · source : `savoirs` → à vérifier

## 2. Points de vigilance

- [ ] **V1** · « Les mots d'internet » (chapo et description) : le glossaire couvre aussi l'informatique, l'IA (une trentaine d'entrées), Linux, la statistique et l'édition scientifique. → À trancher : « Les mots d'internet, de l'informatique et de l'IA ». → Corrigé le 18/12/2026 : « Les mots d’internet, de l’informatique et de l’IA ».
- [ ] **V2** · Pas de date ni de sources sur la page, alors que plusieurs définitions affirment des faits datés ou chiffrés (serveurs racine, TOP500, RGPD, DSA, CIDR 1993, W3C 1994, Linux 1991-1992, transformeur 2017, Pariser 2011). `docs/SOURCES.md` demande des sources et une date « pour chaque page ». → À trancher : ajouter `<MiseAJour>` et un bloc `<Sources>` (ou une phrase « chaque définition est sourcée dans le module qui l'explique », avec la date de cette relecture). → Corrigé le 19/12/2026 : `<MiseAJour date="2026-12-19">` sous le titre ; phrase « Chaque définition résume ce qu’explique un module : ses sources sont en bas du module indiqué sous la définition » ; chaque entrée affiche « Expliqué dans : » avec les modules qui la balisent (calculé à la compilation, comme l’index des notions).
- [ ] **V3** · Sept entrées ne sont balisées par `<Terme>` dans aucun module : `navigateur`, `requete`, `chiffrement`, `autorite-certification`, `commutateur`, `script`, `evaluation-par-les-pairs`. Elles s'affichent dans le glossaire et l'index des notions, mais aucun lien ne mène vers elles. → À trancher : les baliser là où les modules en parlent (*De l'Entrée à la page*, *Se protéger*, *Savoirs*…) ou les retirer. → Corrigé le 18/12/2026 : chaque entrée est balisée dans au moins un module (navigateur, autorités de certification et scripts dans *De l’Entrée à la page*, requête et chiffrement dans *Client et serveur*, relecture dans *Savoirs*, commutateur dans le 🔴 de l’étape 5 de *De l’Entrée à la page*, avec RFC 7947 ajoutée aux sources).
- [ ] **V4** · Serveurs racine : « plus de 2 000 » (glossaire, fiche prof de *Gouvernance technique* : « environ 2 000 copies ») contre « des milliers d'instances » (consigne de l'animation de *Gouvernance technique*) et « 2 046 instances » (*De l'Entrée à la page*). « Des milliers » exagère un peu ; aligner les trois. → Corrigé le 19/12/2026 : consigne de l’animation de *Gouvernance technique* : « plus de 2 000 instances » (total des données `RACINE` : 2 064) ; glossaire et fiche prof inchangés.
- [ ] **V5** · *Diffie-Hellman* « Méthode (1976) » : juste pour la publication ; le module rappelle Merkle et la découverte antérieure, restée secrète, au GCHQ (Williamson). La définition courte suffit-elle (pas de « inventé par ») ?
- [ ] **V6** · *SNI* « indique en clair » : vrai sauf avec ECH (Encrypted Client Hello, RFC 9849), que *De l'Entrée à la page* mentionne. Ajouter « en général » ou « sauf ECH » ?
- [ ] **V7** · *IETF* « organisation ouverte » : la fiche *ietf* des institutions insiste sur le fait que l'IETF est une communauté sans personnalité juridique ni membres. « Communauté ouverte » serait plus cohérent. → Corrigé le 19/12/2026 : « communauté ouverte, sans membres ni statut juridique propre », comme la fiche *ietf* des institutions (RFC 8711).
- [ ] **V8** · *Modèle multipartite* : « techniciens » au masculin seul ; le reste du site écrit « ingénieur·es » ou « communauté technique ». → À trancher : « la communauté technique ». → Corrigé le 18/12/2026 : « communauté technique ».
- [ ] **V9** · *Linux* : chiffre TOP500 daté (« novembre 2026 ») dans une définition qui n'a pas de marqueur « évolutif » ; le module, lui, est marqué évolutif. À mettre à jour à chaque liste (juin et novembre) ou reformuler sans date (« depuis 2017, tous les supercalculateurs du TOP500 »).
- [ ] **V10** · *Logiciel libre* « Son code source est donc public » : la liberté d'étudier impose l'accès au code pour qui reçoit le logiciel, pas une publication à tous ; simplification à nuancer (« son code source est accessible ») ?
- [ ] **V11** · *Transformeur* « celle de tous les grands modèles de langage actuels » (même formule dans *Les IA qui écrivent*) : des modèles récents mêlent l'attention à d'autres architectures (modèles à espace d'états, hybrides). « Presque tous » serait plus prudent ; à vérifier dans le dossier `ia-texte`/`ia-mecanismes`.
- [ ] **V12** · Cohérence des formulations reprises dans les bulles : la bulle de `<Terme>` affiche la définition au milieu d'un texte qui peut tutoyer ou vouvoyer différemment ; le glossaire tutoie (« ton fournisseur d'accès », « ta requête »). Vérifier quelques bulles dans les modules.

## 3. Simplifications à valider

- [ ] **S1** · Définitions « niveau 🟢/🟡 » (commentaire de `glossaire.ts`) : courtes, par analogie (adresse postale, numéro d'appartement). Critère « simplifier, oui ; mentir, jamais ».
- [ ] **S2** · *Anycast* « ta requête arrive au serveur le plus proche » : le plus proche au sens du routage BGP, pas forcément géographiquement.
- [ ] **S3** · *RIR* : régions résumées (le RIPE NCC couvre aussi l'Asie centrale ; l'ARIN une partie des Caraïbes et l'Antarctique).
- [ ] **S4** · *Hachage* : ne dit pas que l'empreinte doit être salée et lente à calculer, ce que *Se protéger* précise.
- [ ] **S5** · *Formant* « que la voix soit grave ou aiguë » : la hauteur de la voix (fréquence fondamentale) change peu les formants, mais leurs valeurs varient avec la taille du conduit vocal (enfant, adulte) ; le module dit « les formants bougent un peu ».
- [ ] **S6** · *Chaîne de Markov* « la part du temps… se stabilise » : vrai sous conditions (chaîne irréductible et apériodique), que PageRank obtient avec le saut aléatoire.

## 4. Animations / interactions

- [ ] **A1** · Page statique, sans JavaScript : liste `<dl>` triée (`localeCompare` en français), ancres `#<id>` mises en valeur par `:target`, liens « Voir aussi » internes. Vérifier qu'aucun lien « Voir aussi » ne pointe vers une entrée absente (la construction échouerait), le défilement vers une ancre (`scroll-margin-top`) et l'affichage à 375 px.
- [ ] **A2** · Bulles de `<Terme>` dans les modules : visibles au survol et au focus clavier, liées par `aria-describedby`, exclues de la recherche (`data-pagefind-ignore`). Vérifier sur un module qu'elles ne débordent pas de l'écran à 375 px (`width: min(20rem, 80vw)`) et qu'elles restent lisibles dans les deux thèmes.

## 5. Décision

- [ ] Toutes les cases ci-dessus sont cochées (corrigées ou validées telles quelles).
- [ ] Ton, lisibilité, accessibilité : critères communs de `docs/relecture/README.md` vérifiés.
- [ ] Glossaire validé (pas d'entrée dans `src/data/relecture.ts`).
