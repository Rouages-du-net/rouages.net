// Fichier généré par scripts/labos/generer.mjs depuis les modules : ne pas
// modifier à la main (relancer le script). Types et fonctions : src/lib/labos.ts.
import type { Labo } from '../lib/labos';

/** Titre (le <h1>) de chaque module qui a au moins un labo. */
export const TITRES_MODULES: Record<string, string> = {
  "adresses-ip": "Adresses IP et masques",
  "apprendre": "Comment apprend une machine",
  "avant-algorithmes": "Avant les algorithmes",
  "bases": "Compter en binaire, octal et hexadécimal",
  "choix-moraux": "Les choix moraux",
  "classer-notes": "Classer par les notes",
  "client-serveur": "Client et serveur : protocoles, ports, URL",
  "cloud": "Le cloud : l'ordinateur de quelqu'un d'autre",
  "compression": "Faire tenir plus dans moins : la compression",
  "construire-ensemble": "Construire ensemble",
  "couches": "Les couches du réseau : OSI et TCP/IP",
  "courriel": "Le voyage d'un e-mail",
  "dark-net": "Le dark net, sans fantasme",
  "deliberer": "Délibérer avec des algorithmes",
  "economie": "Entreprises et économie du net",
  "entree-a-la-page": "De l'Entrée à la page",
  "etats-regulation": "États et régulation : qui fait les lois du numérique ?",
  "gouvernance-technique": "Gouvernance technique : qui écrit les règles du réseau ?",
  "histoire-ia": "Histoire de l’IA",
  "histoire-informatique": "Histoire de l’informatique",
  "histoire-internet": "Histoire d’internet",
  "ia-agir": "Les IA qui agissent",
  "ia-chercher": "Les IA qui cherchent et optimisent",
  "ia-classer": "Les IA qui classent",
  "ia-collective": "L'IA, fruit d'une intelligence collective",
  "ia-creer": "Les IA qui créent",
  "ia-decident": "Les IA qui décident pour nous",
  "ia-entendre": "Les IA qui entendent et parlent",
  "ia-jouent": "Les IA qui jouent",
  "ia-predire": "Les IA qui prédisent",
  "ia-recommander": "Les IA qui recommandent",
  "ia-surveiller": "Les IA qui surveillent",
  "ia-texte": "Les IA qui écrivent",
  "ia-trompe": "Les IA qu'on trompe exprès",
  "ia-voir": "Les IA qui voient",
  "ia": "L'IA, c'est quoi ?",
  "libre": "Le logiciel libre et les communs numériques",
  "linux": "Linux : fichiers, droits, comptes et SSH",
  "machine-pense": "Une machine peut-elle penser ?",
  "materialite": "La matérialité du numérique",
  "objectifs-mal-poses": "Les objectifs mal posés",
  "ondes": "Les ondes : Wi-Fi, 4G, 5G",
  "ordinateur": "Comment marche un ordinateur",
  "pagerank": "PageRank : les liens comme des votes",
  "regards-ailleurs": "Des regards venus d'ailleurs",
  "sagesse-des-foules": "La sagesse des foules",
  "savoirs": "Savoirs : à qui appartient la connaissance ?",
  "se-proteger": "Se protéger : mots de passe, hameçonnage, chiffrement, mises à jour",
  "sous-reseaux": "Découper un réseau en sous-réseaux",
  "surveillance-vie-privee": "Surveillance et vie privée",
  "technique-neutre": "La technique est-elle neutre ?"
};

export const LABOS: Labo[] = [
  {
    "id": "adresses-ip-ipv4",
    "module": "adresses-ip",
    "cle": "ipv4",
    "ancre": "ipv4",
    "numero": 0,
    "titre": "Une adresse IPv4, quatre octets",
    "consigne": "<p> Change un des quatre nombres, ou clique sur une adresse d'exemple. Sous chaque octet, tu vois ses 8 bits ; clique sur un bit pour le basculer et regarde le nombre changer. Lis les trois lignes du dessous : la même adresse sur 32 bits, en hexadécimal, puis comme un seul grand nombre. La phrase qui suit dit si l'adresse est privée (comme 192.168.1.10, celle d'une box) ou réservée aux exemples. </p>",
    "composants": [
      "Ipv4"
    ]
  },
  {
    "id": "adresses-ip-ipv6",
    "module": "adresses-ip",
    "cle": "ipv6",
    "ancre": "ipv6",
    "numero": 1,
    "titre": "IPv6 : huit groupes en hexadécimal",
    "consigne": "<p> Choisis une adresse d'exemple (ou tape la tienne), puis avance avec « Suivant ». À chaque étape, lis la légende : d'abord la forme complète en 8 groupes, puis les zéros en tête effacés, puis la plus longue suite de groupes nuls repérée, enfin remplacée par « :: ». Essaie « égalité » et « un seul groupe nul » pour voir les cas où la règle hésite ou ne s'applique pas. </p>",
    "composants": [
      "Ipv6"
    ]
  },
  {
    "id": "adresses-ip-masque",
    "module": "adresses-ip",
    "cle": "masque",
    "ancre": "masque",
    "numero": 2,
    "titre": "Le masque : où s'arrête le réseau",
    "consigne": "<p> Bouge le curseur « Préfixe » ou clique sur /8, /16, /24… et regarde la frontière entre le vert (la partie réseau) et le jaune (la partie machine) se déplacer dans les bits. La troisième ligne, « ET = réseau », montre l'adresse du réseau obtenue bit à bit. Dans la liste en dessous, compare le nombre d'adresses et le nombre de machines : il en manque toujours deux, sauf pour /31, /32 et le cas à part du /0. Tape aussi un masque faux, comme 255.0.255.0, dans le champ « Masque » pour voir pourquoi il est refusé. </p>",
    "composants": [
      "Masque"
    ]
  },
  {
    "id": "adresses-ip-masque-carte-1982",
    "module": "adresses-ip",
    "cle": "masque-carte-1982",
    "ancre": "masque",
    "numero": 2,
    "titre": "L'internet en février 1982",
    "consigne": "<p>À quoi ressemblait l'internet des classes ? Le 25 février 1982, Jon Postel le dessine en entier sur une seule page. Parcours-la : chaque réseau y a son numéro de classe A.</p>",
    "composants": [
      "Carte1982"
    ],
    "horsSlot": true
  },
  {
    "id": "apprendre-neurone",
    "module": "apprendre",
    "cle": "neurone",
    "ancre": "neurone",
    "numero": 0,
    "titre": "Un neurone artificiel",
    "consigne": "<p> Chaque fruit est placé selon sa couleur et sa fermeté : rond pour mûr, carré pour pas mûr. Bouge les trois curseurs (les deux poids et le biais) et regarde la ligne frontière tourner et glisser ; la formule se met à jour. Puis clique sur « Apprendre (une passe) » plusieurs fois : lis la légende, qui compte les fruits encore mal classés, jusqu'à zéro erreur. C'est tout ce qu'« apprendre » veut dire ici : changer trois nombres. </p>",
    "composants": [
      "Neurone"
    ]
  },
  {
    "id": "apprendre-erreur",
    "module": "apprendre",
    "cle": "erreur",
    "ancre": "erreur",
    "numero": 1,
    "titre": "Apprendre en se trompant",
    "consigne": "<p> La courbe montre l'erreur selon la valeur d'un paramètre ; la bille part de 0. Clique sur « Un pas » et lis la légende : la valeur, l'erreur et la pente. Recommence avec chaque « Taille du pas » : 0,1 avance lentement, 0,3 arrive au fond en une dizaine de pas, 2,1 saute par-dessus le fond et sort du dessin. Le bon réglage du pas compte autant que la direction. </p>",
    "composants": [
      "Descente"
    ]
  },
  {
    "id": "apprendre-couches",
    "module": "apprendre",
    "cle": "couches",
    "ancre": "couches",
    "numero": 2,
    "titre": "Plusieurs couches",
    "consigne": "<p> Choisis les données (« ou exclusif » ou cercle) et le nombre de neurones cachés, puis clique sur « Entraîner ». La couleur du fond montre la réponse du réseau en chaque endroit ; la ligne d'état compte les points bien classés. Avec 1 neurone caché, la frontière reste droite et ça échoue ; avec plus, elle se courbe. Si ça bloque, « Autres poids de départ » relance d'ailleurs. </p>",
    "composants": [
      "Couches"
    ]
  },
  {
    "id": "apprendre-examen",
    "module": "apprendre",
    "cle": "examen",
    "ancre": "examen",
    "numero": 3,
    "titre": "Par cœur ou compris ?",
    "consigne": "<p> Bouge le curseur « Complexité du modèle » de 0 à 7 et compare les deux erreurs : sur les points d'entraînement et sur les points d'examen, que le modèle n'a pas vus. Trop bas, les deux restent élevées ; au milieu, les deux sont faibles ; tout en haut, la courbe passe par les 8 points mais ondule entre eux. Clique sur « Autres mesures » pour voir si ce que tu observes tient sur un autre tirage. </p>",
    "composants": [
      "SurApprentissage"
    ]
  },
  {
    "id": "apprendre-donnees",
    "module": "apprendre",
    "cle": "donnees",
    "ancre": "donnees",
    "numero": 4,
    "titre": "Les données font le modèle",
    "consigne": "<p> Choisis les photos d'entraînement : « 60 au soleil, 4 à l'ombre », puis « 32 au soleil, 32 à l'ombre ». Regarde le tableau d'examen : les fruits au soleil sont bien classés dans les deux cas, mais ceux à l'ombre beaucoup moins avec le premier choix. Les croix marquent les erreurs. L'algorithme ne change jamais : seules les données changent. </p>",
    "composants": [
      "Biais"
    ]
  },
  {
    "id": "avant-algorithmes-ranger",
    "module": "avant-algorithmes",
    "cle": "ranger",
    "ancre": "ranger",
    "numero": 0,
    "titre": "Ranger, c'est recommander",
    "consigne": "<p> Partie 1 : choisis un sujet dans la liste « Où ranger un livre sur… » et regarde quelle division s'allume chez Dewey. La Bible ou les missions ont chacune une division entière ; le bouddhisme, le judaïsme et l'islam partagent la même, la 290. Partie 2 : regroupe les livres par sujet, par lieu, puis par époque, et suis « La médecine d'Ibn Sina » : ses voisins changent à chaque fois. Or les voisins d'un livre, c'est ce qu'on découvre en passant. </p>",
    "composants": [
      "Rayonnage"
    ]
  },
  {
    "id": "avant-algorithmes-palmares",
    "module": "avant-algorithmes",
    "cle": "palmares",
    "ancre": "palmares",
    "numero": 2,
    "titre": "La recette d'un hit-parade",
    "consigne": "<p> Bouge les trois curseurs (ventes, radio, juke-box) et regarde quelle chanson passe en tête : ce n'est pas toujours la même. Puis clique sur « Payer une radio pour « Petite fleur des Andes » » et regarde la chanson grimper, sans que rien, dans la liste, ne montre la triche. « Revenir au départ » remet tout à zéro. Chansons et chiffres sont inventés : c'est le principe qui compte. </p>",
    "composants": [
      "HitParade"
    ]
  },
  {
    "id": "bases-paquets",
    "module": "bases",
    "cle": "paquets",
    "ancre": "paquets",
    "numero": 0,
    "titre": "Compter par paquets",
    "consigne": "<p> Choisis un nombre de jetons avec le curseur et une taille de paquets (10, 2, 8 ou 16), puis avance avec « Suivant ». À chaque pas, les jetons se regroupent en paquets plus gros. À la fin, lis l'écriture : chaque chiffre est le nombre de paquets d'une colonne, et la légende vérifie le calcul. Compare 13 en paquets de 10 et en paquets de 2 : même nombre de jetons, écriture différente. </p>",
    "composants": [
      "Paquets"
    ]
  },
  {
    "id": "bases-rouages",
    "module": "bases",
    "cle": "rouages",
    "ancre": "rouages",
    "numero": 1,
    "titre": "Le compteur à rouages",
    "consigne": "<p> Quatre compteurs (décimal, octal, hexadécimal, binaire) avancent ensemble. Clique sur « +1 » ou sur « Compter 16 pas » et lis la légende : elle dit quelle roue a fini son tour et fait avancer sa voisine. Va de 15 à 16 (champ « Aller à » puis « +1 ») : en hexadécimal, F devient 10 ; en binaire, quatre roues repartent à 0 d'un coup. Tu peux aussi cliquer sur une roue binaire pour basculer un bit. </p>",
    "composants": [
      "CompteurRouages"
    ]
  },
  {
    "id": "bases-conversion",
    "module": "bases",
    "cle": "conversion",
    "ancre": "conversion",
    "numero": 2,
    "titre": "Passer d'une base à l'autre",
    "consigne": "<p> Choisis le sens (du décimal vers la base, ou l'inverse), la base, puis un nombre, et avance avec « Suivant ». Vers une base : regarde les divisions s'empiler, puis les restes se lire de bas en haut. Vers le décimal : chaque chiffre est multiplié par son poids, puis tout est additionné. Ce sont les deux seules recettes à connaître. </p>",
    "composants": [
      "Conversion"
    ]
  },
  {
    "id": "bases-raccourcis",
    "module": "bases",
    "cle": "raccourcis",
    "ancre": "raccourcis",
    "numero": 3,
    "titre": "Les raccourcis : hexadécimal et octal",
    "consigne": "<p> Choisis « 4 bits (hexadécimal) » ou « 3 bits (octal) » : les 12 bits se regroupent en paquets depuis la droite, et chaque paquet devient un chiffre. Clique sur un bit pour le basculer, ou sur les exemples « chmod 755 » et « couleur #F00 ». En hexadécimal, regarde la pastille de couleur CSS ; en octal, lis les droits Unix qui apparaissent. Le nombre ne change pas, seule l'écriture change. </p>",
    "composants": [
      "GroupesBits"
    ]
  },
  {
    "id": "choix-moraux-tramway",
    "module": "choix-moraux",
    "cle": "tramway",
    "ancre": "tramway",
    "numero": 0,
    "titre": "Le dilemme du tramway",
    "consigne": "<p> Réponds « Oui » ou « Non » aux trois versions : l'aiguillage, la boucle, la passerelle. Après chaque réponse, une jauge montre la part des gens qui répondent « oui » en moyenne dans 42 pays : elle baisse d'une version à l'autre, alors que c'est toujours une vie contre cinq. Une fois les trois réponses données, la légende commente ta position. </p>",
    "composants": [
      "Tramway"
    ]
  },
  {
    "id": "choix-moraux-moral-machine",
    "module": "choix-moraux",
    "cle": "moral-machine",
    "ancre": "moral-machine",
    "numero": 1,
    "titre": "Moral Machine",
    "consigne": "<p> Fais ton choix dans chacun des trois dilemmes. Le tableau compare alors ta réponse, celle de la foule de Moral Machine et la règle de la commission allemande. Repère la ligne où la foule et la commission ne disent pas la même chose : c'est celle de l'âge. C'est là toute la question : majorité ou principes ? </p>",
    "composants": [
      "Machine"
    ]
  },
  {
    "id": "choix-moraux-voile",
    "module": "choix-moraux",
    "cle": "voile",
    "ancre": "voile",
    "numero": 2,
    "titre": "Le voile d’ignorance",
    "consigne": "<p> Choisis une des trois règles et regarde les parts des cinq places : le total et la part de la place la moins bien lotie s'affichent. Puis clique sur « Lever le voile (100 fois) » : tu es placé·e au hasard, cent fois. Compare les règles : la moyenne, le pire cas, et le nombre de fois où tu tombes à 5 parts ou moins. Les parts sont inventées : c'est la façon de choisir qui compte. </p>",
    "composants": [
      "Voile"
    ]
  },
  {
    "id": "classer-notes-moyenne",
    "module": "classer-notes",
    "cle": "moyenne",
    "ancre": "moyenne",
    "numero": 0,
    "titre": "La moyenne trompe",
    "consigne": "<p> Change la façon de classer et regarde la lampe, notée par deux personnes seulement : en tête par moyenne, elle recule avec les deux méthodes prudentes. Avec la moyenne bayésienne, bouge le curseur des avis imaginaires. Puis clique sur « Acheter 30 faux avis ★★★★★ pour la montre » : quelle que soit la méthode, la montre grimpe. Aucun calcul ne repère un faux avis. </p>",
    "composants": [
      "Palmares"
    ]
  },
  {
    "id": "classer-notes-prudence",
    "module": "classer-notes",
    "cle": "prudence",
    "ancre": "prudence",
    "numero": 1,
    "titre": "Combien d'avis pour être sûr ?",
    "consigne": "<p> Règle les avis positifs et négatifs avec les deux curseurs, ou clique sur un exemple. Le repère montre la part de satisfaits observée, la zone colorée tout ce qui reste plausible. Compare « 2 sur 2 » et « 100 sur 101 » : avec peu d'avis, la zone s'étale ; avec beaucoup, elle se resserre. Le bord gauche de cette zone est ce qui sert à classer prudemment. </p>",
    "composants": [
      "Intervalle"
    ]
  },
  {
    "id": "classer-notes-tendance",
    "module": "classer-notes",
    "cle": "tendance",
    "ancre": "tendance",
    "numero": 2,
    "titre": "Ce qui est frais",
    "consigne": "<p> Bouge le curseur « Heure » pour faire avancer le temps, et change la façon de classer. Par total des votes, la publication d'hier reste en tête. Avec les deux tris « tendance », les publications vieillissent : une nouvelle avec peu de votes peut passer devant une ancienne qui en a beaucoup. Publications et votes sont inventés. </p>",
    "composants": [
      "Tendance"
    ]
  },
  {
    "id": "classer-notes-j",
    "module": "classer-notes",
    "cle": "j",
    "ancre": "j",
    "numero": 3,
    "titre": "Les avis en J",
    "consigne": "<p> Coche les deux biais, un par un, et compare les deux graphiques : à gauche, les notes si tout le monde notait ; à droite, les avis publiés. Avec les deux biais, les avis publiés prennent la forme d'un « J » : beaucoup de 5 étoiles, quelques 1 étoile, peu de notes moyennes. Lis aussi les deux moyennes : celle des avis publiés est plus haute. </p>",
    "composants": [
      "AvisJ"
    ]
  },
  {
    "id": "client-serveur-qui-demande",
    "module": "client-serveur",
    "cle": "qui-demande",
    "ancre": "qui-demande",
    "numero": 0,
    "titre": "Qui demande, qui répond",
    "consigne": "<p> Avance avec « Suivant » et lis la légende à chaque pas. Remarque qui commence : toujours le client. Puis le serveur répond à plusieurs clients en même temps, chacun séparément. Au dernier pas, le programme serveur est arrêté : le client reçoit « connexion refusée », alors que la machine peut être allumée. </p>",
    "composants": [
      "Dialogue"
    ]
  },
  {
    "id": "client-serveur-ports",
    "module": "client-serveur",
    "cle": "ports",
    "ancre": "ports",
    "numero": 1,
    "titre": "Une adresse, plusieurs portes : les ports",
    "consigne": "<p> Le serveur <code>cours.example</code> a une seule adresse IP, mais plusieurs portes numérotées. Clique sur les boutons des protocoles, un par un : sur certains ports, un programme écoute et répond ; sur les autres, « connexion refusée ». Même machine, même adresse : c'est le port qui désigne le service. </p>",
    "composants": [
      "Ports"
    ]
  },
  {
    "id": "client-serveur-url",
    "module": "client-serveur",
    "cle": "url",
    "ancre": "url",
    "numero": 2,
    "titre": "Lire une URL",
    "consigne": "<p> Clique sur les exemples, ou tape ta propre URL dans le champ « URL à découper ». L'URL est découpée en morceaux, chacun avec son nom : schéma, hôte, port, chemin, requête, fragment. Compare une URL sans port et une avec <code>:8080</code>, et repère le fragment après le <code>#</code> : c'est le morceau qui n'est jamais envoyé au serveur. </p>",
    "composants": [
      "LireUrl"
    ]
  },
  {
    "id": "client-serveur-fichiers",
    "module": "client-serveur",
    "cle": "fichiers",
    "ancre": "fichiers",
    "numero": 3,
    "titre": "De l'URL au fichier",
    "consigne": "<p> Choisis une URL dans la liste « URL demandée » et regarde à droite quel fichier du dossier du site s'allume, avec le code de réponse. Essaie les cas particuliers : une URL qui finit par un dossier (le serveur envoie <code>index.html</code>), une sans barre finale (301), un fichier absent (404), et un chemin avec « .. », refusé. </p>",
    "composants": [
      "Arborescence"
    ]
  },
  {
    "id": "client-serveur-trois-chemins",
    "module": "client-serveur",
    "cle": "trois-chemins",
    "ancre": "trois-chemins",
    "numero": 4,
    "titre": "Un fichier, trois chemins",
    "consigne": "<p> Clique sur un fichier du disque du serveur : à droite, les trois chemins pour l'atteindre (web, SFTP ou SSH, FTPS). Un fichier rangé hors de <code>public_html</code>, comme <code>notes-perso.txt</code>, n'a pas d'adresse web. Puis clique sur « Modifier ce fichier par SFTP » : la version vue par le web change aussi, parce que c'est le même fichier. </p>",
    "composants": [
      "Acces"
    ]
  },
  {
    "id": "client-serveur-transferts",
    "module": "client-serveur",
    "cle": "transferts",
    "ancre": "transferts",
    "numero": 5,
    "titre": "Transférer des fichiers : FTP, FTPS, SFTP",
    "consigne": "<p> Choisis FTP, FTPS ou SFTP, puis avance avec « Suivant ». À chaque pas, regarde le cadre « Ce que lit une personne qui écoute le réseau ». Avec FTP, elle lit ton mot de passe en clair ; avec FTPS et SFTP, elle ne lit plus que des octets illisibles. Note aussi les ports utilisés par chacun. </p>",
    "composants": [
      "Transfert"
    ]
  },
  {
    "id": "client-serveur-http",
    "module": "client-serveur",
    "cle": "http",
    "ancre": "http",
    "numero": 6,
    "titre": "Une conversation HTTP",
    "consigne": "<p> Clique sur chacun des quatre échanges : une page qui existe, une qui n'existe pas, un dossier sans barre finale, un programme qui plante. Lis la requête du client (la première ligne et la ligne <code>Host</code>) et la réponse du serveur, surtout son code : 200, 404, 301 ou 500. Le premier chiffre du code suffit à savoir qui a un problème. </p>",
    "composants": [
      "Requete"
    ]
  },
  {
    "id": "cloud-photo",
    "module": "cloud",
    "cle": "photo",
    "ancre": "photo",
    "numero": 0,
    "titre": "Où va ta photo ?",
    "consigne": "<p> Avance avec « Suivant → » et suis la photo, du téléphone jusqu'aux trois zones d'une région. Remarque ce qui arrive quand une zone brûle, puis quand c'est la région entière qui ne répond plus : dans un cas la photo reste visible, dans l'autre non, alors qu'elle n'est perdue dans aucun des deux. </p>",
    "composants": [
      "Voyage"
    ]
  },
  {
    "id": "cloud-partager",
    "module": "cloud",
    "cle": "partager",
    "ancre": "partager",
    "numero": 1,
    "titre": "Une machine pour plusieurs",
    "consigne": "<p> Avance pas à pas, d'un serveur pour un seul client jusqu'au « serverless ». À chaque étape, lis les deux lignes du bas : ce qui est partagé, ce qui est isolé. Compare les machines virtuelles (un noyau chacune) et les conteneurs (un seul noyau pour tous). </p>",
    "composants": [
      "Partage"
    ]
  },
  {
    "id": "cloud-modeles",
    "module": "cloud",
    "cle": "modeles",
    "ancre": "modeles",
    "numero": 2,
    "titre": "IaaS, PaaS, SaaS : qui gère quoi ?",
    "consigne": "<p> Choisis un modèle (commence par « IaaS »), puis, pour chaque couche, coche qui s'en occupe : toi ou le fournisseur. Clique sur « Corriger » : chaque ligne affiche la bonne réponse et, parfois, une nuance. Passe ensuite à « PaaS » et « SaaS » : regarde la frontière descendre… sauf pour la première ligne. </p>",
    "composants": [
      "QuiGere"
    ]
  },
  {
    "id": "cloud-elasticite",
    "module": "cloud",
    "cle": "elasticite",
    "ancre": "elasticite",
    "numero": 3,
    "titre": "Payer à l'usage, encaisser les pics",
    "consigne": "<p> Commence avec 4 serveurs fixes : repère les barres pleines, les heures où la foule dépasse ce que les serveurs peuvent servir. Monte le curseur jusqu'à ne plus en voir, puis lis le nombre d'heures de serveur payées. Passe ensuite à « Mise à l'échelle automatique » et à sa version « pic prévu » : compare les trois bilans. </p>",
    "composants": [
      "Elasticite"
    ]
  },
  {
    "id": "compression-pourquoi",
    "module": "compression",
    "cle": "pourquoi",
    "ancre": "pourquoi",
    "numero": 0,
    "titre": "Pourquoi compresser ?",
    "consigne": "<p> Choisis un objet (une photo, une chanson, une page de ce site), puis fais glisser le débit de ta connexion. Compare les deux barres : en haut la taille brute, en bas la taille compressée. Lis la légende : à faible débit, la différence se compte en secondes, voire en minutes. </p>",
    "composants": [
      "Tailles"
    ]
  },
  {
    "id": "compression-repetitions",
    "module": "compression",
    "cle": "repetitions",
    "ancre": "repetitions",
    "numero": 1,
    "titre": "Les répétitions",
    "consigne": "<p> Tape un texte ou choisis un exemple, puis avance avec « Suivant ». Chaque plage de caractères identiques devient un nombre suivi du caractère. Compare à la fin la taille avant et après. Essaie ensuite « Mot ordinaire » : sans répétitions, le résultat est deux fois plus long. </p>",
    "composants": [
      "Plages"
    ]
  },
  {
    "id": "compression-dictionnaire",
    "module": "compression",
    "cle": "dictionnaire",
    "ancre": "dictionnaire",
    "numero": 2,
    "titre": "Le dictionnaire : réutiliser ce qui est déjà écrit",
    "consigne": "<p> Avance jeton par jeton avec « Suivant ». Quand un morceau a déjà été écrit plus tôt, il est encadré en pointillés et remplacé par une référence ‹recul,longueur› : « recule de tant, recopie tant de caractères ». Essaie « Tic tac » : une seule référence recopie presque tout le texte, parce qu'elle a le droit de recopier ce qu'elle est en train d'écrire. </p>",
    "composants": [
      "Dictionnaire"
    ]
  },
  {
    "id": "compression-huffman",
    "module": "compression",
    "cle": "huffman",
    "ancre": "huffman",
    "numero": 3,
    "titre": "Des codes courts pour les lettres fréquentes",
    "consigne": "<p> Avance avec « Suivant » : à chaque pas, les deux arbres les plus légers (entourés en couleur) sont réunis sous un nouveau nœud. À la fin, lis le code de chaque lettre en descendant de la racine : 0 à gauche, 1 à droite. Remarque que la lettre la plus fréquente a le code le plus court. Compare le total à 8 bits par lettre, puis essaie « 8 lettres différentes », où toutes sont aussi fréquentes. </p>",
    "composants": [
      "Huffman"
    ]
  },
  {
    "id": "compression-limite",
    "module": "compression",
    "cle": "limite",
    "ancre": "limite",
    "numero": 4,
    "titre": "On ne peut pas tout compresser",
    "consigne": "<p> Choisis une longueur de message, puis avance avec « Suivant ». Compte les messages à compresser (en haut) et les messages plus courts disponibles (en bas). Au dernier pas, chaque message cherche sa propre case : regarde celui qui reste sans case, entouré en couleur. </p>",
    "composants": [
      "Pigeonnier"
    ]
  },
  {
    "id": "compression-perte",
    "module": "compression",
    "cle": "perte",
    "ancre": "perte",
    "numero": 5,
    "titre": "Avec perte : ce que l'œil ne remarque pas",
    "consigne": "<p> Fais glisser le curseur de qualité. À droite, l'image vient d'être vraiment compressée par ton navigateur : lis sa taille. Descends sous 20 et regarde apparaître des carrés de 8 × 8 pixels et des bavures autour de la palissade. En bas, le bloc encadré en couleur à la loupe : compte ses coefficients gardés (entourés) quand la qualité baisse. </p>",
    "composants": [
      "Jpeg"
    ]
  },
  {
    "id": "compression-son-video",
    "module": "compression",
    "cle": "son-video",
    "ancre": "son-video",
    "numero": 6,
    "titre": "Le son et la vidéo",
    "consigne": "<p> Avance image par image avec « Image suivante ». La première image est envoyée entière ; ensuite, seuls les pixels encadrés sont envoyés. Compare les deux compteurs : images entières d'un côté, image clé et différences de l'autre. L'écart grandit à chaque image. </p>",
    "composants": [
      "Video"
    ]
  },
  {
    "id": "construire-ensemble-ecrire",
    "module": "construire-ensemble",
    "cle": "ecrire",
    "ancre": "ecrire",
    "numero": 0,
    "titre": "Écrire ensemble",
    "consigne": "<p> Bouge le curseur « Personnes qui surveillent la page », puis clique sur « Vingt nouvelles dégradations ». Chaque barre montre combien de temps une dégradation reste visible ; lis la durée moyenne en dessous. Avec une seule personne, c'est long ; avec vingt ou cent, ça tombe à quelques minutes, alors que chacune ne regarde qu'une minute sur cent. </p>",
    "composants": [
      "Patrouille"
    ]
  },
  {
    "id": "construire-ensemble-galaxies",
    "module": "construire-ensemble",
    "cle": "galaxies",
    "ancre": "galaxies",
    "numero": 2,
    "titre": "Classer des galaxies",
    "consigne": "<p> Bouge le curseur « Avis par galaxie » de 1 à 15 et compte les croix, les galaxies mal classées : elles fondent à mesure que les avis s'ajoutent. Les points d'interrogation marquent les galaxies où les avis sont partagés à égalité, mises de côté pour être revues. Change aussi la fiabilité de chaque volontaire avec le second curseur, et clique sur « D'autres galaxies » pour un nouveau tirage. </p>",
    "composants": [
      "Galaxies"
    ]
  },
  {
    "id": "construire-ensemble-communs",
    "module": "construire-ensemble",
    "cle": "communs",
    "ancre": "communs",
    "numero": 3,
    "titre": "Des règles pour durer",
    "consigne": "<p> Choisis une des trois règles du groupe, puis clique sur « Jouer trente saisons ». Suis le nombre de poissons dans le lac, saison après saison, et lis le bilan : la saison où le lac se vide, ou ce qui reste après trente saisons, et la pêche totale du groupe. Compare les trois réglages : le quota seul ne suffit pas. </p>",
    "composants": [
      "Communs"
    ]
  },
  {
    "id": "couches-encapsulation",
    "module": "couches",
    "cle": "encapsulation",
    "ancre": "encapsulation",
    "numero": 3,
    "titre": "L'enveloppe dans l'enveloppe",
    "consigne": "<p> Avance avec « Suivant → ». Chez toi, regarde les boîtes s'emboîter : chaque couche ajoute la sienne <strong>autour</strong> des autres. Au commutateur, remarque que rien ne change. Au routeur, cherche les valeurs surlignées : le TTL baisse de 1, et les adresses MAC sont toutes neuves, alors que les adresses IP n'ont pas bougé. Chez le serveur, les boîtes s'ouvrent une à une. </p>",
    "composants": [
      "Encapsulation"
    ]
  },
  {
    "id": "couches-classer",
    "module": "couches",
    "cle": "classer",
    "ancre": "classer",
    "numero": 4,
    "titre": "À chacun sa couche",
    "consigne": "<p> Pour chaque élément, clique sur la couche où tu le ranges, puis lis la correction avant de passer au suivant. Attention : pour trois éléments, il n'y a pas de case nette, et plusieurs réponses sont acceptées. Lesquels ? </p>",
    "composants": [
      "Classer"
    ]
  },
  {
    "id": "courriel-envoyer",
    "module": "courriel",
    "cle": "envoyer",
    "ancre": "envoyer",
    "numero": 0,
    "titre": "Écrire et envoyer",
    "consigne": "<p> Avance avec « Suivant → » et lis la conversation entre le logiciel d'Alex (« C: ») et son serveur (« S: »). Chaque réponse du serveur commence par un code à trois chiffres. Remarque le moment où la conversation passe au chiffrement, avant le mot de passe, et la différence entre l'enveloppe (<code>MAIL FROM</code>, <code>RCPT TO</code>) et la lettre (<code>From:</code>, <code>To:</code>). </p>",
    "composants": [
      "Dialogue"
    ]
  },
  {
    "id": "courriel-mx",
    "module": "courriel",
    "cle": "mx",
    "ancre": "mx",
    "numero": 1,
    "titre": "Trouver le serveur du destinataire",
    "consigne": "<p> Avance pas à pas avec « Tout va bien », puis recommence avec « mx1 en panne ». Regarde la réponse du DNS : deux serveurs, chacun précédé d'un nombre. Remarque lequel est essayé en premier, et ce qui arrive quand il ne répond pas. </p>",
    "composants": [
      "Mx"
    ]
  },
  {
    "id": "courriel-transport",
    "module": "courriel",
    "cle": "transport",
    "ancre": "transport",
    "numero": 2,
    "titre": "De serveur en serveur",
    "consigne": "<p> Avance avec « Suivant → » et regarde le bloc des en-têtes : à chaque serveur, une nouvelle ligne apparaît <strong>en haut</strong>. À la dernière étape, lis les lignes <code>Received:</code> de bas en haut et compare les heures : tu refais le trajet du message dans l'ordre. </p>",
    "composants": [
      "Received"
    ]
  },
  {
    "id": "courriel-preuves",
    "module": "courriel",
    "cle": "preuves",
    "ancre": "preuves",
    "numero": 3,
    "titre": "Prouver qui envoie : SPF, DKIM, DMARC",
    "consigne": "<p> Choisis un scénario, puis avance contrôle par contrôle. Commence par « Message authentique », puis « Usurpation » : remarque que SPF et DKIM y réussissent quand même, et que tout se joue sur l'alignement. Termine par « Transfert automatique », où c'est SPF qui échoue pour un message pourtant légitime. </p>",
    "composants": [
      "Controle"
    ]
  },
  {
    "id": "dark-net-oignon",
    "module": "dark-net",
    "cle": "oignon",
    "ancre": "oignon",
    "numero": 1,
    "titre": "Un oignon à trois couches",
    "consigne": "<p> Avance avec « Suivant » et suis la demande, enveloppée de trois couches, d'un relais à l'autre : à chaque relais, une couche tombe. Regarde surtout le tableau « Ce que voit chaque maillon » : aucune ligne ne sait à la fois qui envoie et quel site est demandé. Décoche ensuite « le site utilise HTTPS » : le relais de sortie voit alors le contenu. </p>",
    "composants": [
      "Oignon"
    ]
  },
  {
    "id": "deliberer-polis",
    "module": "deliberer",
    "cle": "polis",
    "ancre": "polis",
    "numero": 0,
    "titre": "Cartographier les opinions",
    "consigne": "<p> Chaque point est une personne : deux points proches ont voté de façon semblable. Coche « Montrer les groupes trouvés par l'algorithme » et regarde les deux couleurs. Sous la carte, lis les chiffres de chaque phrase : certaines sont marquées « divise », d'autres « consensus » parce que les deux groupes sont d'accord. Change le nombre de participant·es ou clique sur « D'autres participant·es » : les points bougent, mais des phrases de consensus restent. </p>",
    "composants": [
      "Polis"
    ]
  },
  {
    "id": "deliberer-notes",
    "module": "deliberer",
    "cle": "notes",
    "ancre": "notes",
    "numero": 1,
    "titre": "Des notes qui font le pont",
    "consigne": "<p> Commence avec la règle « La majorité » et le camp A à 70 % : regarde la colonne « Affichée ? » et la phrase sous le tableau, des notes qui penchent vers un camp passent. Bouge le curseur « Part du camp A » : le résultat change avec la taille des camps. Choisis ensuite « Le pont » : seules les notes utiles pour les deux camps restent affichées, quelle que soit la position du curseur. </p>",
    "composants": [
      "Pont"
    ]
  },
  {
    "id": "deliberer-tirage",
    "module": "deliberer",
    "cle": "tirage",
    "ancre": "tirage",
    "numero": 2,
    "titre": "Tirer au sort",
    "consigne": "<p> Trois blocs : la population, une assemblée de 150 volontaires et une assemblée de 150 personnes tirées au sort par catégories. Compare les jauges ligne par ligne, surtout la part des moins de 35 ans et des diplômé·es, et lis la phrase en dessous. Clique sur « Former de nouvelles assemblées » : les chiffres bougent un peu, mais les volontaires ne ressemblent toujours pas à la population. </p>",
    "composants": [
      "Tirage"
    ]
  },
  {
    "id": "economie-tuyaux",
    "module": "economie",
    "cle": "tuyaux",
    "ancre": "tuyaux",
    "numero": 0,
    "titre": "Qui paie les tuyaux ?",
    "consigne": "<p> Le schéma relie une plateforme vidéo à ton fournisseur d'accès. Clique tour à tour sur « Transit », « Peering privé » et « Peering public ». Lis la ligne « Qui paie ? » : elle change à chaque chemin. Regarde aussi la barre des parts : deux chemins transportent presque tout le trafic, le peering public très peu. </p>",
    "composants": [
      "Tuyaux"
    ]
  },
  {
    "id": "economie-enchere",
    "module": "economie",
    "cle": "enchere",
    "ancre": "enchere",
    "numero": 2,
    "titre": "Une publicité vendue aux enchères en 120 millisecondes",
    "consigne": "<p> Avance avec « Suivant → » et suis le chronomètre en millisecondes, jusqu'à la limite de 120 ms. Lis à chaque étape qui parle à qui : le site, la bourse, puis trois acheteurs automatiques. Remarque l'acheteur C, arrivé trop tard, et surtout la dernière étape : même les perdants ont reçu la description de la page et de ton appareil. </p>",
    "composants": [
      "Enchere"
    ]
  },
  {
    "id": "economie-argent",
    "module": "economie",
    "cle": "argent",
    "ancre": "argent",
    "numero": 3,
    "titre": "D'où vient l'argent ?",
    "consigne": "<p> Clique sur chaque entreprise et compare la barre colorée. Chez Alphabet et Meta, la publicité occupe presque toute la place. Pour Amazon, compare les deux boutons « ventes » et « résultat d'exploitation » : le cloud pèse peu dans ce qu'Amazon vend, mais beaucoup dans ce qu'il gagne. </p>",
    "composants": [
      "Argent"
    ]
  },
  {
    "id": "entree-a-la-page-avant",
    "module": "entree-a-la-page",
    "cle": "avant",
    "ancre": "avant",
    "numero": 0,
    "titre": "Avant même d'appuyer sur Entrée",
    "consigne": "<p> Tape quelque chose dans la barre, ou clique sur un des exemples proposés. Regarde le verdict : « Adresse » ou « Recherche ». Pour une adresse, lis le découpage en schéma, hôte et chemin, et remarque quand le navigateur ajoute lui-même <code>https</code>. Essaie « chat qui dort » : les espaces suffisent à en faire une recherche. </p>",
    "composants": [
      "BarreAdresse"
    ]
  },
  {
    "id": "entree-a-la-page-nom",
    "module": "entree-a-la-page",
    "cle": "nom",
    "ancre": "nom",
    "numero": 1,
    "titre": "Le nom devient une adresse",
    "consigne": "<p> Choisis d'abord « Mémoire vide », puis avance avec « Suivant ▶ » et suis la flèche : le résolveur interroge la racine, puis le registre de <code>.net</code>, puis les serveurs du domaine. Chacun ne sait qu'une partie de la réponse. Essaie ensuite « Cas courant » et « Déjà en mémoire » : compte les questions, il en faut de moins en moins grâce à la mémoire. </p>",
    "composants": [
      "QuestionDns"
    ]
  },
  {
    "id": "entree-a-la-page-box",
    "module": "entree-a-la-page",
    "cle": "box",
    "ancre": "box",
    "numero": 2,
    "titre": "Ta box et ton réseau local",
    "consigne": "<p> Choisis un appareil et « IPv4 (avec NAT) », puis avance avec « Suivant ▶ ». Regarde les lignes « De » et « À » du paquet : à la sortie, la box remplace l'adresse privée par la sienne et note la correspondance dans sa table. Au retour, elle s'en sert pour retrouver le bon appareil. Recommence en « IPv6 » : plus de table, chaque appareil garde sa propre adresse. </p>",
    "composants": [
      "BoxNat"
    ]
  },
  {
    "id": "entree-a-la-page-liaison",
    "module": "entree-a-la-page",
    "cle": "liaison",
    "ancre": "liaison",
    "numero": 3,
    "titre": "Ouvrir la liaison",
    "consigne": "<p> Avance avec « Suivant ▶ ». Les trois premiers messages (SYN, SYN-ACK, ACK) forment la poignée de main. Ensuite, surveille la « Mémoire de réception du navigateur » : les morceaux arrivent dans le désordre et le n° 4 se perd. Lis la ligne « Lisible pour l'instant » : elle reste bloquée tant que le morceau manquant n'est pas renvoyé. </p>",
    "composants": [
      "PoigneeTcp"
    ]
  },
  {
    "id": "entree-a-la-page-cadenas",
    "module": "entree-a-la-page",
    "cle": "cadenas",
    "ancre": "cadenas",
    "numero": 4,
    "titre": "Le cadenas",
    "consigne": "<p> Avance avec « Suivant ▶ ». À l'étape 2, choisis une couleur secrète de chaque côté. Regarde la colonne du milieu : c'est tout ce que l'espion voit passer, la couleur commune et les deux mélanges. À la fin, compare l'essai de l'espion à la vraie couleur finale : le navigateur et le serveur ont la même, l'espion non, car il lui manque un secret. </p>",
    "composants": [
      "PotsDePeinture"
    ]
  },
  {
    "id": "entree-a-la-page-voyage",
    "module": "entree-a-la-page",
    "cle": "voyage",
    "ancre": "voyage",
    "numero": 5,
    "titre": "Le voyage des paquets",
    "consigne": "<p> Clique sur « Envoyer un paquet ▶ » et suis-le de saut en saut : son TTL baisse de 1 à chaque routeur, et la liste « Ce que verrait traceroute » se remplit. Coupe ensuite un lien, en cliquant sur un trait ou dans la liste, et renvoie un paquet : une autre route est trouvée. Choisis enfin « À New York » : même à la vitesse de la lumière, la traversée de l'Atlantique prend du temps. </p>",
    "composants": [
      "VoyagePaquets"
    ]
  },
  {
    "id": "entree-a-la-page-serveur",
    "module": "entree-a-la-page",
    "cle": "serveur",
    "ancre": "serveur",
    "numero": 6,
    "titre": "Le serveur répond",
    "consigne": "<p> Choisis un site et une page, puis clique sur « Envoyer la requête ▶ ». Regarde quel casier s'ouvre : le serveur choisit le dossier grâce au nom du site demandé. Lis la réponse : le code <code>200</code> si la page existe dans ce dossier, <code>404</code> sinon. Essaie <code>/horaires/</code> sur rouages.net, puis sur la boulangerie. </p>",
    "composants": [
      "ServeurCasiers"
    ]
  },
  {
    "id": "entree-a-la-page-retour",
    "module": "entree-a-la-page",
    "cle": "retour",
    "ancre": "retour",
    "numero": 7,
    "titre": "Le retour, et tout ce qui manque encore",
    "consigne": "<p> Clique sur « Mesurer cette page maintenant ▶ » : ton navigateur compte les requêtes que cette page a vraiment faites, domaine par domaine. Compare avec la colonne de droite, une page web typique. Regarde surtout s'il y a des services « tiers », c'est-à-dire fournis par d'autres que l'éditeur du site. </p>",
    "composants": [
      "CompteurRequetes"
    ]
  },
  {
    "id": "entree-a-la-page-affichage",
    "module": "entree-a-la-page",
    "cle": "affichage",
    "ancre": "affichage",
    "numero": 8,
    "titre": "L'affichage",
    "consigne": "<p> Avance avec « Suivant ▶ » et regarde la partie surlignée à gauche, puis ce qui apparaît à droite : l'arbre DOM, puis l'aperçu de la page. À l'étape « Mise en page », les tailles affichées sont mesurées à l'instant dans ton navigateur : elles changent avec la largeur de ton écran. </p>",
    "composants": [
      "Affichage"
    ]
  },
  {
    "id": "etats-regulation-non-droit",
    "module": "etats-regulation",
    "cle": "non-droit",
    "ancre": "non-droit",
    "numero": 0,
    "titre": "Internet, zone de non-droit ?",
    "consigne": "<p> Regarde d'abord les barres : la part des pays qui ont une loi de protection des données, région par région. Clique ensuite sur chaque pays pour lire sa loi et son année. Remarque la note sous les barres : avoir une loi ne veut pas dire qu'elle est appliquée. </p>",
    "composants": [
      "Monde"
    ]
  },
  {
    "id": "etats-regulation-donnees",
    "module": "etats-regulation",
    "cle": "donnees",
    "ancre": "donnees",
    "numero": 1,
    "titre": "Tes données : le RGPD",
    "consigne": "<p> Deux animations. Dans la première, choisis un droit, tape le nom d'une organisation, et lis la lettre qui se fabrique : elle cite l'article du RGPD et le délai d'un mois. Rien n'est envoyé. Dans la seconde, avance avec « Suivant ▶ » dans le cas Meta : regarde l'autorité irlandaise mener l'enquête seule, les autres autorités objecter, puis le comité européen trancher. </p>",
    "composants": [
      "DemandeRgpd",
      "Guichet"
    ]
  },
  {
    "id": "etats-regulation-plateformes",
    "module": "etats-regulation",
    "cle": "plateformes",
    "ancre": "plateformes",
    "numero": 2,
    "titre": "Les plateformes : DSA et DMA",
    "consigne": "<p> Pour chaque plateforme, essaie de deviner ce que l'Union européenne lui reproche, puis ouvre la carte. Lis le vrai grief et son issue. Remarque sur quoi ils portent : la transparence, la sécurité des produits, la conception du service. </p>",
    "composants": [
      "Griefs"
    ]
  },
  {
    "id": "etats-regulation-ia",
    "module": "etats-regulation",
    "cle": "ia",
    "ancre": "ia",
    "numero": 3,
    "titre": "L'IA : l'AI Act et les autres",
    "consigne": "<p> Déplace le curseur « Nous sommes en » d'année en année. Regarde quelles étapes du règlement s'allument, et lis la phrase en dessous : combien d'étapes s'appliquent, et laquelle vient ensuite. Remarque les dates barrées : ce sont les obligations repoussées. </p>",
    "composants": [
      "Calendrier"
    ]
  },
  {
    "id": "etats-regulation-neutralite",
    "module": "etats-regulation",
    "cle": "neutralite",
    "ancre": "neutralite",
    "numero": 4,
    "titre": "La neutralité du net",
    "consigne": "<p> Pour chaque cas, réponds « Permis » ou « Interdit », puis lis l'explication avant de passer au cas suivant. Remarque la frontière : favoriser ou ralentir une appli est interdit, mais gérer un embouteillage sans regarder quelle appli est utilisée, ou bloquer un site sur ordre d'un juge, reste permis. </p>",
    "composants": [
      "Neutralite"
    ]
  },
  {
    "id": "etats-regulation-bloquer",
    "module": "etats-regulation",
    "cle": "bloquer",
    "ancre": "bloquer",
    "numero": 5,
    "titre": "Bloquer",
    "consigne": "<p> Dans la première animation, clique sur « Bloquer ici » à l'une des quatre étapes de la connexion. Lis ce que voit le réseau et les effets de bord : selon l'étape, on touche plus ou moins de sites innocents. Dans la seconde, devine pour chaque cas qui a ordonné le blocage, puis ouvre la carte : regarde surtout la ligne « Quel contrôle ? ». </p>",
    "composants": [
      "Blocage",
      "QuiBloque"
    ]
  },
  {
    "id": "etats-regulation-couper",
    "module": "etats-regulation",
    "cle": "couper",
    "ancre": "couper",
    "numero": 6,
    "titre": "Couper",
    "consigne": "<p> Lis les barres année par année : le nombre de coupures recensées augmente. Puis regarde les pays qui ont le plus coupé en 2025. Lis bien la note « Comment on compte » : une coupure de deux heures et une de deux ans comptent pareil, donc ce chiffre ne dit pas tout. </p>",
    "composants": [
      "Coupures"
    ]
  },
  {
    "id": "gouvernance-technique-couches",
    "module": "gouvernance-technique",
    "cle": "couches",
    "ancre": "couches",
    "numero": 0,
    "titre": "Qui dirige internet ?",
    "consigne": "<p> Clique sur chaque couche de la pile, du haut vers le bas. Lis à chaque fois « Qui ? » et « Comment ? ». Remarque que l'organisation change d'une couche à l'autre : aucune ne s'occupe de tout. </p>",
    "composants": [
      "Couches"
    ]
  },
  {
    "id": "gouvernance-technique-rfc",
    "module": "gouvernance-technique",
    "cle": "rfc",
    "ancre": "rfc",
    "numero": 1,
    "titre": "Les RFC : des règles qui demandent l'avis",
    "consigne": "<p> Deux animations. Dans la première, avance avec « Suivant ▶ » et regarde le nom du document changer, du brouillon jusqu'à la RFC numérotée. Lis à chaque étape la ligne « Qui décide ». Dans la seconde, devine le statut de chaque RFC, puis passe à la suivante : remarque que peu de RFC sont des « normes d'internet ». </p>",
    "composants": [
      "ParcoursRfc",
      "TriRfc"
    ]
  },
  {
    "id": "gouvernance-technique-consensus",
    "module": "gouvernance-technique",
    "cle": "consensus",
    "ancre": "consensus",
    "numero": 2,
    "titre": "Ni rois, ni présidents, ni votes",
    "consigne": "<p> Avance avec « Suivant ▶ » dans ce groupe de travail fictif. Regarde les jauges A et B, puis la ligne d'état. À l'étape 3, A est toujours largement préférée, mais une seule objection technique bloque tout. Remarque ce qui débloque la situation : pas plus de voix, une réponse à l'objection. </p>",
    "composants": [
      "Hum"
    ]
  },
  {
    "id": "gouvernance-technique-salle",
    "module": "gouvernance-technique",
    "cle": "salle",
    "ancre": "salle",
    "numero": 3,
    "titre": "Ouvert à tous… vraiment ?",
    "consigne": "<p> Dans le menu « Afficher », choisis d'abord une réunion, puis une autre : regarde quel pays arrive en tête et lis la phrase en dessous. Choisis ensuite les vues de l'enquête 2025 : genre, régions, secteurs. Remarque les toutes petites barres : ce sont les gens qui manquent. </p>",
    "composants": [
      "Salle"
    ]
  },
  {
    "id": "gouvernance-technique-adresses",
    "module": "gouvernance-technique",
    "cle": "adresses",
    "ancre": "adresses",
    "numero": 4,
    "titre": "D'où vient ton adresse IP ?",
    "consigne": "<p> Avance avec « Suivant ▶ » et suis l'adresse de main en main : l'IANA, le registre régional, l'opérateur, ta box, ton appareil. Regarde le bloc se rétrécir à chaque maillon. Le tableau en dessous montre les cinq registres régionaux et l'état de leurs adresses IPv4. </p>",
    "composants": [
      "Adresse"
    ]
  },
  {
    "id": "gouvernance-technique-racine",
    "module": "gouvernance-technique",
    "cle": "racine",
    "ancre": "racine",
    "numero": 5,
    "titre": "Les noms et la racine",
    "consigne": "<p> Lis les trois compteurs : 13 lettres, 12 opérateurs, et plus de 2 000 instances. Clique sur une lettre : les points qui lui appartiennent s'allument, et la phrase dit qui l'exploite et combien de copies elle a. Repère les lettres encadrées : ce sont celles exploitées hors des États-Unis. </p>",
    "composants": [
      "Racine"
    ]
  },
  {
    "id": "gouvernance-technique-etats",
    "module": "gouvernance-technique",
    "cle": "etats",
    "ancre": "etats",
    "numero": 6,
    "titre": "Et les États ?",
    "consigne": "<p> Pour chaque action, demande-toi qui pourrait la faire, puis ouvre la carte pour lire la réponse. Remarque combien de fois la réponse est « personne » ou un refus : aucune organisation ne peut tout décider seule. </p>",
    "composants": [
      "Couper"
    ]
  },
  {
    "id": "histoire-ia-frise",
    "module": "histoire-ia",
    "cle": "frise",
    "ancre": "frise",
    "numero": 0,
    "titre": "Deux mille ans de machines",
    "consigne": "<p> Choisis une région, puis un thème, et regarde le compteur : combien d'événements restent affichés. Coche « seulement les pionnières » pour voir les femmes qu'on cite rarement. Remarque combien de dates viennent d'ailleurs que des États-Unis, et que chaque date donne sa source, à ouvrir pour vérifier. </p>",
    "composants": [
      "FriseHistoire"
    ]
  },
  {
    "id": "histoire-informatique-frise",
    "module": "histoire-informatique",
    "cle": "frise",
    "ancre": "frise",
    "numero": 0,
    "titre": "Deux mille ans de calcul",
    "consigne": "<p> Choisis une région, puis un thème, et regarde le compteur : combien d'événements restent affichés. Coche « seulement les pionnières » pour voir les femmes que les récits oublient. Remarque combien de dates viennent d'ailleurs que des États-Unis et du Royaume-Uni, et que chaque date donne sa source, à ouvrir pour vérifier. </p>",
    "composants": [
      "FriseHistoire"
    ]
  },
  {
    "id": "histoire-internet-frise",
    "module": "histoire-internet",
    "cle": "frise",
    "ancre": "frise",
    "numero": 0,
    "titre": "Un siècle et demi de réseaux",
    "consigne": "<p> Choisis une région, puis un thème, et regarde le compteur : combien d'événements restent affichés. Coche « seulement les pionnières » pour voir les femmes qui ont tenu l'annuaire, les noms ou les commutateurs. Remarque que chaque date donne sa source, à ouvrir pour vérifier. </p>",
    "composants": [
      "FriseHistoire"
    ]
  },
  {
    "id": "ia-agir-boucle",
    "module": "ia-agir",
    "cle": "boucle",
    "ancre": "boucle",
    "numero": 0,
    "titre": "Percevoir, décider, agir",
    "consigne": "<p> Le trait montre le trajet du robot, de gauche à droite, par rapport à la ligne à suivre. Laisse le retard à 0 et monte la « Force de la réaction » : le robot rejoint la ligne de plus en plus vite. Augmente ensuite le « Retard de la perception » : avec une réaction forte, il dépasse la ligne, puis zigzague. Lis la phrase sous le schéma : elle dit ce qui ne va pas. </p>",
    "composants": [
      "Ligne"
    ]
  },
  {
    "id": "ia-agir-freiner",
    "module": "ia-agir",
    "cle": "freiner",
    "ancre": "freiner",
    "numero": 1,
    "titre": "Voir n’est pas comprendre",
    "consigne": "<p> Les boutons te placent aux moments clés de l'accident ; le curseur choisit quand le freinage commence, et les cases sa force. Commence par « Première détection (5,6 s) » : la voiture s'arrête largement à temps. Puis clique sur « Urgence reconnue » et « Après une seconde d'attente », et lis la vitesse de l'impact. Cherche le dernier moment où freiner suffisait encore. </p>",
    "composants": [
      "Freinage"
    ]
  },
  {
    "id": "ia-chercher-chemin",
    "module": "ia-chercher",
    "cle": "chemin",
    "ancre": "chemin",
    "numero": 0,
    "titre": "Le plus court chemin",
    "consigne": "<p> Clique sur « Chercher » et regarde les carrefours examinés se colorer, dans l'ordre. Ils s'étendent en onde autour de D, dans toutes les directions, même à l'opposé de A. Lis la ligne sous le plan : le nombre de carrefours examinés et la durée du trajet trouvé, qui contourne le bouchon. C'est lent, mais le résultat est sûr. </p>",
    "composants": [
      "Itineraire"
    ]
  },
  {
    "id": "ia-chercher-astar",
    "module": "ia-chercher",
    "cle": "astar",
    "ancre": "astar",
    "numero": 1,
    "titre": "Chercher malin : A*",
    "consigne": "<p> Choisis une méthode, puis clique sur « Chercher ». Compare, sous le plan, le nombre de carrefours examinés et la durée du trajet. A* trouve le même trajet que Dijkstra en examinant bien moins de carrefours. « Foncer vers l'arrivée » en examine encore moins… mais se jette dans le bouchon. Aller vite ou être sûr : c'est un choix. </p>",
    "composants": [
      "Itineraire"
    ]
  },
  {
    "id": "ia-chercher-tournee",
    "module": "ia-chercher",
    "cle": "tournee",
    "ancre": "tournee",
    "numero": 2,
    "titre": "Trop de tournées",
    "consigne": "<p> Clique sur les hameaux dans l'ordre de ta tournée, puis lis sa longueur et celle de la meilleure possible. Essaie ensuite « Au plus proche », « Décroiser (2-opt) » et « Essayer les 2 520 ». Regarde surtout le tableau : le nombre de tournées explose quand on ajoute des villes. C'est pour cela qu'au-delà de quelques villes, on ne peut plus tout essayer. </p>",
    "composants": [
      "Tournee"
    ]
  },
  {
    "id": "ia-chercher-fourmis",
    "module": "ia-chercher",
    "cle": "fourmis",
    "ancre": "fourmis",
    "numero": 3,
    "titre": "S'inspirer des fourmis",
    "consigne": "<p> Clique sur « Une génération », puis sur « 10 générations ». Les traits épais sont les liaisons qui portent beaucoup de phéromone : regarde-les se concentrer sur quelques routes, pendant que les autres s'effacent. Lis la longueur de la meilleure tournée et compare-la à la référence. Coche « Montrer la meilleure tournée trouvée » pour la voir. Aucune fourmi ne connaît la solution : elle vient du groupe. </p>",
    "composants": [
      "Fourmis"
    ]
  },
  {
    "id": "ia-chercher-evolution",
    "module": "ia-chercher",
    "cle": "evolution",
    "ancre": "evolution",
    "numero": 4,
    "titre": "S'inspirer de l'évolution",
    "consigne": "<p> Chaque ligne est un sac de la population, chaque case colorée un objet emporté ; les sacs trop lourds sont grisés. Clique sur « Une génération » plusieurs fois, ou sur « 10 générations ». Regarde le meilleur sac, son poids et son utilité, et compare au meilleur possible. Les lignes se ressemblent de plus en plus : la population converge. Avec « Nouvelle population », vérifie que le résultat n'est pas garanti. </p>",
    "composants": [
      "Evolution"
    ]
  },
  {
    "id": "ia-classer-trier",
    "module": "ia-classer",
    "cle": "trier",
    "ancre": "trier",
    "numero": 0,
    "titre": "Trier, c'est décider",
    "consigne": "<p> Pour chaque courriel, clique sur « Spam » ou « Normal ». Après chaque choix, lis l'indice qui s'affiche. Remarque ce sur quoi tu t'es appuyé·e : l'expéditeur, ce qu'on te demande, le ton. Un filtre anti-spam cherche aussi des indices, mais il les transforme en nombres. </p>",
    "composants": [
      "Trier"
    ]
  },
  {
    "id": "ia-classer-bayes",
    "module": "ia-classer",
    "cle": "bayes",
    "ancre": "bayes",
    "numero": 1,
    "titre": "Compter les mots",
    "consigne": "<p> Écris un message, ou clique sur un des exemples. Lis la probabilité de spam, puis la liste des mots qui ont pesé, avec leur poids (×8 vers le spam, ÷3 vers le normal…). Essaie « Une vraie banque » : le filtre se trompe, car il ne comprend pas la négation. Avec « C'est normal », apprends-lui ce message et réessaie : il a recompté ses mots. </p>",
    "composants": [
      "FiltreSpam"
    ]
  },
  {
    "id": "ia-classer-seuil",
    "module": "ia-classer",
    "cle": "seuil",
    "ancre": "seuil",
    "numero": 2,
    "titre": "Le seuil : quelle erreur préfères-tu ?",
    "consigne": "<p> Chaque point est un courriel jamais vu, placé selon la probabilité de spam que lui donne le filtre. Déplace le curseur « Seuil de blocage » : tout ce qui est dans la zone grisée est bloqué. Regarde le tableau : quand une erreur baisse, l'autre monte. Il faut donc choisir laquelle on préfère éviter. </p>",
    "composants": [
      "Seuil"
    ]
  },
  {
    "id": "ia-classer-arbre",
    "module": "ia-classer",
    "cle": "arbre",
    "ancre": "arbre",
    "numero": 3,
    "titre": "Un arbre qui s'explique",
    "consigne": "<p> Lis l'arbre appris : une seule question suffit, sur l'expéditeur. Regarde le score à l'examen et les courriels ratés. Décoche cette question dans « Questions que l'arbre a le droit de poser » : l'arbre en choisit d'autres, et tu peux lire pourquoi il se trompe sur chaque courriel. Avec une boîte noire, ce raccourci resterait invisible. </p>",
    "composants": [
      "ArbreCourriel"
    ]
  },
  {
    "id": "ia-classer-personnes",
    "module": "ia-classer",
    "cle": "personnes",
    "ancre": "personnes",
    "numero": 4,
    "titre": "Quand on classe des personnes",
    "consigne": "<p> Lis ce que l'IA a appris des décisions passées, puis compare les barres : la part de femmes et d'hommes qualifiés retenus. Décoche « genre » : l'écart reste. Décoche aussi « interruption de carrière » : l'écart disparaît. Une autre colonne peut donc porter le même biais. Les données sont inventées pour l'exemple. </p>",
    "composants": [
      "TriCV"
    ]
  },
  {
    "id": "ia-collective-donnees",
    "module": "ia-collective",
    "cle": "donnees",
    "ancre": "donnees",
    "numero": 0,
    "titre": "Des milliards de pages",
    "consigne": "<p> Pour chaque source, compare les deux barres : la grise donne sa part du volume de données, la colorée sa part des exemples d'entraînement. Wikipédia et les livres pèsent plus que leur volume, le web filtré moins. Clique sur « Tirer 100 exemples » et lis le décompte : chaque exemple est un morceau de texte écrit par quelqu'un. Ce mélange est un choix des créateurs du modèle. </p>",
    "composants": [
      "Melange"
    ]
  },
  {
    "id": "ia-collective-recaptcha",
    "module": "ia-collective",
    "cle": "recaptcha",
    "ancre": "recaptcha",
    "numero": 1,
    "titre": "Un mot pour un livre",
    "consigne": "<p> Clique sur « Mot suivant » : un mot mal imprimé apparaît, puis la liste des lectures, des logiciels puis des personnes, avec les voix obtenues. Le mot est retenu dès qu'une lecture atteint deux voix et demie. Clique ensuite sur « 1 000 mots » : la plupart du temps, deux personnes suffisent, et presque tous les mots sont justes. Aucune personne ne voit les autres réponses : l'accord vient du vote. </p>",
    "composants": [
      "Recaptcha"
    ]
  },
  {
    "id": "ia-collective-preferer",
    "module": "ia-collective",
    "cle": "preferer",
    "ancre": "preferer",
    "numero": 3,
    "titre": "Préférer une réponse",
    "consigne": "<p> Cinq réponses à la même question sont classées par score, du haut vers le bas. Déplace le curseur qui règle la part d'annotateur·rices qui aiment le détail : l'ordre change. Décoche « Elles et ils ont le temps de vérifier » : une réponse fausse mais flatteuse peut monter en tête. Tu peux aussi comparer toi-même deux réponses. Le score suit les goûts de qui compare, pas forcément la vérité. </p>",
    "composants": [
      "Recompense"
    ]
  },
  {
    "id": "ia-creer-bruit",
    "module": "ia-creer",
    "cle": "bruit",
    "ancre": "bruit",
    "numero": 0,
    "titre": "Du bruit à la forme",
    "consigne": "<p> En gris, 160 exemples dessinent une étoile. Clique sur « Noyer les exemples dans le bruit » : ils deviennent un nuage au hasard. Clique ensuite sur « Générer 40 points » et regarde les points retrouver l'étoile, pas à pas. Lis combien tombent exactement sur un exemple, puis change la « Mémoire du modèle » : parfaite, il recopie ; floue, il produit des points nouveaux. </p>",
    "composants": [
      "Diffusion2D"
    ]
  },
  {
    "id": "ia-creer-image",
    "module": "ia-creer",
    "cle": "image",
    "ancre": "image",
    "numero": 1,
    "titre": "Une image qui sort du bruit",
    "consigne": "<p> Choisis ta demande, puis clique sur « Générer » : de gauche à droite, l'image passe du bruit pur à la forme. Compare ensuite « Image produite » et « L'exemple le plus proche ». Avec une mémoire parfaite, c'est une copie exacte ; avec une mémoire floue, c'est une forme nouvelle. La frontière entre copier et créer dépend de ce que le modèle a retenu. </p>",
    "composants": [
      "DiffusionImage"
    ]
  },
  {
    "id": "ia-creer-musique",
    "module": "ia-creer",
    "cle": "musique",
    "ancre": "musique",
    "numero": 2,
    "titre": "Composer une mélodie",
    "consigne": "<p> Écoute d'abord les trois comptines que la machine connaît. Clique sur « Composer », puis sur « Écouter ». Sur le dessin, une barre par note : en orange, la plus longue suite recopiée telle quelle, et la légende dit de quel air elle vient. Change l'« Audace (température) » et recompose. Avec si peu d'exemples, la machine recopie des passages entiers. </p>",
    "composants": [
      "Melodie"
    ]
  },
  {
    "id": "ia-decident-score",
    "module": "ia-decident",
    "cle": "score",
    "ancre": "score",
    "numero": 0,
    "titre": "Un score qui décide",
    "consigne": "<p> Règle les critères du dossier : revenu, ancienneté, mensualités en cours, incidents de paiement, apport. Lis le score et la décision, puis le détail des points de chaque critère. Quand le crédit est refusé, lis « Ce qui aurait suffi » : c'est l'explication contrefactuelle. Ajoute un incident de paiement : certains critères ne se changent pas. </p>",
    "composants": [
      "Score"
    ]
  },
  {
    "id": "ia-decident-equite",
    "module": "ia-decident",
    "cle": "equite",
    "ancre": "equite",
    "numero": 1,
    "titre": "Juste, mais selon quelle définition ?",
    "consigne": "<p> Le tableau compare les deux groupes, ligne par ligne. Avec le même seuil, la valeur prédictive est proche, mais le groupe B a bien plus de personnes signalées à tort. Décoche « Même seuil pour les deux groupes » et bouge les deux curseurs pour tout égaliser : tu n'y arriveras pas. Coche « Même taux de base » : le dilemme disparaît. C'est la différence de taux de base qui le crée. </p>",
    "composants": [
      "Equite"
    ]
  },
  {
    "id": "ia-decident-controles",
    "module": "ia-decident",
    "cle": "controles",
    "ancre": "controles",
    "numero": 2,
    "titre": "Qui est contrôlé ?",
    "consigne": "<p> Les deux groupes font exactement autant d'erreurs. Chaque barre montre la part des contrôles faits dans le groupe B, tour par tour ; le trait marque sa vraie part des dossiers. Avec « Erreurs trouvées ÷ tous les dossiers du groupe », B reste surcontrôlé. Choisis « Erreurs trouvées ÷ dossiers contrôlés », ou augmente la part des contrôles tirés au hasard, et lis les taux estimés après 10 tours. </p>",
    "composants": [
      "Controles"
    ]
  },
  {
    "id": "ia-entendre-nombres",
    "module": "ia-entendre",
    "cle": "nombres",
    "ancre": "nombres",
    "numero": 0,
    "titre": "Le son en nombres",
    "consigne": "<p> Sur le dessin, la courbe du vrai son, les points des mesures, et la courbe qu'on reconstruit à partir de ces points. Baisse le curseur « Mesures par seconde », ou monte le curseur « Son ». Tant qu'il y a plus du double de mesures, les deux courbes se superposent. En dessous, la courbe reconstruite devient plus lente : compare avec les deux boutons « Écouter ». Ce faux son grave, c'est le repliement. </p>",
    "composants": [
      "Echantillons"
    ]
  },
  {
    "id": "ia-entendre-spectre",
    "module": "ia-entendre",
    "cle": "spectre",
    "ancre": "spectre",
    "numero": 1,
    "titre": "Voir le son",
    "consigne": "<p> Lis l'image : le temps de gauche à droite, les graves en bas, les aigus en haut. Repère les zones les plus sombres, les formants : elles changent de hauteur entre « a », « i » et « ou ». Change de voix : les fines lignes des harmoniques s'écartent, les formants bougent un peu, mais chaque voyelle garde sa signature. Clique sur « Écouter » pour entendre les trois voyelles. </p>",
    "composants": [
      "Spectrogramme"
    ]
  },
  {
    "id": "ia-entendre-reconnaitre",
    "module": "ia-entendre",
    "cle": "reconnaitre",
    "ancre": "reconnaitre",
    "numero": 2,
    "titre": "Reconnaître une voyelle",
    "consigne": "<p> Choisis une voix et une voyelle. Le premier dessin montre les formants que l'ordinateur estime ; le second place la voyelle (✚) sur la carte, près des modèles. Lis la réponse et le score sur les 15 essais. Avec des modèles appris sur « des voix d'hommes », les voix d'enfants sont parfois confondues. Passe à « des voix variées » : les erreurs disparaissent ici. </p>",
    "composants": [
      "Voyelles"
    ]
  },
  {
    "id": "ia-entendre-parler",
    "module": "ia-entendre",
    "cle": "parler",
    "ancre": "parler",
    "numero": 3,
    "titre": "Faire parler une machine",
    "consigne": "<p> Trois curseurs : la hauteur de la voix et les deux premiers formants. Bouge F1 et F2, puis clique sur « Écouter » : la voyelle change. Les boutons de voyelles placent les curseurs sur une voyelle connue, et la légende dit de quelle voyelle tes réglages sont proches. Ces trois réglages suffisent à fabriquer une voyelle. </p>",
    "composants": [
      "Voder"
    ]
  },
  {
    "id": "ia-jouent-arbre",
    "module": "ia-jouent",
    "cle": "arbre",
    "ancre": "arbre",
    "numero": 0,
    "titre": "L’arbre des coups",
    "consigne": "<p> Lance une partie, puis clique sur une case libre : tu joues les ronds. Après chaque coup de l'IA, lis combien de positions elle a examinées et ce qu'elle prévoit. Décoche « Élagage alpha-bêta » et recommence : elle joue les mêmes coups, mais examine bien plus de positions. Essaie de gagner : au mieux, tu feras match nul. </p>",
    "composants": [
      "Arbre"
    ]
  },
  {
    "id": "ia-jouent-apprendre",
    "module": "ia-jouent",
    "cle": "apprendre",
    "ancre": "apprendre",
    "numero": 1,
    "titre": "Apprendre en jouant",
    "consigne": "<p> Choisis l'adversaire de MENACE, puis clique sur « Jouer 20 parties » ou « Jouer 200 parties ». Chaque barre montre une série de 20 parties : victoires, nuls, défaites. Regarde les défaites diminuer au fil des séries, et lis le nombre de perles dans la première boîte. Personne n'a expliqué le morpion à MENACE : seules les perles ont changé. </p>",
    "composants": [
      "Menace"
    ]
  },
  {
    "id": "ia-jouent-go",
    "module": "ia-jouent",
    "cle": "go",
    "ancre": "go",
    "numero": 2,
    "titre": "Le go et le hasard",
    "consigne": "<p> On reste au morpion, pour pouvoir vérifier : les croix doivent jouer. Chaque case libre affiche la part des parties gagnées quand on la joue puis qu'on finit au hasard. Avec peu de parties, le meilleur score peut désigner un mauvais coup. Monte le curseur, clique sur « Rejouer au hasard », et compare avec le verdict exact donné dans la liste des coups. Essaie aussi « Autre position ». </p>",
    "composants": [
      "MonteCarlo"
    ]
  },
  {
    "id": "ia-predire-consommation",
    "module": "ia-predire",
    "cle": "consommation",
    "ancre": "consommation",
    "numero": 1,
    "titre": "Prévoir la consommation",
    "consigne": "<p> La courbe montre quatre semaines connues ; la zone grisée est la semaine à prévoir. Choisis une méthode de prévision et compare son trait à la consommation réelle ; lis l'erreur moyenne sous le dessin. Coche ensuite « une vague de froid arrive » : les méthodes qui recopient le passé se trompent lourdement, pas le modèle qui utilise la température prévue. </p>",
    "composants": [
      "Serie"
    ]
  },
  {
    "id": "ia-predire-correlation",
    "module": "ia-predire",
    "cle": "correlation",
    "ancre": "correlation",
    "numero": 2,
    "titre": "Prédire n’est pas expliquer",
    "consigne": "<p> Chaque point est une journée : les glaces vendues et les coups de soleil soignés. Lis la corrélation : elle est presque parfaite. Coche « comparer à température égale » : elle tombe à presque rien. Coche « interdire la vente de glaces » : le nombre total de coups de soleil ne change pas. Les glaces permettaient de prédire, pas d'agir. </p>",
    "composants": [
      "Correlation"
    ]
  },
  {
    "id": "ia-predire-police",
    "module": "ia-predire",
    "cle": "police",
    "ancre": "police",
    "numero": 3,
    "titre": "Prédire les délits ?",
    "consigne": "<p> Choisis d'abord la réalité dans les deux quartiers, puis la méthode. La bande de 60 cases montre le quartier patrouillé chaque jour ; le tableau compare délits commis, délits enregistrés et jours de patrouille. Avec « là où l'on a enregistré le plus de délits », la patrouille ne quitte plus A, même si B a deux fois plus de délits. Avec la méthode corrigée, B redevient visible. </p>",
    "composants": [
      "Boucle"
    ]
  },
  {
    "id": "ia-recommander-voisins",
    "module": "ia-recommander",
    "cle": "voisins",
    "ancre": "voisins",
    "numero": 0,
    "titre": "Les gens qui te ressemblent",
    "consigne": "<p> Note au moins deux vidéos avec les étoiles. Lis ensuite la liste des personnes qui te ressemblent, avec leur ressemblance et le nombre de vidéos en commun. Sous les autres vidéos s'affiche une note prévue, et la légende propose une recommandation. Change une note : les voisin·es et les recommandations changent. Le système n'a jamais regardé une vidéo, seulement des notes. </p>",
    "composants": [
      "Voisins"
    ]
  },
  {
    "id": "ia-recommander-gouts",
    "module": "ia-recommander",
    "cle": "gouts",
    "ancre": "gouts",
    "numero": 1,
    "titre": "Des goûts cachés",
    "consigne": "<p> Au départ, les vidéos (icônes) et les personnes (initiales) sont placées au hasard. Clique plusieurs fois sur « Entraîner » et regarde l'erreur moyenne baisser. Les vidéos se regroupent par thème, et chaque personne se rapproche de ce qu'elle aime. Personne n'a donné les thèmes au modèle : il les a déduits des notes. Essaie « Repartir du hasard ». </p>",
    "composants": [
      "GoutsCaches"
    ]
  },
  {
    "id": "ia-recommander-objectif",
    "module": "ia-recommander",
    "cle": "objectif",
    "ancre": "objectif",
    "numero": 2,
    "titre": "Ce qu'on optimise",
    "consigne": "<p> Coche les thèmes que tu aimes. Puis fais glisser le curseur « La plateforme optimise » de « ce qui te plaît » vers « le temps passé ». Regarde ton fil changer, et lis le bilan des 5 premières vidéos : combien sont de tes thèmes, combien sont « choc ». Personne n'a programmé « montre des vidéos choc » : c'est un effet de l'objectif choisi. Les chiffres sont inventés. </p>",
    "composants": [
      "Fil"
    ]
  },
  {
    "id": "ia-recommander-boucle",
    "module": "ia-recommander",
    "cle": "boucle",
    "ancre": "boucle",
    "numero": 3,
    "titre": "La boucle de popularité",
    "consigne": "<p> Deux mondes, avec les mêmes douze morceaux ; le n° 1 est le meilleur. Clique plusieurs fois sur « Rejouer un monde » et compare les deux côtés : le gagnant et l'inégalité (Gini). Lis la liste des gagnants en bas. Sans classement visible, l'un des meilleurs gagne presque toujours. Avec le classement, les écarts explosent et le gagnant change selon le hasard du début. </p>",
    "composants": [
      "Boucle"
    ]
  },
  {
    "id": "ia-surveiller-fraude",
    "module": "ia-surveiller",
    "cle": "fraude",
    "ancre": "fraude",
    "numero": 0,
    "titre": "Repérer la fraude",
    "consigne": "<p> Bouge le curseur « Sévérité du blocage » puis le curseur « Qualité du détecteur ». Lis les trois chiffres : fraudes repérées, fraudes passées inaperçues, paiements honnêtes bloqués. La grille de 100 cases montre, sur 100 alertes, combien sont de vraies fraudes. Remarque que tu ne peux pas tout gagner : plus sévère, tu bloques moins d'innocent·es mais tu laisses passer les fraudes ; plus souple, c'est l'inverse. Seul un détecteur excellent donne un bon compromis. </p>",
    "composants": [
      "Alarme"
    ]
  },
  {
    "id": "ia-surveiller-cameras",
    "module": "ia-surveiller",
    "cle": "cameras",
    "ancre": "cameras",
    "numero": 1,
    "titre": "Des caméras qui signalent",
    "consigne": "<p> Choisis ce que l'algorithme devait repérer (une intrusion, une foule trop dense, un objet abandonné), puis l'exploitant (RATP ou SNCF). La grille montre, sur 100 signalements, combien correspondaient à un vrai événement. Compare les cas : les intrusions et les foules sont plutôt bien repérées, les objets abandonnés beaucoup moins. Lis aussi la ligne de chiffres : un signalement exact n'est pas forcément utile pour intervenir. </p>",
    "composants": [
      "Signalements"
    ]
  },
  {
    "id": "ia-texte-prediction",
    "module": "ia-texte",
    "cle": "prediction",
    "ancre": "prediction",
    "numero": 0,
    "titre": "Deviner le mot suivant",
    "consigne": "<p> Clique sur un des mots proposés, ou sur « Laisser le modèle finir la phrase ». Regarde la liste : pour les derniers mots écrits, le modèle affiche les mots qui les suivaient dans ses lectures, avec un pourcentage. Il ne choisit pas au hasard total : il suit ce qu'il a lu. Ouvre « Voir les phrases que le modèle a lues » pour vérifier qu'il ne sait rien d'autre. </p>",
    "composants": [
      "MotSuivant"
    ]
  },
  {
    "id": "ia-texte-tokens",
    "module": "ia-texte",
    "cle": "tokens",
    "ancre": "tokens",
    "numero": 1,
    "titre": "Découper le texte en tokens",
    "consigne": "<p> Dans la partie 1, clique sur « Suivant » : à chaque fusion, l'algorithme colle les deux morceaux voisins les plus fréquents. Dans la partie 2, tape un texte : il est découpé en tokens, chacun avec son numéro. Remarque que les mots fréquents tiennent en un seul token, et les mots rares en plusieurs morceaux. Le modèle, lui, ne voit que les numéros. </p>",
    "composants": [
      "Tokeniseur"
    ]
  },
  {
    "id": "ia-texte-plongements",
    "module": "ia-texte",
    "cle": "plongements",
    "ancre": "plongements",
    "numero": 2,
    "titre": "Les mots deviennent des points",
    "consigne": "<p> Clique sur un mot de la carte pour voir ses voisins : des mots proches ont des sens proches. Choisis ensuite trois mots et clique sur « = ? », ou sur « Essayer chat − chien + chienne ». Lis la phrase sous le calcul : le point le plus proche est parfois un des mots de départ, qu'il faut exclure. Cette carte est dessinée à la main ; les vrais plongements ont des centaines de dimensions. </p>",
    "composants": [
      "Plongements"
    ]
  },
  {
    "id": "ia-texte-attention",
    "module": "ia-texte",
    "cle": "attention",
    "ancre": "attention",
    "numero": 3,
    "titre": "L'attention",
    "consigne": "<p> Choisis le dernier mot de la phrase : « fatigué » ou « étroit ». Regarde les pourcentages sur chaque mot : c'est la part d'attention que « il » leur donne. Avec « fatigué », « il » regarde surtout « chat » ; avec « étroit », surtout « pont ». Un seul mot changé à la fin suffit à changer le sens de « il ». </p>",
    "composants": [
      "Attention"
    ]
  },
  {
    "id": "ia-texte-generation",
    "module": "ia-texte",
    "cle": "generation",
    "ancre": "generation",
    "numero": 4,
    "titre": "Écrire : un peu de hasard",
    "consigne": "<p> Bouge le curseur « Température », puis clique sur « Écrire 5 phrases ». Regarde les barres : à basse température, le mot le plus probable écrase les autres et les phrases se répètent ; à haute température, les mots rares ont leur chance, et les phrases deviennent plus variées, mais aussi plus bizarres. </p>",
    "composants": [
      "Temperature"
    ]
  },
  {
    "id": "ia-texte-fabrication",
    "module": "ia-texte",
    "cle": "fabrication",
    "ancre": "fabrication",
    "numero": 6,
    "titre": "Les coulisses : des humains et des machines",
    "consigne": "<p> Clique sur « Suivant » pour parcourir la chaîne, de « Rassembler des textes » à « Répondre ». À chaque maillon, lis la ligne « Qui ? » : derrière chaque étape, il y a des machines, mais aussi des personnes, souvent invisibles. </p>",
    "composants": [
      "Fabrication"
    ]
  },
  {
    "id": "ia-trompe-pixels",
    "module": "ia-trompe",
    "cle": "pixels",
    "ancre": "pixels",
    "numero": 0,
    "titre": "Quelques pixels",
    "consigne": "<p> Trois carrés : le dessin, la perturbation qu'on lui ajoute, et le résultat. Pousse le curseur vers la droite. Pour toi, le dessin de droite reste le même, juste un peu brouillé. Lis la phrase sous le curseur : à partir d'une certaine force, le modèle change d'avis. Le carré du milieu n'est pas un bruit au hasard : il est calculé pour viser le point faible de ce modèle-là. </p>",
    "composants": [
      "Pixels"
    ]
  },
  {
    "id": "ia-trompe-injection",
    "module": "ia-trompe",
    "cle": "injection",
    "ancre": "injection",
    "numero": 2,
    "titre": "Des instructions cachées",
    "consigne": "<p> Clique sur « Résume-moi cette page » et lis ce que fait l'assistant, ligne par ligne. Coche « Montrer le texte caché » pour voir ce qu'il a lu et que toi tu ne voyais pas. Puis essaie chaque protection, avec et sans reformulation : une seule tient vraiment. </p>",
    "composants": [
      "Injection"
    ]
  },
  {
    "id": "ia-trompe-empoisonnement",
    "module": "ia-trompe",
    "cle": "empoisonnement",
    "ancre": "empoisonnement",
    "numero": 3,
    "titre": "Empoisonner l’apprentissage",
    "consigne": "<p> Le curseur ajoute des dessins piégés (des croix marquées d'un petit carré, étiquetées « rond ») aux 400 dessins d'apprentissage. Surveille les deux chiffres sous le curseur : le premier, les dessins normaux bien classés, ne bouge presque pas ; le second, les croix marquées prises pour des ronds, s'envole. C'est ce contraste qui rend l'attaque discrète. </p>",
    "composants": [
      "Poison"
    ]
  },
  {
    "id": "ia-voir-pixels",
    "module": "ia-voir",
    "cle": "pixels",
    "ancre": "pixels",
    "numero": 0,
    "titre": "Une image, ce sont des nombres",
    "consigne": "<p> Dessine dans la grille « Ce que tu vois », ou clique sur « Un exemple ». À droite, sous « Ce que reçoit l'ordinateur », chaque carré devient un nombre : 0 pour vide, 255 pour plein. Remarque que l'ordinateur ne reçoit ni cercle ni visage, seulement ces 256 nombres. Tout le travail d'une IA qui voit consiste à retrouver la forme dans ces nombres. </p>",
    "composants": [
      "Pixels"
    ]
  },
  {
    "id": "ia-voir-filtres",
    "module": "ia-voir",
    "cle": "filtres",
    "ancre": "filtres",
    "numero": 1,
    "titre": "Des filtres pour voir les bords",
    "consigne": "<p> Choisis un noyau : « Flou », « Bords verticaux », « Bords horizontaux », « Tous les contours ». Compare l'image de départ et le résultat : dans le résultat, l'orange marque les valeurs positives et le bleu les négatives. Avec un filtre de bords, les zones unies deviennent nulles et seuls les contours ressortent. Lis la ligne de calcul : c'est juste une somme de 9 multiplications. </p>",
    "composants": [
      "Convolution"
    ]
  },
  {
    "id": "ia-voir-reseau",
    "module": "ia-voir",
    "cle": "reseau",
    "ancre": "reseau",
    "numero": 2,
    "titre": "Un réseau qui apprend ses filtres",
    "consigne": "<p> Clique sur « Entraîner sur 400 formes » et lis la ligne d'état : elle dit combien de formes jamais vues le réseau reconnaît. Dessine ensuite une forme, ou clique sur un des boutons de forme, et regarde les barres de « Ce que répond le réseau ». Sous « Ses 4 filtres », observe ce que chaque filtre appris fait ressortir dans ton dessin. Personne ne lui a dit de chercher des coins : il l'a appris. </p>",
    "composants": [
      "Formes"
    ]
  },
  {
    "id": "ia-voir-visages",
    "module": "ia-voir",
    "cle": "visages",
    "ancre": "visages",
    "numero": 3,
    "titre": "Quand l'image est un visage",
    "consigne": "<p> Choisis un service testé : Microsoft, Face++ ou IBM. Compare la barre « Tout le monde » avec la barre des femmes à peau foncée et celle des hommes à peau claire. Remarque que le taux d'erreur moyen semble bas, alors qu'il est bien plus élevé pour un groupe. La moyenne cache l'écart. </p>",
    "composants": [
      "Visages"
    ]
  },
  {
    "id": "ia-definir",
    "module": "ia",
    "cle": "definir",
    "ancre": "definir",
    "numero": 0,
    "titre": "IA ou pas ?",
    "consigne": "<p> Pour chaque objet, clique sur « IA » ou « Pas IA », puis lis l'explication qui s'affiche. À la fin, la phrase sous les cartes compte les objets où tu es d'accord avec nous, et ceux qui se discutent vraiment. Remarque qu'il n'y a pas de frontière nette : tout dépend de la définition qu'on choisit. </p>",
    "composants": [
      "IaOuPas"
    ]
  },
  {
    "id": "ia-regles",
    "module": "ia",
    "cle": "regles",
    "ancre": "regles",
    "numero": 1,
    "titre": "Deux façons de faire : des règles ou des exemples",
    "consigne": "<p> Coche des cases dans « Décris un animal ». À gauche, le système expert applique ses règles écrites à la main et explique sa conclusion. À droite, l'arbre appris sur ses exemples répond lui aussi et montre le chemin qu'il a suivi. Essaie avec peu de cases cochées : le système expert peut avouer qu'il ne sait pas, alors que l'arbre tranche toujours, même à tort. </p>",
    "composants": [
      "ReglesOuExemples"
    ]
  },
  {
    "id": "ia-groupes",
    "module": "ia",
    "cle": "groupes",
    "ancre": "groupes",
    "numero": 2,
    "titre": "Apprendre sans professeur",
    "consigne": "<p> Clique sur « Étape suivante » plusieurs fois. À chaque étape, chaque point prend la couleur du centre le plus proche, puis chaque centre (une croix) se place au milieu de ses points. Quand plus rien ne bouge, trois groupes sont apparus sans que personne ne les définisse. Clique sur « Nouveaux points » pour recommencer avec d'autres données. </p>",
    "composants": [
      "KMoyennes"
    ]
  },
  {
    "id": "ia-recompenses",
    "module": "ia",
    "cle": "recompenses",
    "ancre": "recompenses",
    "numero": 3,
    "titre": "Apprendre par essais et erreurs",
    "consigne": "<p> Clique sur « 1 partie » quelques fois, puis sur « 20 parties ». Lis la ligne de score : au début, la souris erre, se perd ou tombe dans le piège. Regarde les flèches dans les cases : elles montrent ce que la souris ferait à chaque endroit. Au fil des parties, elles finissent par dessiner un chemin vers le fromage, que personne ne lui a montré. </p>",
    "composants": [
      "Renforcement"
    ]
  },
  {
    "id": "ia-carte",
    "module": "ia",
    "cle": "carte",
    "ancre": "carte",
    "numero": 4,
    "titre": "La carte des IA",
    "consigne": "<p> Clique sur un but (une ligne) pour voir les mécanismes qu'il utilise, ou sur un mécanisme (une colonne) pour voir à quels buts il sert. Lis la phrase sous le tableau. Remarque qu'un même but s'atteint de plusieurs façons, et qu'un même mécanisme sert à des buts très différents. </p>",
    "composants": [
      "CarteIA"
    ]
  },
  {
    "id": "ia-saisons",
    "module": "ia",
    "cle": "saisons",
    "ancre": "saisons",
    "numero": 5,
    "titre": "Des printemps et des hivers",
    "consigne": "<p> Utilise les boutons « Printemps » et « Hivers » pour filtrer la frise, puis « Tout » pour tout revoir. Remarque que les hivers arrivent après des périodes de grandes promesses, et que les progrès reprennent ensuite. </p>",
    "composants": [
      "Saisons"
    ]
  },
  {
    "id": "libre-libertes",
    "module": "libre",
    "cle": "libertes",
    "ancre": "libertes",
    "numero": 1,
    "titre": "Quatre libertés, deux mouvements",
    "consigne": "<p> Clique sur chaque situation et regarde les quatre libertés, numérotées de 0 à 3. Remarque qu'une appli gratuite peut n'en donner aucune, qu'un code visible n'est pas forcément libre, et qu'un logiciel vendu peut l'être. Il suffit d'une liberté manquante pour que le verdict tombe. </p>",
    "composants": [
      "Libertes"
    ]
  },
  {
    "id": "libre-licences",
    "module": "libre",
    "cle": "licences",
    "ancre": "licences",
    "numero": 2,
    "titre": "Les licences : ce que tu as le droit de faire",
    "consigne": "<p> Choisis une licence, puis réponds aux cinq questions avant de lire la correction. Commence par MIT, puis passe à la GPL : regarde ce qui change pour « fermer » une version modifiée. Compare enfin la GPL et l'AGPL sur la dernière question, et essaie « Aucune licence ». </p>",
    "composants": [
      "Licences"
    ]
  },
  {
    "id": "libre-fragile",
    "module": "libre",
    "cle": "fragile",
    "ancre": "fragile",
    "numero": 4,
    "titre": "Qui paie ? La brique qui tient tout",
    "consigne": "<p> Avance avec « Suivant → » dans l'histoire de xz, puis recommence avec celle de left-pad. Regarde la petite brique jaune, tout en bas : remarque combien de couches reposent sur elle, et ce qui leur arrive quand elle est piégée ou retirée. </p>",
    "composants": [
      "Pile"
    ]
  },
  {
    "id": "linux-racine",
    "module": "linux",
    "cle": "racine",
    "ancre": "racine",
    "numero": 0,
    "titre": "Tout part de la racine",
    "consigne": "<p> Clique sur les dossiers de l'arbre pour les déplier, ou sur « Tout déplier ». À droite, lis le rôle du dossier choisi et la commande pour y aller. Remarque que tout, même une clé USB ou un disque, finit rangé quelque part sous la même racine <code>/</code>, et que chaque grosse branche a son métier. </p>",
    "composants": [
      "Arborescence"
    ]
  },
  {
    "id": "linux-chemins",
    "module": "linux",
    "cle": "chemins",
    "ancre": "chemins",
    "numero": 1,
    "titre": "Se déplacer : chemins absolus et relatifs",
    "consigne": "<p> Clique sur les commandes proposées sous le terminal, dans l'ordre (<code>pwd</code>, <code>cd cours</code>, <code>cd ..</code>…), ou tape les tiennes. Regarde l'invite changer : elle dit toujours où tu es. Lis l'explication sous le terminal pour savoir si le chemin était absolu ou relatif. Essaie <code>cd ../bob</code> : le chemin est juste, mais le dossier est fermé aux autres comptes. </p>",
    "composants": [
      "Terminal"
    ]
  },
  {
    "id": "linux-comptes",
    "module": "linux",
    "cle": "comptes",
    "ancre": "comptes",
    "numero": 2,
    "titre": "Comptes et groupes",
    "consigne": "<p> Choisis une ligne de <code>/etc/passwd</code>, puis un de ses champs, et lis ce qu'il signifie. Compare un compte de personne et un compte de programme. Remarque que le champ du mot de passe ne contient plus de mot de passe : ils sont rangés ailleurs, dans <code>/etc/shadow</code>. </p>",
    "composants": [
      "Passwd"
    ]
  },
  {
    "id": "linux-droits",
    "module": "linux",
    "cle": "droits",
    "ancre": "droits",
    "numero": 3,
    "titre": "Les droits et leurs écritures",
    "consigne": "<p> Coche ou décoche les cases de la grille (lire, écrire, exécuter, pour le propriétaire, le groupe et les autres). Regarde les mêmes droits se réécrire d'un coup en <code>ls -l</code>, en octal, en binaire et en chmod symbolique. Essaie aussi de taper une commande <code>chmod</code>, comme <code>g+w</code> ou <code>640</code>, ou clique sur un des droits courants. Ce sont plusieurs langues pour dire exactement la même chose. </p>",
    "composants": [
      "Droits"
    ]
  },
  {
    "id": "linux-qui-peut",
    "module": "linux",
    "cle": "qui-peut",
    "ancre": "qui-peut",
    "numero": 4,
    "titre": "Qui peut faire quoi ?",
    "consigne": "<p> Choisis un compte, une opération et un fichier. Lis le verdict et la liste des raisons : le noyau cherche d'abord si tu es le propriétaire, puis si tu es dans le groupe, sinon il prend les droits des autres. Remarque qu'il s'arrête à la première catégorie qui correspond, sans cumuler. Essaie aussi avec root. </p>",
    "composants": [
      "QuiPeut"
    ]
  },
  {
    "id": "linux-root-sudo",
    "module": "linux",
    "cle": "root-sudo",
    "ancre": "root-sudo",
    "numero": 5,
    "titre": "root et sudo : administrer sans tout risquer",
    "consigne": "<p> Clique sur « Suivant » pour avancer dans la scène. Regarde l'identité au-dessus du terminal : elle dit sous quel compte tourne la commande. Remarque que sudo demande le mot de passe d'alice, pas celui de root, qu'il note tout dans un journal, et qu'il refuse bob, qui n'est pas dans le groupe sudo. </p>",
    "composants": [
      "Sudo"
    ]
  },
  {
    "id": "linux-ssh",
    "module": "linux",
    "cle": "ssh",
    "ancre": "ssh",
    "numero": 6,
    "titre": "Se connecter à distance : SSH",
    "consigne": "<p> Clique sur « Suivant » pour suivre une connexion SSH, de la création des clés à la session. Regarde quels fichiers s'allument sur le portable et sur le serveur, et l'état de la connexion entre les deux. Remarque que la clé privée ne quitte jamais le portable, et qu'à la fin, ssh refuse de continuer quand la clé du serveur a changé. </p>",
    "composants": [
      "Ssh"
    ]
  },
  {
    "id": "linux-rebonds",
    "module": "linux",
    "cle": "rebonds",
    "ancre": "rebonds",
    "numero": 7,
    "titre": "Rebondir de machine en machine",
    "consigne": "<p> Choisis « À la main », puis clique sur « Suivant » pour suivre les étapes. Recommence avec « Avec ssh -J ». À chaque étape, compare les deux lignes du bas : « Ce que voit le bastion » et « Où est la clé privée ». Avec <code>ssh -J</code>, le bastion ne fait que relayer une connexion chiffrée, et la clé reste sur le portable. </p>",
    "composants": [
      "Rebonds"
    ]
  },
  {
    "id": "machine-pense-eliza",
    "module": "machine-pense",
    "cle": "eliza",
    "ancre": "eliza",
    "numero": 1,
    "titre": "L’illusion d’ELIZA",
    "consigne": "<p> Écris une phrase et clique sur « Envoyer », plusieurs fois. Lis les réponses : on a l'impression d'être écouté·e. Coche ensuite « Montrer la règle utilisée pour chaque réponse » : sous chaque réponse apparaît la règle qui l'a fabriquée. Remarque qu'il ne fait que repérer un mot-clé, retourner ta phrase ou relancer avec une phrase passe-partout. </p>",
    "composants": [
      "Eliza"
    ]
  },
  {
    "id": "machine-pense-chambre",
    "module": "machine-pense",
    "cle": "chambre",
    "ancre": "chambre",
    "numero": 2,
    "titre": "La chambre chinoise",
    "consigne": "<p> Regarde les symboles qui arrivent sous la porte, puis clique sur la règle du livre dont la question a exactement la même forme. Recommence avec les questions suivantes. Tu réussis sans connaître le chinois. Coche ensuite « Voir ce que tout cela veut dire » : tu découvres le sens des échanges, que la personne dans la chambre ne voit jamais. </p>",
    "composants": [
      "Chambre"
    ]
  },
  {
    "id": "machine-pense-perroquets",
    "module": "machine-pense",
    "cle": "perroquets",
    "ancre": "perroquets",
    "numero": 3,
    "titre": "Des perroquets ?",
    "consigne": "<p> Lis la phrase affichée, puis clique sur « Lue dans le corpus » ou « Fabriquée par le modèle ». Le score s'affiche après chaque réponse. Remarque qu'il est souvent impossible de faire la différence : une phrase courte et banale peut avoir été écrite par une personne ou assemblée par un modèle qui ne sait que quels mots se suivent. </p>",
    "composants": [
      "Perroquet"
    ]
  },
  {
    "id": "materialite-cables",
    "module": "materialite",
    "cle": "cables",
    "ancre": "cables",
    "numero": 0,
    "titre": "Où passe ton message ?",
    "consigne": "<p> Clique sur « Suivant » pour suivre ton message, étape par étape, de Paris à Lagos en passant par Marseille. À chaque lieu, lis ce qui se passe. Remarque que le message ne passe pas par l'espace : il voyage dans des fibres optiques, sous les routes puis au fond de la mer, et qu'un câble coupé peut mettre des semaines à être réparé. </p>",
    "composants": [
      "Trajet"
    ]
  },
  {
    "id": "materialite-centres",
    "module": "materialite",
    "cle": "centres",
    "ancre": "centres",
    "numero": 1,
    "titre": "L'usine à calcul",
    "consigne": "<p> Choisis l'échelle : « le monde » ou « la France ». Compare la longueur des barres d'une année à l'autre et lis la note à côté de chaque valeur : estimation pour une année passée, ou scénario pour l'avenir. Remarque que la consommation des centres de données grimpe vite, et que les projections dépendent beaucoup des hypothèses. </p>",
    "composants": [
      "Electricite"
    ]
  },
  {
    "id": "materialite-telephone",
    "module": "materialite",
    "cle": "telephone",
    "ancre": "telephone",
    "numero": 2,
    "titre": "Ce que pèse un téléphone avant d'être allumé",
    "consigne": "<p> Clique sur les pièces du téléphone, une par une. À droite, lis la matière dont elles sont faites et d'où elle vient. Remarque qu'avant même d'être allumé, ton téléphone a déjà demandé des mines, des usines et des transports un peu partout dans le monde. </p>",
    "composants": [
      "Telephone"
    ]
  },
  {
    "id": "materialite-combien",
    "module": "materialite",
    "cle": "combien",
    "ancre": "combien",
    "numero": 3,
    "titre": "Une requête, combien ?",
    "consigne": "<p> Choisis une action dans la liste « Action » (une recherche, une question à un assistant, une vidéo…). Compare les estimations : la barre donne l'énergie par action, sur une échelle où chaque tiers de la largeur vaut dix fois plus. Lis sous chaque chiffre l'année, qui publie et le périmètre. C'est là que se cache l'explication des écarts. </p>",
    "composants": [
      "Estimations"
    ]
  },
  {
    "id": "materialite-apres",
    "module": "materialite",
    "cle": "apres",
    "ancre": "apres",
    "numero": 4,
    "titre": "Et après ?",
    "consigne": "<p> Regarde d'abord la bande des déchets électroniques du monde : une petite partie seulement est recyclée de façon documentée. Bouge ensuite le curseur « Je garde mon téléphone » et lis la ligne en dessous : plus tu gardes ton téléphone longtemps, plus l'empreinte de sa fabrication par année d'usage baisse. </p>",
    "composants": [
      "Dechets"
    ]
  },
  {
    "id": "objectifs-mal-poses-trombones",
    "module": "objectifs-mal-poses",
    "cle": "trombones",
    "ancre": "trombones",
    "numero": 1,
    "titre": "Le maximiseur de trombones",
    "consigne": "<p> Clique sur « Lancer l'agent » sans aucun garde-fou, et regarde le petit monde se transformer en trombones. Puis essaie les garde-fous : coche « Interdire de toucher aux maisons », bouge le curseur de pénalité ou celui de l'objectif borné, et relance. Lis à chaque fois ce qu'il reste du monde. Remarque qu'aucun garde-fou ne marche tout seul : il faut savoir à l'avance ce qui compte et comment le régler. </p>",
    "composants": [
      "Trombones"
    ]
  },
  {
    "id": "objectifs-mal-poses-mesure",
    "module": "objectifs-mal-poses",
    "cle": "mesure",
    "ancre": "mesure",
    "numero": 2,
    "titre": "Quand la mesure devient un objectif",
    "consigne": "<p> Pousse le curseur « Pression sur l'indicateur ». Dans le nuage de points, chaque point est une personne : sa qualité réelle à l'horizontale, son indicateur à la verticale. Lis les deux chiffres sous le graphique. Sans pression, l'indicateur suit bien la qualité ; avec beaucoup de pression, l'indicateur se décolle de la qualité, et les personnes en couleur, les mieux notées, ne sont plus vraiment les meilleures. </p>",
    "composants": [
      "Goodhart"
    ]
  },
  {
    "id": "objectifs-mal-poses-bateau",
    "module": "objectifs-mal-poses",
    "cle": "bateau",
    "ancre": "bateau",
    "numero": 3,
    "titre": "Des IA qui trichent ?",
    "consigne": "<p> Choisis ce qui rapporte des points au bateau, puis clique sur « Entraîner puis regarder ». Lis le trajet appris et le nombre de points. Récompensé pour chaque cible, le bateau fait des allers-retours entre les cibles sans jamais finir la course. Recommence avec « Seulement franchir l'arrivée » : il va droit au but. Seule la récompense a changé. </p>",
    "composants": [
      "Bateau"
    ]
  },
  {
    "id": "ondes-onde",
    "module": "ondes",
    "cle": "onde",
    "ancre": "onde",
    "numero": 0,
    "titre": "Une onde, c'est quoi ?",
    "consigne": "<p> Choisis un service radio. Compte combien d'ondes tiennent dans la règle de 30 cm : plus la fréquence monte, plus elles sont serrées. Lis ensuite la perte à 100 m dans la légende : elle grandit avec la fréquence. </p>",
    "composants": [
      "Onde"
    ]
  },
  {
    "id": "ondes-modulation",
    "module": "ondes",
    "cle": "modulation",
    "ancre": "modulation",
    "numero": 1,
    "titre": "Mettre des bits sur une onde",
    "consigne": "<p> Envoie des symboles un par un avec « Envoyer le symbole suivant ». Chaque point reçu (rond plein) devrait tomber sur un carré de la grille ; le bruit le décale. Passe de 4 à 64 points, puis monte le bruit : regarde quand les croix, les symboles mal décodés, apparaissent. </p>",
    "composants": [
      "Constellation"
    ]
  },
  {
    "id": "ondes-canaux",
    "module": "ondes",
    "cle": "canaux",
    "ancre": "canaux",
    "numero": 2,
    "titre": "Partager l'air : bandes et canaux",
    "consigne": "<p> Fais glisser les deux curseurs pour placer ton réseau et celui du voisin. Essaie le même canal, puis deux canaux voisins (1 et 3), puis 1 et 6. Lis la légende : le pire cas n'est pas celui que l'on croit. </p>",
    "composants": [
      "Canaux"
    ]
  },
  {
    "id": "ondes-ecouter",
    "module": "ondes",
    "cle": "ecouter",
    "ancre": "ecouter",
    "numero": 3,
    "titre": "Écouter avant de parler",
    "consigne": "<p> Avance tour par tour. Chaque appareil a un compteur : quand le canal est libre, tous décomptent, et le premier à zéro parle. Repère les collisions (deux appareils à zéro en même temps) et la fenêtre qui double. Va jusqu'au bilan, puis compare 2, 4 et 8 appareils. </p>",
    "composants": [
      "Csma"
    ]
  },
  {
    "id": "ondes-cellules",
    "module": "ondes",
    "cle": "cellules",
    "ancre": "cellules",
    "numero": 4,
    "titre": "Le réseau mobile : cellules et antennes",
    "consigne": "<p> Avance de 500 m en 500 m. Compare les trois barres : le niveau de l'antenne qui s'éloigne baisse, celui de la suivante monte. Repère le moment où le téléphone change d'antenne : ce n'est pas exactement à mi-chemin. </p>",
    "composants": [
      "Cellules"
    ]
  },
  {
    "id": "ordinateur-binaire",
    "module": "ordinateur",
    "cle": "binaire",
    "ancre": "binaire",
    "numero": 0,
    "titre": "Tout est nombre",
    "consigne": "<p> Clique sur les 8 bits pour les allumer ou les éteindre. Regarde le nombre en décimal, la somme des poids allumés, et le même octet lu comme un caractère et comme un gris. Puis tape un mot dans la case du bas : chaque caractère devient un ou plusieurs octets. Remarque que les lettres accentuées en prennent plusieurs. </p>",
    "composants": [
      "Octet"
    ]
  },
  {
    "id": "ordinateur-transistor",
    "module": "ordinateur",
    "cle": "transistor",
    "ancre": "transistor",
    "numero": 1,
    "titre": "Le transistor, un interrupteur sans doigt",
    "consigne": "<p> Clique sur « Mettre une tension sur la grille », puis coupe-la. Regarde le schéma : avec une tension, le courant passe entre la source et le drain ; sans, il ne passe pas. C'est un 1 ou un 0. Descends ensuite à « Combien de transistors dans une puce ? » : les barres suivent une échelle logarithmique, sinon celle du 4004 serait invisible. </p>",
    "composants": [
      "Transistor"
    ]
  },
  {
    "id": "ordinateur-portes",
    "module": "ordinateur",
    "cle": "portes",
    "ancre": "portes",
    "numero": 2,
    "titre": "Les portes logiques",
    "consigne": "<p> Choisis une porte (ET, OU, NON…), puis clique sur les interrupteurs A et B. Regarde si la lampe s'allume, et suis la ligne correspondante dans la table de vérité. Ouvre enfin le défi : à partir d'une table de vérité, retrouve la porte qui la donne. </p>",
    "composants": [
      "PortesLogiques"
    ]
  },
  {
    "id": "ordinateur-calcul",
    "module": "ordinateur",
    "cle": "calcul",
    "ancre": "calcul",
    "numero": 3,
    "titre": "Calculer : l'additionneur",
    "consigne": "<p> Clique sur « 2 + 3 », puis sur « Calculer colonne par colonne » plusieurs fois. Lis la phrase sous le tableau : à chaque colonne, on additionne deux bits et la retenue, on écrit un chiffre et on retient peut-être 1, comme à l'école. Essaie ensuite « 15 + 1 » : sur 4 bits, le résultat ne tient plus. </p>",
    "composants": [
      "Additionneur"
    ]
  },
  {
    "id": "ordinateur-memoire",
    "module": "ordinateur",
    "cle": "memoire",
    "ancre": "memoire",
    "numero": 4,
    "titre": "Se souvenir : la mémoire",
    "consigne": "<p> En haut, clique sur « Mettre (S) » puis sur « Effacer (R) », et regarde la sortie Q. Remarque qu'après l'impulsion, Q garde sa valeur : le verrou se souvient. En bas, choisis une adresse et une valeur, clique sur « Écrire », puis sur « Lire ». Une seule case change : celle de l'adresse choisie. </p>",
    "composants": [
      "Memoire"
    ]
  },
  {
    "id": "ordinateur-horloge",
    "module": "ordinateur",
    "cle": "horloge",
    "ancre": "horloge",
    "numero": 5,
    "titre": "L'horloge",
    "consigne": "<p> Clique sur « Démarrer » et laisse compter quelques tics, à un rythme humain. Lis la phrase sous le compteur : elle compare ton rythme à celui d'un processeur, qui fait des milliards de tics par seconde. À chaque tic, tous les circuits avancent d'un pas en même temps. </p>",
    "composants": [
      "Horloge"
    ]
  },
  {
    "id": "ordinateur-processeur",
    "module": "ordinateur",
    "cle": "processeur",
    "ancre": "processeur",
    "numero": 6,
    "titre": "Le processeur : chercher, décoder, exécuter",
    "consigne": "<p> Garde le programme « 2 + 3 » et clique sur « Phase suivante » : regarde le processeur passer par « Chercher », « Décoder » et « Exécuter », et les registres changer. Suis le compteur de programme, qui pointe vers la prochaine case à lire. Dans la mémoire, la dernière colonne montre que la même case peut être lue comme une instruction ou comme un nombre. </p>",
    "composants": [
      "MiniProcesseur"
    ]
  },
  {
    "id": "ordinateur-langages",
    "module": "ordinateur",
    "cle": "langages",
    "ancre": "langages",
    "numero": 7,
    "titre": "Du langage humain aux instructions",
    "consigne": "<p> Clique sur « Suivant » pour descendre les étages : la ligne Python <code>total = 2 + 3</code>, puis le langage d'assemblage, puis le code machine. Recommence en choisissant « Un vrai processeur RISC-V » : les instructions changent, et chacune prend 32 bits au lieu de 8. La même idée doit être traduite différemment pour chaque processeur. </p>",
    "composants": [
      "Traduction"
    ]
  },
  {
    "id": "pagerank-voix",
    "module": "pagerank",
    "cle": "voix",
    "ancre": "voix",
    "numero": 0,
    "titre": "Un lien, une voix ?",
    "consigne": "<p> Sept pages inventées se citent entre elles. Avec les boutons radio « le nombre de liens reçus » et « PageRank », compare la taille des pages selon les deux façons de compter. Dans le tableau, la mairie et le blog reçoivent autant de liens, mais la mairie a un PageRank bien plus fort : ses liens viennent du wiki et du journal, très cités. Choisis une page de départ et une d'arrivée, clique sur « Ajouter ce lien » et regarde quels liens font vraiment bouger le classement. </p>",
    "composants": [
      "Reseau"
    ]
  },
  {
    "id": "pagerank-surfeur",
    "module": "pagerank",
    "cle": "surfeur",
    "ancre": "surfeur",
    "numero": 1,
    "titre": "Le surfeur aléatoire",
    "consigne": "<p> Le surfeur part du wiki, en couleur. Clique sur « 1 clic » pour le voir passer d'une page à l'autre, puis sur « 100 clics » et « 2 000 clics ». Dans le tableau, compare la colonne « Temps passé » à la colonne « PageRank » : l'écart affiché sous le tableau diminue à mesure qu'il clique. Change ensuite le curseur d : avec un d faible, il saute tout le temps au hasard et toutes les pages se valent. </p>",
    "composants": [
      "Surfeur"
    ]
  },
  {
    "id": "pagerank-ferme",
    "module": "pagerank",
    "cle": "ferme",
    "ancre": "ferme",
    "numero": 2,
    "titre": "Les fermes de liens",
    "consigne": "<p> Pousse le curseur « Pages de la ferme » : des pages vides qui ne servent qu'à pointer vers la boutique apparaissent. Lis la ligne sous la case : la part de la boutique et sa place dans le classement montent. Coche ensuite « Ne repartir que depuis des sites de confiance » : personne de fiable ne cite la ferme, et la boutique retombe. C'est l'idée de TrustRank. </p>",
    "composants": [
      "Ferme"
    ]
  },
  {
    "id": "regards-ailleurs-donnees",
    "module": "regards-ailleurs",
    "cle": "donnees",
    "ancre": "donnees",
    "numero": 2,
    "titre": "À qui sont les données ?",
    "consigne": "<p> Une communauté a enregistré des centaines d'heures de sa langue. Change les réglages : la case « Publier en ligne la description », l'accès, la licence, qui décide des usages, et la case sur ce qui profite à la communauté. Regarde les deux jauges, FAIR (les données) et CARE (les personnes), et la phrase en dessous. Tout ouvrir fait monter FAIR et chuter CARE ; tout fermer fait l'inverse. Cherche les choix qui font monter les deux à la fois. </p>",
    "composants": [
      "Langue"
    ]
  },
  {
    "id": "sagesse-des-foules-boeuf",
    "module": "sagesse-des-foules",
    "cle": "boeuf",
    "ancre": "boeuf",
    "numero": 0,
    "titre": "Le bœuf de Galton",
    "consigne": "<p> Pousse le curseur « Nombre d'estimations » de 1 vers 800. Sur le graphique, compare le trait de la moyenne à celui du vrai poids, et lis la ligne en dessous : l'écart de la moyenne devient bien plus petit que l'erreur d'une personne prise seule. Clique sur « Une autre foire » : les estimations changent, mais avec beaucoup de monde la moyenne reste proche du vrai poids. </p>",
    "composants": [
      "Foire"
    ]
  },
  {
    "id": "sagesse-des-foules-erreur-commune",
    "module": "sagesse-des-foules",
    "cle": "erreur-commune",
    "ancre": "erreur-commune",
    "numero": 1,
    "titre": "Une erreur partagée",
    "consigne": "<p> Cette fois, un second curseur ajoute une « Erreur commune » : tout le monde surestime du même nombre de livres. Avec beaucoup d'estimations, regarde le trait de la moyenne : il reste décalé du vrai poids, et augmenter le nombre de personnes n'y change rien. Remets l'erreur commune à 0 : la moyenne retombe sur le vrai poids. </p>",
    "composants": [
      "Foire"
    ]
  },
  {
    "id": "sagesse-des-foules-jury",
    "module": "sagesse-des-foules",
    "cle": "jury",
    "ancre": "jury",
    "numero": 2,
    "titre": "Le jury de Condorcet",
    "consigne": "<p> Règle d'abord la « Chance de chacun·e d'avoir raison », puis la « Taille du groupe ». Lis la phrase « La majorité a raison dans … des cas » et suis la courbe. Au-dessus de 50 %, la courbe monte quand le groupe grandit ; en dessous de 50 %, elle descend. À 50 % pile, le groupe ne fait pas mieux qu'une pièce jetée en l'air. </p>",
    "composants": [
      "Jury"
    ]
  },
  {
    "id": "sagesse-des-foules-cascade",
    "module": "sagesse-des-foules",
    "cle": "cascade",
    "ancre": "cascade",
    "numero": 3,
    "titre": "Quand on se copie",
    "consigne": "<p> Chaque case de la file est une réponse : A est la bonne, B la mauvaise. Avec la case « Chacun·e voit les réponses des personnes précédentes » cochée, clique plusieurs fois sur « Une nouvelle file » : parfois, après deux ou trois premières réponses fausses, tout le monde suit. Clique ensuite sur « 1 000 files », puis décoche la case et recommence : compare la part des files où la majorité se trompe. </p>",
    "composants": [
      "Cascade"
    ]
  },
  {
    "id": "savoirs-voyage",
    "module": "savoirs",
    "cle": "voyage",
    "ancre": "voyage",
    "numero": 0,
    "titre": "Le voyage d'un article",
    "consigne": "<p> Avance avec « Suivant → » : l'article passe de main en main, de la chercheuse jusqu'à la personne qui veut le lire. Lis pour chaque étape qui travaille et qui paie. Surveille le compteur « Étapes payées avec de l'argent public » : il monte plusieurs fois au cours du voyage. À la dernière étape, regarde ce qui reste à quelqu'un qui n'est pas à l'université. </p>",
    "composants": [
      "Circuit"
    ]
  },
  {
    "id": "savoirs-qui-paie",
    "module": "savoirs",
    "cle": "qui-paie",
    "ancre": "qui-paie",
    "numero": 1,
    "titre": "Payer pour lire, payer pour publier",
    "consigne": "<p> Clique sur chaque modèle : « Abonnement », « Voie verte », « Voie dorée », « Diamant ». Regarde sur le schéma qui est marqué « payant » : l'autrice, le lecteur ou la lectrice. Compare surtout la voie dorée et le diamant : les deux sont gratuits à lire, mais pas forcément à publier. </p>",
    "composants": [
      "Couleurs"
    ]
  },
  {
    "id": "savoirs-deposer",
    "module": "savoirs",
    "cle": "deposer",
    "ancre": "deposer",
    "numero": 2,
    "titre": "Le droit de déposer ses articles",
    "consigne": "<p> Change la date de publication, le domaine et les deux cases (publié dans une revue, financé au moins pour moitié par des fonds publics). Lis la réponse : la date limite à partir de laquelle tu peux déposer, 6 mois après la publication en sciences, techniques et médecine, 12 mois en sciences humaines et sociales. Décoche une case : le droit ne s'applique plus. </p>",
    "composants": [
      "Article30"
    ]
  },
  {
    "id": "savoirs-communs",
    "module": "savoirs",
    "cle": "communs",
    "ancre": "communs",
    "numero": 6,
    "titre": "Les communs de la connaissance",
    "consigne": "<p> Clique sur « Avant (2015-2016) », puis sur « Aujourd'hui (2024-2026) ». Compare la longueur des barres à la marque « parité », pour Wikipédia en anglais et en français. La part des biographies de femmes progresse, mais reste loin de la moitié. </p>",
    "composants": [
      "Biographies"
    ]
  },
  {
    "id": "se-proteger-mot-de-passe",
    "module": "se-proteger",
    "cle": "mot-de-passe",
    "ancre": "mot-de-passe",
    "numero": 0,
    "titre": "Ton mot de passe",
    "consigne": "<p> Pousse le curseur « Nombre de mots » et clique sur « Tirer d'autres mots ». Lis le nombre de bits d'entropie et le temps moyen d'attaque : chaque mot en plus multiplie ce temps, alors que les mots restent simples. Regarde aussi quel seuil recommandé est atteint. Ces temps ne valent que pour des mots vraiment tirés au hasard. </p>",
    "composants": [
      "PhraseDePasse"
    ]
  },
  {
    "id": "se-proteger-comptes",
    "module": "se-proteger",
    "cle": "comptes",
    "ancre": "comptes",
    "numero": 1,
    "titre": "Tes comptes : quand les mots de passe fuient",
    "consigne": "<p> Clique sur un mot d'exemple. Son empreinte est calculée chez toi ; regarde la ligne « Envoyé au service » : seuls les 5 premiers caractères partiraient, le reste est « Gardé chez toi ». On peut ainsi vérifier un mot de passe sans le dévoiler. </p>",
    "composants": [
      "Kanonymat"
    ]
  },
  {
    "id": "se-proteger-double-authentification",
    "module": "se-proteger",
    "cle": "double-authentification",
    "ancre": "double-authentification",
    "numero": 2,
    "titre": "Double authentification et passkeys",
    "consigne": "<p> Avance avec « Suivant ▶ » et compare les deux colonnes face à un faux site. Le mot de passe et le code sont relayés par l'escroc ; la passkey, liée au vrai domaine, ne marche pas sur le faux. </p>",
    "composants": [
      "Passkey"
    ]
  },
  {
    "id": "se-proteger-arnaques",
    "module": "se-proteger",
    "cle": "arnaques",
    "ancre": "arnaques",
    "numero": 3,
    "titre": "Hameçonnage et arnaques",
    "consigne": "<p> Lis chaque message fictif, regarde bien l'expéditeur et le lien, puis réponds « Piège » ou « Pas de piège ». L'explication s'affiche : repère les signes qui reviennent (l'urgence, une petite somme à payer, un domaine qui ressemble au vrai, une demande de code). Ton score apparaît au dernier message. </p>",
    "composants": [
      "Hameconnage"
    ]
  },
  {
    "id": "se-proteger-chiffrer",
    "module": "se-proteger",
    "cle": "chiffrer",
    "ancre": "chiffrer",
    "numero": 4,
    "titre": "Chiffrer : plus de deux mille ans d'histoire",
    "consigne": "<p> Le message en haut est chiffré par décalage. Fais glisser le curseur « Décalage essayé » et compare les deux histogrammes : en haut, les lettres du message déchiffré avec ce décalage ; en bas, celles du français. Quand les pics coïncident, le message devient lisible : c'est la méthode d'al-Kindi, comparer les fréquences. </p>",
    "composants": [
      "AlKindi"
    ]
  },
  {
    "id": "se-proteger-cle-publique",
    "module": "se-proteger",
    "cle": "cle-publique",
    "ancre": "cle-publique",
    "numero": 5,
    "titre": "La clé publique : un secret partagé en public",
    "consigne": "<p> Avance avec « Suivant ▶ ». Suis les trois colonnes, Alice, Ève qui écoute, et Bob, et les pots de couleur. Chacun garde une couleur secrète, et n'envoie qu'un mélange. À la fin, Alice et Bob ont la même couleur finale et le même nombre, alors qu'Ève a tout vu passer. Sous les couleurs, les vrais calculs avec de petits nombres. </p>",
    "composants": [
      "DiffieHellman"
    ]
  },
  {
    "id": "se-proteger-qui-voit",
    "module": "se-proteger",
    "cle": "qui-voit",
    "ancre": "qui-voit",
    "numero": 6,
    "titre": "Qui voit quoi ?",
    "consigne": "<p> Clique sur chaque situation : « Site en HTTP », « Site en HTTPS », « Messagerie chiffrée de bout en bout ». Pour les quatre observateurs (le Wi-Fi du café, ton fournisseur d'accès, le site ou la messagerie, un État), lis s'il « voit le contenu » ou non. Remarque qu'en HTTPS, le site voit toujours tout, et qu'avec le chiffrement de bout en bout, les métadonnées restent visibles. </p>",
    "composants": [
      "CeQueVoit"
    ]
  },
  {
    "id": "se-proteger-mises-a-jour",
    "module": "se-proteger",
    "cle": "mises-a-jour",
    "ancre": "mises-a-jour",
    "numero": 7,
    "titre": "Mettre à jour et sauvegarder",
    "consigne": "<p> Première animation : avance dans la frise de 2017 avec « Suivant ▶ », puis décoche « Mon ordinateur a installé le correctif en mars » et recommence. Le correctif existait deux mois avant WannaCry : seul l'ordinateur pas mis à jour est touché. Seconde animation : coche les endroits où tu ranges tes photos, puis clique sur « Lancer le rançongiciel simulé ». Tout ce qui est branché est chiffré ; seules les copies débranchées ou en ligne avec historique restent intactes. </p>",
    "composants": [
      "VieFaille",
      "Sauvegarde"
    ]
  },
  {
    "id": "sous-reseaux-parts-egales",
    "module": "sous-reseaux",
    "cle": "parts-egales",
    "ancre": "parts-egales",
    "numero": 0,
    "titre": "Couper en parts égales",
    "consigne": "<p> Pousse le curseur « Nouveau préfixe » de /24 vers /30. Regarde les bits : les bits violets (lettre n), empruntés à la partie machine, numérotent les sous-réseaux ; les jaunes (lettre m) restent aux machines. Chaque bit de plus double le nombre de sous-réseaux et divise par deux leur taille. Dans la liste, vérifie que chaque sous-réseau commence à un multiple de sa taille. </p>",
    "composants": [
      "Decoupe"
    ]
  },
  {
    "id": "sous-reseaux-vlsm",
    "module": "sous-reseaux",
    "cle": "vlsm",
    "ancre": "vlsm",
    "numero": 1,
    "titre": "Des parts à la bonne taille",
    "consigne": "<p> Le tableau liste les besoins : nombre de machines, et une case « Liaison » pour relier deux routeurs. Avance avec « Suivant ▶ » : les besoins sont triés du plus grand au plus petit, puis chacun reçoit le plus petit bloc qui lui suffit. Regarde sur la barre ce qui reste libre à la fin. Change un nombre de machines, ou décoche « Liaison », et compare. </p>",
    "composants": [
      "PlanVLSM"
    ]
  },
  {
    "id": "sous-reseaux-exercices",
    "module": "sous-reseaux",
    "cle": "exercices",
    "ancre": "exercices",
    "numero": 2,
    "titre": "Exercices corrigés",
    "consigne": "<p> Choisis un type d'exercice ou laisse « tous les types », lis l'énoncé, écris ta réponse et clique sur « Vérifier ». Ouvre « Voir la correction » pour suivre le calcul pas à pas. Le numéro d'exercice permet de retrouver exactement le même énoncé, par exemple en classe. </p>",
    "composants": [
      "Exercices"
    ]
  },
  {
    "id": "sous-reseaux-ipv6",
    "module": "sous-reseaux",
    "cle": "ipv6",
    "ancre": "ipv6",
    "numero": 3,
    "titre": "Et en IPv6 ?",
    "consigne": "<p> Choisis ce que le fournisseur d'accès attribue : un /48, un /56 ou un /60. Pousse le curseur « Numéro du réseau local » et regarde l'adresse : seule la partie violette, dans le 4ᵉ groupe, change. Le préfixe du site (vert) et l'identifiant d'interface (jaune) ne bougent pas. Plus le préfixe du site est court, plus il y a de réseaux locaux possibles. </p>",
    "composants": [
      "Ipv6Sites"
    ]
  },
  {
    "id": "surveillance-vie-privee-panoptique",
    "module": "surveillance-vie-privee",
    "cle": "panoptique",
    "ancre": "panoptique",
    "numero": 0,
    "titre": "Le panoptique",
    "consigne": "<p> Règle le curseur « Part des cellules réellement regardées » et lis combien de personnes sur 100 respectent la règle : tant qu'on voit où regarde le gardien, seules les personnes surveillées obéissent. Coche ensuite « La tour est opaque », puis remets le curseur à 0 : presque tout le monde obéit, alors que personne ne regarde. Le modèle est inventé, mais il montre l'idée du panoptique. </p>",
    "composants": [
      "Panoptique"
    ]
  },
  {
    "id": "surveillance-vie-privee-unique",
    "module": "surveillance-vie-privee",
    "cle": "unique",
    "ancre": "unique",
    "numero": 2,
    "titre": "Unique dans la foule",
    "consigne": "<p> Coche, une par une, ce que quelqu'un sait de toi : ton quartier, ton sexe, ton année, puis ton jour et ton mois de naissance. Lis combien de personnes correspondent encore : le groupe fond très vite, jusqu'à ce que tu sois la seule. Aucune de ces informations n'est secrète ; c'est leur combinaison qui te désigne. </p>",
    "composants": [
      "Unique"
    ]
  },
  {
    "id": "surveillance-vie-privee-metadonnees",
    "module": "surveillance-vie-privee",
    "cle": "metadonnees",
    "ancre": "metadonnees",
    "numero": 3,
    "titre": "Rien que des métadonnées",
    "consigne": "<p> Le tableau ne contient que des jours, des heures, des numéros et des durées. Demande-toi d'abord ce que tu en déduis. Clique ensuite sur « Chercher à qui sont ces numéros » : sans avoir écouté une seule conversation, on devine un problème de santé. </p>",
    "composants": [
      "Metadonnees"
    ]
  },
  {
    "id": "technique-neutre-artefacts",
    "module": "technique-neutre",
    "cle": "artefacts",
    "ancre": "artefacts",
    "numero": 1,
    "titre": "Les objets font-ils de la politique ?",
    "consigne": "<p> Fais glisser le curseur « Hauteur des ponts » et regarde la liste des véhicules : lesquels passent, lesquels sont bloqués. Lis la part des habitant·es privé·es de plage. À la bonne hauteur, les voitures passent mais pas les bus : celles et ceux qui n'ont que le bus ne vont plus à la plage. Aucune loi ne l'interdit. La ville est inventée. </p>",
    "composants": [
      "Pont"
    ]
  },
  {
    "id": "technique-neutre-code",
    "module": "technique-neutre",
    "cle": "code",
    "ancre": "code",
    "numero": 2,
    "titre": "Le code est la loi",
    "consigne": "<p> Coche les régulateurs un par un : la loi, les normes, le marché, puis le code. Lis combien de personnes sur 1 000 copient encore le fichier. Les trois premiers réduisent la copie sans l'empêcher ; le code la rend impossible pour presque tout le monde, sans juge ni débat. Le modèle est inventé. </p>",
    "composants": [
      "Code"
    ]
  },
  {
    "id": "technique-neutre-jevons",
    "module": "technique-neutre",
    "cle": "jevons",
    "ancre": "jevons",
    "numero": 3,
    "titre": "Plus efficace, plus consommé",
    "consigne": "<p> Augmente le curseur « Efficacité de la technique », puis change la « Réaction de la demande quand le coût baisse ». Compare les deux barres, « Service consommé » et « Énergie consommée ». Avec une réaction forte, l'énergie consommée dépasse celle du départ, alors que la technique est plus efficace ; avec une réaction faible, elle baisse. </p>",
    "composants": [
      "Jevons"
    ]
  },
  {
    "id": "technique-neutre-collingridge",
    "module": "technique-neutre",
    "cle": "collingridge",
    "ancre": "collingridge",
    "numero": 4,
    "titre": "Trop tôt pour savoir, trop tard pour changer",
    "consigne": "<p> Fais glisser le curseur de l'année où l'on décide de changer la technique et suis les trois barres : diffusion, ce qu'on sait de ses effets, coût d'un changement. Sans précaution, le ruban des années reste vide : aucun moment ne permet de savoir assez pour un coût abordable. Coche ensuite les deux précautions : une fenêtre de quelques années s'ouvre. Le modèle est inventé. </p>",
    "composants": [
      "Collingridge"
    ]
  }
];
