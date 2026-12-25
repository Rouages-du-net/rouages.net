// Fiches « pour les profs » : durée, public, points des programmes officiels
// (SNT, NSI, BTS SIO) traités par chaque module, questions pour la classe.
// Dossier de recherche : docs/sources/profs.md. Les intitulés sont recopiés des
// textes officiels ; les durées sont des estimations, pas des mesures en classe.
// Fichier généré une fois puis maintenu à la main.

export const VERIFIE = '2026-12-18';

export interface Programme { id: string; nom: string; texte: string; url: string; date: string }
export interface Correspondance { prog: string; theme: string; intitule: string }
/** Question pour la classe et l'exercice de sortie « Teste-toi » : réponse `r` tirée du module. */
export interface Question { q: string; etape: string; r: string }
export interface FicheProf {
  slug: string;
  titre: string;
  duree: string;
  public: string[];
  programme: Correspondance[];
  questions: Question[];
  /** Étapes à privilégier si le temps manque : ancre → titre. */
  etapes: { ancre: string; titre: string }[];
  /** Titre de chaque étape citée par une question. */
  titresEtapes: Record<string, string>;
}

export const PROGRAMMES: Programme[] = [
  {
    "id": "snt",
    "nom": "SNT (seconde)",
    "texte": "Programme de sciences numériques et technologie de seconde générale et technologique (annexe de l'arrêté du 17 janvier 2019, BO spécial n° 1 du 22 janvier 2019)",
    "url": "https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/08/5/spe641_annexe_1063085.pdf",
    "date": "2019-01-22"
  },
  {
    "id": "nsi1",
    "nom": "NSI (première, spécialité)",
    "texte": "Programme de numérique et sciences informatiques de première générale (annexe de l'arrêté du 17 janvier 2019, BO spécial n° 1 du 22 janvier 2019)",
    "url": "https://eduscol.education.fr/document/30007/download",
    "date": "2019-01-22"
  },
  {
    "id": "nsit",
    "nom": "NSI (terminale, spécialité)",
    "texte": "Programme de numérique et sciences informatiques de terminale générale (annexe de l'arrêté du 19 juillet 2019, BO spécial n° 8 du 25 juillet 2019)",
    "url": "https://eduscol.education.fr/document/30010/download",
    "date": "2019-07-25"
  },
  {
    "id": "bts-sio",
    "nom": "BTS SIO (Services informatiques aux organisations)",
    "texte": "Référentiel du brevet de technicien supérieur « Services informatiques aux organisations », options A « Solutions d'infrastructure, systèmes et réseaux » et B « Solutions logicielles et applications métiers » (arrêté du 29 avril 2019 modifié, première session 2022)",
    "url": "https://certifpro.francecompetences.fr/api/fiches/refActivity/20892/208838",
    "date": "2019-04-29"
  }
];

export const FICHES_PROFS: FicheProf[] = [
  {
    "slug": "adresses-ip",
    "titre": "Adresses IP et masques",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "nsi1",
        "theme": "Représentation des données : types et valeurs de base",
        "intitule": "Passer de la représentation d’une base dans une autre."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n°6 – Mathématiques pour l’informatique",
        "intitule": "Comprendre et résoudre les problèmes mathématiques élémentaires auxquels une personne informaticienne est couramment confrontée (calcul binaire, masque de réseau, opérateurs logiques…)"
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n° 2 – Option « Solutions d’infrastructure, systèmes et réseaux »",
        "intitule": "Concevoir une solution d’infrastructure réseau"
      }
    ],
    "questions": [
      {
        "q": "Combien de bits compte une adresse IPv4, et pourquoi chacun de ses quatre nombres est-il compris entre 0 et 255 ?",
        "etape": "ipv4",
        "r": "32 bits, découpés en quatre octets de 8 bits. Avec 8 bits, on écrit 256 valeurs, de 0 à 255 : chaque nombre est donc un morceau d'un seul grand nombre, coupé en quatre pour être lisible."
      },
      {
        "q": "Comment abrège-t-on 2001:0db8:0000:0000:0000:0000:0000:0001, et quelles sont les deux règles de raccourci ?",
        "etape": "ipv6",
        "r": "On écrit 2001:db8::1. Première règle : on efface les zéros au début de chaque groupe. Seconde règle : on remplace une seule suite de groupes nuls par « :: », jamais deux, sinon on ne saurait plus combien de groupes chacun remplace."
      },
      {
        "q": "Avec un préfixe /n, combien de machines un réseau IPv4 peut-il accueillir, et pourquoi retire-t-on deux adresses ?",
        "etape": "masque",
        "r": "Un réseau /n compte 2 puissance (32 − n) adresses, mais seulement 2 puissance (32 − n), moins 2, machines : la première adresse (bits machine tous à 0) désigne le réseau, la dernière (tous à 1) sert à la diffusion. Exceptions : /31 et /32."
      }
    ],
    "etapes": [
      {
        "ancre": "ipv4",
        "titre": "Une adresse IPv4, quatre octets"
      },
      {
        "ancre": "masque",
        "titre": "Le masque : où s'arrête le réseau"
      }
    ],
    "titresEtapes": {
      "ipv4": "Une adresse IPv4, quatre octets",
      "ipv6": "IPv6 : huit groupes en hexadécimal",
      "masque": "Le masque : où s'arrête le réseau"
    }
  },
  {
    "slug": "apprendre",
    "titre": "Comment apprend une machine",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "nsi1",
        "theme": "Algorithmique",
        "intitule": "Écrire un algorithme qui prédit la classe d’un élément en fonction de la classe majoritaire de ses k plus proches voisins."
      }
    ],
    "questions": [
      {
        "q": "Que fait un neurone artificiel de ses entrées, et que sont ses « poids » ?",
        "etape": "neurone",
        "r": "Il multiplie chaque entrée par un nombre, son « poids », additionne le tout, puis tranche (par exemple : mûr ou pas mûr). Les poids sont les paramètres du modèle : apprendre, c'est trouver de bons poids à partir d'exemples dont on connaît la réponse."
      },
      {
        "q": "Dans la descente de gradient, pourquoi la taille du pas compte-t-elle ?",
        "etape": "erreur",
        "r": "Le pas dit de combien on corrige les poids à chaque tour. Trop petit, l'apprentissage traîne ; trop grand, on saute par-dessus le fond de la vallée et tout s'emballe."
      },
      {
        "q": "Pourquoi garde-t-on des exemples de côté pour faire passer un « examen » au modèle, et qu'est-ce que le sur-apprentissage ?",
        "etape": "examen",
        "r": "Un modèle peut réciter ses exemples sans avoir compris, comme un·e élève. Le sur-apprentissage, c'est un modèle trop complexe qui colle à chaque point, bruit compris, puis se trompe sur les nouveaux cas. Seul un examen sur des exemples jamais vus le révèle."
      }
    ],
    "etapes": [
      {
        "ancre": "erreur",
        "titre": "Apprendre en se trompant"
      },
      {
        "ancre": "examen",
        "titre": "Par cœur ou compris ?"
      },
      {
        "ancre": "donnees",
        "titre": "Les données font le modèle"
      }
    ],
    "titresEtapes": {
      "neurone": "Un neurone artificiel",
      "erreur": "Apprendre en se trompant",
      "examen": "Par cœur ou compris ?"
    }
  },
  {
    "slug": "avant-algorithmes",
    "titre": "Avant les algorithmes",
    "duree": "1 h",
    "public": [
      "collège (cycle 4)",
      "SNT (2de)",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi peut-on dire que la place d'un livre dans une bibliothèque « recommande » ?",
        "etape": "ranger",
        "r": "Parce que la place d'un livre décide qui le trouvera et à côté de quoi : ses voisins sur l'étagère, on les découvre en passant. Et aucune classification n'est neutre : celle de Dewey donnait huit divisions sur neuf au christianisme."
      },
      {
        "q": "Pourquoi un fabricant de pneus offrait-il le Guide Michelin aux automobilistes en 1900 ?",
        "etape": "guides",
        "r": "Pas par pure bonté : plus on roule, plus on use de pneus. Le guide gratuit servait à vendre des pneus. D'où le réflexe à garder : toujours se demander qui paie."
      },
      {
        "q": "Qu'est-ce que la « boucle de popularité » d'un hit-parade, et pourquoi le choix des poids d'un classement est-il une décision éditoriale ?",
        "etape": "palmares",
        "r": "Un classement influence ce qu'il mesure : les radios passent ce qui est en tête, les gens l'achètent, et la chanson monte encore. Le poids donné aux ventes, à la radio ou aux écoutes change la chanson en tête : c'est donc un choix humain, éditorial, pas un simple calcul."
      }
    ],
    "etapes": [
      {
        "ancre": "ranger",
        "titre": "Ranger, c'est recommander"
      },
      {
        "ancre": "palmares",
        "titre": "La recette d'un hit-parade"
      }
    ],
    "titresEtapes": {
      "ranger": "Ranger, c'est recommander",
      "guides": "Guides, critiques et jurys",
      "palmares": "La recette d'un hit-parade"
    }
  },
  {
    "slug": "bases",
    "titre": "Compter en binaire, octal et hexadécimal",
    "duree": "1 h",
    "public": [
      "collège (cycle 4)",
      "SNT (2de)",
      "NSI 1re",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "nsi1",
        "theme": "Représentation des données : types et valeurs de base",
        "intitule": "Passer de la représentation d’une base dans une autre."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n°6 – Mathématiques pour l’informatique",
        "intitule": "Comprendre et résoudre les problèmes mathématiques élémentaires auxquels une personne informaticienne est couramment confrontée (calcul binaire, masque de réseau, opérateurs logiques…)"
      }
    ],
    "questions": [
      {
        "q": "Pourquoi le binaire n'a-t-il besoin que de deux chiffres ?",
        "etape": "paquets",
        "r": "Parce qu'en binaire, on fait des paquets de 2. Une colonne ne contient jamais autant de paquets que la base : dès qu'on en a 2, on les regroupe dans la colonne de gauche. Il ne reste donc que 0 ou 1."
      },
      {
        "q": "Comment écrit-on un nombre décimal dans une autre base, et dans quel ordre lit-on les restes ?",
        "etape": "conversion",
        "r": "On divise le nombre par la base, encore et encore, en gardant les restes. On lit les restes de bas en haut, car le premier reste est le chiffre des unités, le plus à droite : 13 s'écrit 1101 en binaire."
      },
      {
        "q": "Pourquoi un chiffre hexadécimal remplace-t-il exactement 4 bits, et que veut dire chmod 755 ?",
        "etape": "raccourcis",
        "r": "Parce que 16 = 2 × 2 × 2 × 2 : quatre bits donnent exactement 16 valeurs. chmod 755 donne des droits à un fichier Unix, en octal : 7 = rwx pour le propriétaire, 5 = r-x pour le groupe et pour les autres."
      }
    ],
    "etapes": [
      {
        "ancre": "paquets",
        "titre": "Compter par paquets"
      },
      {
        "ancre": "conversion",
        "titre": "Passer d'une base à l'autre"
      },
      {
        "ancre": "raccourcis",
        "titre": "Les raccourcis : hexadécimal et octal"
      }
    ],
    "titresEtapes": {
      "paquets": "Compter par paquets",
      "conversion": "Passer d'une base à l'autre",
      "raccourcis": "Les raccourcis : hexadécimal et octal"
    }
  },
  {
    "slug": "choix-moraux",
    "titre": "Les choix moraux",
    "duree": "1 h",
    "public": [
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Dans les trois versions du dilemme du tramway, le calcul est le même : qu'est-ce qui change pourtant ?",
        "etape": "tramway",
        "r": "C'est toujours une vie contre cinq, mais la part de « oui » baisse : on accepte d'actionner un aiguillage, beaucoup moins de pousser quelqu'un. Ce qui change : être la cause directe, toucher la personne, s'en servir comme moyen pour arrêter le tramway."
      },
      {
        "q": "Pourquoi une préférence majoritaire, comme celles recueillies par Moral Machine, n'est-elle pas forcément juste ?",
        "etape": "moral-machine",
        "r": "Ce que préfère la majorité n'est pas forcément juste. La foule de Moral Machine préfère épargner un enfant plutôt qu'une personne âgée, mais une commission d'éthique allemande interdit à une voiture de trier les vies selon l'âge. Programmer cette préférence, c'est décider à l'avance qui vaut plus que qui."
      },
      {
        "q": "Quelle différence entre la règle « le plus au total » et le critère du « maximin » défendu par Rawls ?",
        "etape": "voile",
        "r": "« Le plus au total » cherche la plus grande moyenne, même si certaines places sont très mal loties. Le maximin choisit la règle dont la pire place est la meilleure possible : c'est ce qu'on choisit si l'on ignore quelle place sera la sienne."
      }
    ],
    "etapes": [
      {
        "ancre": "tramway",
        "titre": "Le dilemme du tramway"
      },
      {
        "ancre": "moral-machine",
        "titre": "Moral Machine"
      },
      {
        "ancre": "voile",
        "titre": "Le voile d’ignorance"
      }
    ],
    "titresEtapes": {
      "tramway": "Le dilemme du tramway",
      "moral-machine": "Moral Machine",
      "voile": "Le voile d’ignorance"
    }
  },
  {
    "slug": "classer-notes",
    "titre": "Classer par les notes",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Les données structurées et leur traitement",
        "intitule": "Réaliser des opérations de recherche, filtre, tri ou calcul sur une ou plusieurs tables."
      }
    ],
    "questions": [
      {
        "q": "Pourquoi la lampe, notée par deux personnes seulement, passe-t-elle devant tout le monde quand on classe par moyenne ?",
        "etape": "moyenne",
        "r": "Avec deux avis seulement, un coup de chance suffit à donner 5/5. La moyenne ne dit pas combien de personnes ont noté ; les méthodes prudentes, elles, croient davantage une note quand il y a beaucoup d'avis."
      },
      {
        "q": "Pourquoi les tris « tendance » font-ils vieillir les publications ?",
        "etape": "tendance",
        "r": "Classer par total de votes avantage ce qui est ancien, qui a eu le temps de récolter des votes. En faisant vieillir les publications, les tris « tendance » laissent de la place aux nouvelles, et la vitesse de ce vieillissement change toute la page."
      },
      {
        "q": "D'où vient la forme en J des avis en ligne ? Nomme les deux biais.",
        "etape": "j",
        "r": "Les avis ne sont pas un sondage. Biais d'achat : seuls notent des gens qui ont acheté, donc déjà attirés. Biais de déclaration : on écrit surtout quand on adore ou qu'on déteste. D'où beaucoup de 5 étoiles, quelques 1 étoile, peu de notes moyennes."
      }
    ],
    "etapes": [
      {
        "ancre": "moyenne",
        "titre": "La moyenne trompe"
      },
      {
        "ancre": "j",
        "titre": "Les avis en J"
      },
      {
        "ancre": "faux",
        "titre": "Les faux avis"
      }
    ],
    "titresEtapes": {
      "moyenne": "La moyenne trompe",
      "tendance": "Ce qui est frais",
      "j": "Les avis en J"
    }
  },
  {
    "slug": "client-serveur",
    "titre": "Client et serveur : protocoles, ports, URL",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Décomposer l’URL d’une page."
      },
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Décomposer le contenu d’une requête HTTP et identifier les paramètres passés."
      },
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Inspecter le code d’une page hébergée par un serveur et distinguer ce qui est exécuté par le client et par le serveur."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n° 1 – Support et mise à disposition de services informatiques",
        "intitule": "Mettre à disposition des utilisateurs un service informatique"
      }
    ],
    "questions": [
      {
        "q": "Qu'est-ce qui fait d'un programme le « client » dans une conversation ?",
        "etape": "qui-demande",
        "r": "C'est lui qui ouvre la conversation : le client demande, le serveur répond. Le navigateur de ton téléphone est un client ; le serveur est un programme qui attend qu'on lui demande quelque chose."
      },
      {
        "q": "Que désigne le port, par rapport à l'adresse IP, et quel port HTTPS utilise-t-il par défaut ?",
        "etape": "ports",
        "r": "L'adresse IP désigne la machine, comme l'adresse d'un immeuble ; le port désigne le programme à qui l'on parle, comme le numéro d'appartement. HTTPS utilise le port 443."
      },
      {
        "q": "Que signifient les familles de codes 2xx, 3xx, 4xx et 5xx, et à quoi sert la ligne Host d'une requête ?",
        "etape": "http",
        "r": "2xx : tout va bien (200) ; 3xx : redirection, c'est ailleurs (301) ; 4xx : erreur du client (404) ; 5xx : problème du serveur (500). La ligne Host dit quel site on veut : un seul serveur, à une seule adresse IP, peut ainsi héberger de nombreux sites."
      }
    ],
    "etapes": [
      {
        "ancre": "url",
        "titre": "Lire une URL"
      },
      {
        "ancre": "http",
        "titre": "Une conversation HTTP"
      },
      {
        "ancre": "transferts",
        "titre": "Transférer des fichiers : FTP, FTPS, SFTP"
      }
    ],
    "titresEtapes": {
      "qui-demande": "Qui demande, qui répond",
      "ports": "Une adresse, plusieurs portes : les ports",
      "http": "Une conversation HTTP"
    }
  },
  {
    "slug": "cloud",
    "titre": "Le cloud : l'ordinateur de quelqu'un d'autre",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Les données structurées et leur traitement",
        "intitule": "Utiliser un support de stockage dans le nuage."
      },
      {
        "prog": "snt",
        "theme": "Les données structurées et leur traitement",
        "intitule": "Partager des fichiers, paramétrer des modes de synchronisation."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n° 1 – Support et mise à disposition de services informatiques",
        "intitule": "Mettre à disposition des utilisateurs un service informatique"
      }
    ],
    "questions": [
      {
        "q": "Ta photo est copiée dans trois zones d'une région. Pourquoi peut-elle quand même devenir inaccessible ?",
        "etape": "photo",
        "r": "Les trois copies protègent contre la perte d'un bâtiment : si une zone brûle, il en reste deux. Mais si une erreur touche toute la région, par exemple un logiciel qui la rend injoignable, les copies sont intactes et pourtant illisibles. Seules des copies placées dans une autre région, ou une sauvegarde ailleurs, restent accessibles."
      },
      {
        "q": "Quelle différence entre une machine virtuelle et un conteneur ?",
        "etape": "partager",
        "r": "Une machine virtuelle simule un ordinateur entier grâce à l'hyperviseur : elle démarre son propre système, avec son propre noyau. Les conteneurs d'une machine partagent tous le même noyau, qui montre à chacun une vue à part. Ils sont plus légers et démarrent plus vite, mais ils sont moins bien isolés les uns des autres."
      },
      {
        "q": "Tes données sont stockées en France chez un fournisseur américain. La justice américaine peut-elle y accéder ?",
        "etape": "droit",
        "r": "Oui, c'est possible : le Cloud Act oblige un fournisseur américain à remettre, sur décision de justice, les données qu'il contrôle, même stockées à l'étranger. Il peut contester la demande dans certains cas. C'est pourquoi la France a créé la qualification SecNumCloud, qui exige notamment un prestataire européen, pour se protéger de ces lois."
      }
    ],
    "etapes": [
      {
        "ancre": "photo",
        "titre": "Où va ta photo ?"
      },
      {
        "ancre": "partager",
        "titre": "Une machine pour plusieurs"
      },
      {
        "ancre": "modeles",
        "titre": "IaaS, PaaS, SaaS : qui gère quoi ?"
      },
      {
        "ancre": "droit",
        "titre": "À qui sont les serveurs, et quelle loi s'applique ?"
      }
    ],
    "titresEtapes": {
      "photo": "Où va ta photo ?",
      "partager": "Une machine pour plusieurs",
      "droit": "À qui sont les serveurs, et quelle loi s'applique ?"
    }
  },
  {
    "slug": "compression",
    "titre": "Faire tenir plus dans moins : la compression",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "NSI Tle"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "La photographie numérique",
        "intitule": "Identifier les étapes de la construction de l’image finale."
      },
      {
        "prog": "nsi1",
        "theme": "Algorithmique",
        "intitule": "Résoudre un problème grâce à un algorithme glouton."
      },
      {
        "prog": "nsit",
        "theme": "Structures de données",
        "intitule": "Identifier des situations nécessitant une structure de données arborescente."
      }
    ],
    "questions": [
      {
        "q": "Comment LZ77 compresse-t-il « un chasseur sachant chasser » sans dictionnaire préparé à l'avance ?",
        "etape": "dictionnaire",
        "r": "Quand un morceau a déjà été écrit plus tôt, il le remplace par un renvoi « recule de tant, recopie tant de caractères ». Son dictionnaire, c'est le texte déjà lu : la méthode marche donc sur n'importe quelles données. Celui qui décompresse suit les renvois et retrouve le texte exact."
      },
      {
        "q": "Pourquoi aucun logiciel ne peut-il compresser sans perte tous les fichiers ?",
        "etape": "limite",
        "r": "Parce qu'il y a plus de messages longs que de messages courts : 8 messages de 3 bits, mais seulement 7 messages plus courts. Chaque message devrait avoir son propre message court, donc au moins un ne peut pas rétrécir. Si une méthode raccourcit certains fichiers, elle en allonge d'autres ; un fichier déjà compressé ne rétrécit plus."
      },
      {
        "q": "Que jette une photo JPEG, et à quelle étape l'information est-elle perdue ?",
        "etape": "perte",
        "r": "JPEG réécrit chaque carré de 8 × 8 pixels en 64 motifs (la DCT), puis divise chaque coefficient par un pas, plus grand pour les motifs fins que l'œil remarque mal, et arrondit. La plupart deviennent zéro. C'est cet arrondi, et lui seul, qui perd de l'information, pour toujours."
      }
    ],
    "etapes": [
      {
        "ancre": "repetitions",
        "titre": "Les répétitions"
      },
      {
        "ancre": "huffman",
        "titre": "Des codes courts pour les lettres fréquentes"
      },
      {
        "ancre": "limite",
        "titre": "On ne peut pas tout compresser"
      },
      {
        "ancre": "perte",
        "titre": "Avec perte : ce que l'œil ne remarque pas"
      }
    ],
    "titresEtapes": {
      "dictionnaire": "Le dictionnaire : réutiliser ce qui est déjà écrit",
      "limite": "On ne peut pas tout compresser",
      "perte": "Avec perte : ce que l'œil ne remarque pas"
    }
  },
  {
    "slug": "construire-ensemble",
    "titre": "Construire ensemble",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Localisation, cartographie et mobilité",
        "intitule": "Contribuer à OpenStreetMap de façon collaborative."
      }
    ],
    "questions": [
      {
        "q": "Pourquoi un wiki que n'importe qui peut modifier ne reste-t-il pas saccagé ?",
        "etape": "ecrire",
        "r": "Il suffit d'une seule personne pour voir une dégradation et l'annuler, et annuler coûte un clic alors que dégrader demande un effort. Avec beaucoup de gens qui veillent un peu, les dégradations disparaissent vite ; l'historique garde toutes les versions."
      },
      {
        "q": "Comment des bénévoles peuvent-ils dessiner en quelques jours la carte d'une zone touchée par une catastrophe ?",
        "etape": "cartographier",
        "r": "On partage des images satellites découpées en petits carrés, et chacun·e trace les routes et bâtiments d'un carré. Il faut organiser le travail pour que deux personnes ne tracent pas le même carré, et faire relire. La connaissance du terrain vient des habitant·es."
      },
      {
        "q": "Selon Elinor Ostrom, pourquoi un quota ne suffit-il pas à faire durer un commun ?",
        "etape": "communs",
        "r": "Parce qu'une règle ne tient que si on la fait respecter : il faut aussi quelqu'un pour vérifier, et des sanctions d'abord légères. Ce sont deux des huit principes dégagés par Ostrom, avec des règles écrites par les personnes concernées."
      }
    ],
    "etapes": [
      {
        "ancre": "ecrire",
        "titre": "Écrire ensemble"
      },
      {
        "ancre": "cartographier",
        "titre": "Cartographier ensemble"
      },
      {
        "ancre": "communs",
        "titre": "Des règles pour durer"
      }
    ],
    "titresEtapes": {
      "ecrire": "Écrire ensemble",
      "cartographier": "Cartographier ensemble",
      "communs": "Des règles pour durer"
    }
  },
  {
    "slug": "couches",
    "titre": "Les couches du réseau : OSI et TCP/IP",
    "duree": "1 h à 2 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Internet",
        "intitule": "Distinguer le rôle des protocoles IP et TCP."
      },
      {
        "prog": "nsi1",
        "theme": "Architectures matérielles et systèmes d’exploitation",
        "intitule": "Mettre en évidence l’intérêt du découpage des données en paquets et de leur encapsulation."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n° 2 – Option « Solutions d’infrastructure, systèmes et réseaux »",
        "intitule": "Concevoir une solution d’infrastructure réseau"
      }
    ],
    "questions": [
      {
        "q": "Pourquoi découpe-t-on le réseau en couches ?",
        "etape": "pourquoi",
        "r": "Pour que chaque couche fasse un seul métier et rende service à celle du dessus, sans connaître les autres. On peut alors changer une couche, par exemple passer du câble au Wi-Fi, sans toucher aux autres : le navigateur ne voit pas la différence."
      },
      {
        "q": "Quand ta requête traverse un routeur, qu'est-ce qui change dans ses en-têtes, et qu'est-ce qui ne change pas ?",
        "etape": "encapsulation",
        "r": "Le routeur jette l'en-tête Ethernet et en fabrique un neuf, avec de nouvelles adresses MAC de départ et d'arrivée, et il diminue le TTL de 1. Les adresses IP, les ports TCP et la requête HTTP ne changent pas (sauf traduction d'adresse par une box)."
      },
      {
        "q": "Internet suit-il le modèle OSI à sept couches ?",
        "etape": "tcp-ip",
        "r": "Non : internet suit le modèle TCP/IP, à quatre couches (liaison, internet, transport, application). Les couches 5 et 6 d'OSI n'y ont pas de case à elles : les applications font ce travail. On garde les numéros d'OSI comme vocabulaire commun."
      }
    ],
    "etapes": [
      {
        "ancre": "pourquoi",
        "titre": "Pourquoi des couches ?"
      },
      {
        "ancre": "encapsulation",
        "titre": "L'enveloppe dans l'enveloppe"
      },
      {
        "ancre": "classer",
        "titre": "À chacun sa couche"
      }
    ],
    "titresEtapes": {
      "pourquoi": "Pourquoi des couches ?",
      "encapsulation": "L'enveloppe dans l'enveloppe",
      "tcp-ip": "Le modèle d'internet : TCP/IP"
    }
  },
  {
    "slug": "courriel",
    "titre": "Le voyage d'un e-mail",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "NSI Tle",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Internet",
        "intitule": "Sur des exemples réels, retrouver une adresse IP à partir d’une adresse symbolique et inversement."
      },
      {
        "prog": "nsit",
        "theme": "Architectures matérielles, systèmes d’exploitation et réseaux",
        "intitule": "Décrire les principes de chiffrement symétrique (clef partagée) et asymétrique (avec clef privée/clef publique)."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc de compétences n°3 - Cybersécurité des services informatiques",
        "intitule": "Sécuriser les équipements et les usages des utilisateurs"
      }
    ],
    "questions": [
      {
        "q": "Comment le serveur d'envoi sait-il à quel serveur livrer un message adressé à sam@example.net ?",
        "etape": "mx",
        "r": "Il lit le domaine après le @, example.net, et demande au DNS ses enregistrements MX : la liste des serveurs de réception, chacun avec une préférence. Il essaie d'abord celui qui a le plus petit nombre ; si aucun ne répond, il garde le message et réessaie pendant plusieurs jours."
      },
      {
        "q": "Pourquoi un message d'usurpation peut-il réussir les contrôles SPF et DKIM, et que vérifie DMARC en plus ?",
        "etape": "preuves",
        "r": "Parce que l'escroc peut envoyer depuis son propre domaine, autorisé par SPF et signé par DKIM, tout en affichant l'adresse d'une banque dans le From:. DMARC exige qu'au moins une des deux preuves porte sur le domaine affiché dans le From: ; sinon le message échoue, et la banque peut demander son rejet."
      },
      {
        "q": "Pourquoi ton fournisseur de messagerie peut-il lire tes e-mails, même si la connexion est chiffrée ?",
        "etape": "qui-lit",
        "r": "TLS ne protège que chaque trajet entre deux machines : à chaque serveur, le message est déchiffré, puis stocké. Seul un chiffrement de bout en bout, fait sur les appareils de l'expéditeur et du destinataire (PGP, S/MIME), le cache aux serveurs, et il reste rare car difficile à utiliser."
      }
    ],
    "etapes": [
      {
        "ancre": "mx",
        "titre": "Trouver le serveur du destinataire"
      },
      {
        "ancre": "transport",
        "titre": "De serveur en serveur"
      },
      {
        "ancre": "preuves",
        "titre": "Prouver qui envoie : SPF, DKIM, DMARC"
      }
    ],
    "titresEtapes": {
      "mx": "Trouver le serveur du destinataire",
      "preuves": "Prouver qui envoie : SPF, DKIM, DMARC",
      "qui-lit": "Qui peut lire tes e-mails ?"
    }
  },
  {
    "slug": "dark-net",
    "titre": "Le dark net, sans fantasme",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Quelle différence entre le web profond et le dark web ?",
        "etape": "termes",
        "r": "Le web profond, ce sont les pages que les moteurs de recherche n'indexent pas, comme ta messagerie ou ton compte bancaire : tu y vas tous les jours. Le dark web, ce sont les sites accessibles seulement par un réseau comme Tor, en .onion : une toute petite partie du web."
      },
      {
        "q": "Dans Tor, pourquoi aucun relais seul ne peut-il relier un·e internaute aux sites qu'il ou elle visite ?",
        "etape": "oignon",
        "r": "La demande est enveloppée de trois couches de chiffrement et traverse trois relais. Chacun retire une couche avec sa clé et ne connaît que ses voisins : aucun ne sait à la fois qui envoie et quel site est demandé."
      },
      {
        "q": "Cite trois choses que Tor ne protège pas, selon sa propre documentation.",
        "etape": "limites",
        "r": "Par exemple : les applications qui ne passent pas par Tor ; l'anonymat, perdu dès qu'on se connecte à son compte ou qu'on remplit un formulaire ; le contenu, visible par le relais de sortie quand le site n'est pas en HTTPS."
      }
    ],
    "etapes": [
      {
        "ancre": "termes",
        "titre": "Web profond, dark web"
      },
      {
        "ancre": "oignon",
        "titre": "Un oignon à trois couches"
      },
      {
        "ancre": "limites",
        "titre": "Ce que Tor ne protège pas"
      }
    ],
    "titresEtapes": {
      "termes": "Web profond, dark web",
      "oignon": "Un oignon à trois couches",
      "limites": "Ce que Tor ne protège pas"
    }
  },
  {
    "slug": "deliberer",
    "titre": "Délibérer avec des algorithmes",
    "duree": "1 h",
    "public": [
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Que fait l'algorithme de Polis, et que ne fait-il pas ?",
        "etape": "polis",
        "r": "Polis place les participant·es sur une carte selon leurs votes sur des phrases courtes, forme des groupes et fait ressortir les phrases qui rassemblent des groupes opposés. Il ne décide rien et ne fait pas débattre : il montre qui pense comme qui."
      },
      {
        "q": "Qu'est-ce que la règle « du pont » pour afficher une note, et en quoi diffère-t-elle de la règle de la majorité ?",
        "etape": "notes",
        "r": "La règle du pont n'affiche une note que si des personnes qui d'habitude ne sont pas d'accord la jugent utile. Avec la majorité, le camp le plus nombreux impose ses notes ; avec le pont, une note appréciée par un seul camp ne passe pas, même s'il est majoritaire."
      },
      {
        "q": "Pourquoi une assemblée de volontaires ne ressemble-t-elle pas à la population, et que change le tirage au sort par catégories ?",
        "etape": "tirage",
        "r": "Les volontaires sont surtout des gens qui ont du temps, de l'aisance ou un fort intérêt pour le sujet. Le tirage au sort par catégories (âge, genre, diplôme, région) donne à chacun·e la même chance, même à qui ne se serait jamais proposé·e : l'assemblée ressemble à la population."
      }
    ],
    "etapes": [
      {
        "ancre": "polis",
        "titre": "Cartographier les opinions"
      },
      {
        "ancre": "notes",
        "titre": "Des notes qui font le pont"
      },
      {
        "ancre": "tirage",
        "titre": "Tirer au sort"
      }
    ],
    "titresEtapes": {
      "polis": "Cartographier les opinions",
      "notes": "Des notes qui font le pont",
      "tirage": "Tirer au sort"
    }
  },
  {
    "slug": "economie",
    "titre": "Entreprises et économie du net : qui gagne de l'argent avec internet ?",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "BTS SIO",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Les réseaux sociaux",
        "intitule": "Identifier les sources de revenus des entreprises de réseautage social."
      }
    ],
    "questions": [
      {
        "q": "Quelle différence entre le transit et le peering ?",
        "etape": "tuyaux",
        "r": "Avec le transit, un client paie un réseau pour joindre tout internet. Avec le peering, deux réseaux échangent directement leur trafic, souvent gratuitement ; il devient payant pour celui qui envoie le plus quand l'échange est très déséquilibré."
      },
      {
        "q": "Que se passe-t-il pendant l'« enchère en temps réel » d'un emplacement publicitaire ?",
        "etape": "enchere",
        "r": "Pendant que la page s'ouvre, la bourse publicitaire envoie la description de la page et de ton appareil à des acheteurs automatiques. Ils enchérissent en une fraction de seconde (120 ms dans l'exemple) ; le plus offrant affiche sa pub, les retardataires sont ignorés, et même les perdants ont reçu tes données."
      },
      {
        "q": "Qu'est-ce qu'un marché à deux faces, et pourquoi la formule « si c'est gratuit, c'est toi le produit » est-elle trop simple ?",
        "etape": "gratuit",
        "r": "Une plateforme attire deux publics à la fois, par exemple des utilisateur·rices et des annonceurs, et peut offrir le service aux uns pour faire payer les autres. La formule est trop simple : « gratuit » peut aussi être payé par des dons ou de l'argent public, et payer n'empêche pas d'être pisté·e."
      }
    ],
    "etapes": [
      {
        "ancre": "enchere",
        "titre": "Une publicité vendue aux enchères en 120 millisecondes"
      },
      {
        "ancre": "argent",
        "titre": "D'où vient l'argent ?"
      },
      {
        "ancre": "gratuit",
        "titre": "Gratuit, vraiment ?"
      }
    ],
    "titresEtapes": {
      "tuyaux": "Qui paie les tuyaux ?",
      "enchere": "Une publicité vendue aux enchères en 120 millisecondes",
      "gratuit": "Gratuit, vraiment ?"
    }
  },
  {
    "slug": "entree-a-la-page",
    "titre": "De l'Entrée à la page",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "NSI Tle",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Internet",
        "intitule": "Sur des exemples réels, retrouver une adresse IP à partir d’une adresse symbolique et inversement."
      },
      {
        "prog": "snt",
        "theme": "Internet",
        "intitule": "Distinguer le rôle des protocoles IP et TCP."
      },
      {
        "prog": "snt",
        "theme": "Internet",
        "intitule": "Caractériser les principes du routage et ses limites."
      },
      {
        "prog": "nsit",
        "theme": "Architectures matérielles, systèmes d’exploitation et réseaux",
        "intitule": "Décrire l’échange d’une clef symétrique en utilisant un protocole asymétrique pour sécuriser une communication HTTPS."
      }
    ],
    "questions": [
      {
        "q": "Pourquoi le navigateur doit-il interroger le DNS avant d'envoyer sa demande ?",
        "etape": "nom",
        "r": "Parce que l'ordinateur ne comprend que des numéros, les adresses IP, pas un nom comme « rouages.net ». Le DNS, un annuaire réparti entre de nombreux serveurs, traduit le nom en adresse."
      },
      {
        "q": "Que fait TCP pour que la page arrive complète et dans l'ordre ?",
        "etape": "liaison",
        "r": "Après une poignée de main en trois temps (SYN, SYN-ACK, ACK), TCP numérote chaque paquet, accuse réception, range les paquets arrivés dans le désordre et fait renvoyer ceux qui se sont perdus."
      },
      {
        "q": "Comment le navigateur et le serveur fabriquent-ils une clé secrète sans l'envoyer sur le réseau, et à quoi sert le certificat ?",
        "etape": "cadenas",
        "r": "Chacun garde un secret et n'envoie qu'un mélange ; en combinant leur secret avec le mélange de l'autre, ils obtiennent la même clé, que l'espion ne peut pas recalculer (Diffie-Hellman). Le certificat prouve que le serveur a le droit de parler au nom du site, pas que son propriétaire est honnête."
      }
    ],
    "etapes": [
      {
        "ancre": "nom",
        "titre": "Le nom devient une adresse"
      },
      {
        "ancre": "cadenas",
        "titre": "Le cadenas"
      },
      {
        "ancre": "voyage",
        "titre": "Le voyage des paquets"
      }
    ],
    "titresEtapes": {
      "nom": "Le nom devient une adresse",
      "liaison": "Ouvrir la liaison",
      "cadenas": "Le cadenas"
    }
  },
  {
    "slug": "etats-regulation",
    "titre": "États et régulation : qui fait les lois du numérique ?",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "BTS SIO",
      "EMC"
    ],
    "programme": [
      {
        "prog": "bts-sio",
        "theme": "Bloc de compétences n°3 - Cybersécurité des services informatiques",
        "intitule": "Protéger les données à caractère personnel"
      }
    ],
    "questions": [
      {
        "q": "Quels droits le RGPD te donne-t-il sur tes données, et en combien de temps l'organisation doit-elle te répondre ?",
        "etape": "donnees",
        "r": "Le droit de savoir ce qu'une organisation sait de toi, de faire effacer ou récupérer tes données, et de contester une décision prise par une machine. Elle doit répondre en un mois, trois au plus si la demande est complexe, en te prévenant."
      },
      {
        "q": "Qu'est-ce que la neutralité du net ?",
        "etape": "neutralite",
        "r": "C'est l'interdiction, pour ton fournisseur d'accès, de ralentir une appli ou d'en favoriser une autre. Elle est inscrite dans le droit européen depuis 2015 et l'Arcep la fait respecter en France."
      },
      {
        "q": "À quelles étapes de la connexion un fournisseur d'accès peut-il bloquer un site, et pourquoi un blocage précis coûte-t-il plus cher ?",
        "etape": "bloquer",
        "r": "À quatre étapes : l'annuaire (DNS), l'adresse IP, le nom du site visible au début d'une connexion chiffrée (SNI), ou la forme du trafic. Plus le blocage est précis, plus il coûte cher : le blocage par DNS, le plus courant, est aussi le plus facile à contourner."
      }
    ],
    "etapes": [
      {
        "ancre": "donnees",
        "titre": "Tes données : le RGPD"
      },
      {
        "ancre": "neutralite",
        "titre": "La neutralité du net"
      },
      {
        "ancre": "bloquer",
        "titre": "Bloquer"
      }
    ],
    "titresEtapes": {
      "donnees": "Tes données : le RGPD",
      "neutralite": "La neutralité du net",
      "bloquer": "Bloquer"
    }
  },
  {
    "slug": "gouvernance-technique",
    "titre": "Gouvernance technique : qui écrit les règles du réseau ?",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "BTS SIO",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi tout le monde suit-il les règles techniques d'internet, alors qu'elles sont presque toutes volontaires ?",
        "etape": "couches",
        "r": "Parce qu'un appareil qui ne parle pas comme les autres ne peut parler à personne. Aucune organisation n'a le pouvoir d'imposer ces règles seule : c'est l'intérêt de chacun·e d'être compris·e qui les fait respecter."
      },
      {
        "q": "Comment l'IETF prend-elle ses décisions, puisqu'on n'y vote pas ?",
        "etape": "consensus",
        "r": "Par « consensus approximatif » : pas besoin que tout le monde soit d'accord, mais aucune objection sérieuse ne doit rester sans réponse. Pour sentir la salle, on fredonne parfois au lieu de lever la main : c'est le « hum »."
      },
      {
        "q": "Pourquoi les serveurs racine du DNS portent-ils 13 lettres, et comment chaque lettre est-elle copiée aujourd'hui ?",
        "etape": "racine",
        "r": "Au départ, une réponse DNS devait tenir dans 512 octets : il n'y avait de place que pour 13 noms de serveurs. Aujourd'hui, chaque lettre est copiée des centaines de fois grâce à l'anycast, soit environ 2 000 copies dans le monde."
      }
    ],
    "etapes": [
      {
        "ancre": "rfc",
        "titre": "Les RFC : des règles qui demandent l'avis"
      },
      {
        "ancre": "consensus",
        "titre": "Ni rois, ni présidents, ni votes"
      },
      {
        "ancre": "adresses",
        "titre": "D'où vient ton adresse IP ?"
      }
    ],
    "titresEtapes": {
      "couches": "Qui dirige internet ?",
      "consensus": "Ni rois, ni présidents, ni votes",
      "racine": "Les noms et la racine"
    }
  },
  {
    "slug": "histoire-ia",
    "titre": "Histoire de l’IA",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI Tle",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "nsit",
        "theme": "Histoire de l’informatique",
        "intitule": "Situer dans le temps les principaux événements de l’histoire de l’informatique et leurs protagonistes."
      }
    ],
    "questions": [
      {
        "q": "Que cachait le « Turc mécanique », l'automate joueur d'échecs de 1770 ?",
        "etape": "avant",
        "r": "Un joueur humain, caché dans son meuble. Derrière l'illusion d'une machine autonome, il y a souvent du travail humain caché."
      },
      {
        "q": "Quelles sont les deux grandes façons de faire de l'IA qui s'affrontent dès les années 1950 ?",
        "etape": "deux-voies",
        "r": "L'IA symbolique, qui écrit à la main les règles du raisonnement (« si la molécule a tel pic, alors… »), et l'apprentissage automatique, qui laisse la machine apprendre à partir d'exemples. C'est la seconde qui domine aujourd'hui."
      },
      {
        "q": "Quels trois ingrédients se rencontrent dans les années 2010 pour relancer l'apprentissage automatique ?",
        "etape": "donnees",
        "r": "D'immenses quantités de données, des cartes graphiques puissantes et des réseaux de neurones « profonds ». Ces données sont choisies, nettoyées et étiquetées par des humains, dont le travail reste souvent invisible."
      }
    ],
    "etapes": [
      {
        "ancre": "frise",
        "titre": "Deux mille ans de machines"
      },
      {
        "ancre": "deux-voies",
        "titre": "Deux façons de faire"
      },
      {
        "ancre": "hivers",
        "titre": "Hivers et critiques"
      }
    ],
    "titresEtapes": {
      "avant": "Avant le mot",
      "deux-voies": "Deux façons de faire",
      "donnees": "L'ère des données"
    }
  },
  {
    "slug": "histoire-informatique",
    "titre": "Histoire de l’informatique",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "NSI Tle",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "nsi1",
        "theme": "Histoire de l’informatique",
        "intitule": "Situer dans le temps les principaux événements de l’histoire de l’informatique et leurs protagonistes."
      },
      {
        "prog": "nsit",
        "theme": "Histoire de l’informatique",
        "intitule": "Situer dans le temps les principaux événements de l’histoire de l’informatique et leurs protagonistes."
      }
    ],
    "questions": [
      {
        "q": "Que désignait longtemps le mot anglais computer ?",
        "etape": "avant",
        "r": "Un métier : la personne qui fait les calculs à la main. À partir des années 1880, ce métier se féminise, surtout parce que les femmes sont moins payées."
      },
      {
        "q": "Qui a cassé le chiffre Enigma dès 1932, et à qui ces travaux ont-ils été transmis ?",
        "etape": "machines",
        "r": "Trois mathématiciens polonais, Marian Rejewski, Jerzy Różycki et Henryk Zygalski. En juillet 1939, ils transmettent leurs travaux aux Britanniques et aux Français : Turing n’a donc pas cassé Enigma seul."
      },
      {
        "q": "Pourquoi le réseau soviétique de centres de calcul proposé par Viktor Glouchkov n'a-t-il pas vu le jour ?",
        "etape": "choix",
        "r": "En 1970, le Politburo juge le projet OGAS trop ambitieux. Chaque ministère construit alors ses propres systèmes, incompatibles entre eux."
      }
    ],
    "etapes": [
      {
        "ancre": "frise",
        "titre": "Deux mille ans de calcul"
      },
      {
        "ancre": "machines",
        "titre": "Des machines partout dans le monde"
      },
      {
        "ancre": "programmer",
        "titre": "Programmer"
      }
    ],
    "titresEtapes": {
      "avant": "Calculer avant les machines",
      "machines": "Des machines partout dans le monde",
      "choix": "Des choix politiques"
    }
  },
  {
    "slug": "histoire-internet",
    "titre": "Histoire d’internet",
    "duree": "1 h 30",
    "public": [
      "collège (cycle 4)",
      "SNT (2de)",
      "NSI 1re"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Connaître les étapes du développement du Web."
      },
      {
        "prog": "nsi1",
        "theme": "Histoire de l’informatique",
        "intitule": "Situer dans le temps les principaux événements de l’histoire de l’informatique et leurs protagonistes."
      }
    ],
    "questions": [
      {
        "q": "Dans le réseau CYCLADES de Louis Pouzin, qui vérifie que tout est bien arrivé ?",
        "etape": "reseau",
        "r": "Les ordinateurs aux deux bouts. Le réseau se contente d’acheminer des paquets indépendants, les « datagrammes » ; une idée reprise par TCP/IP, où TCP numérote les paquets, redemande ceux qui manquent et les remet dans l’ordre."
      },
      {
        "q": "Pourquoi a-t-on inventé le DNS en 1983 ?",
        "etape": "noms",
        "r": "Parce que l’annuaire des noms d’ordinateurs, un seul fichier tenu à la main (HOSTS.TXT), devenait trop gros pour être géré. Le DNS répartit cet annuaire : chaque domaine gère ses propres noms."
      },
      {
        "q": "Quelle différence entre le web et internet ?",
        "etape": "web",
        "r": "Le web, ce sont des pages reliées par des liens. Internet, c’est le réseau qui les transporte, avec bien d’autres services : courriels, visios, jeux, applis. Le web est né au CERN sur un internet qui existait déjà."
      }
    ],
    "etapes": [
      {
        "ancre": "reseau",
        "titre": "Un réseau de réseaux"
      },
      {
        "ancre": "noms",
        "titre": "Des noms plutôt que des numéros"
      },
      {
        "ancre": "web",
        "titre": "Le web n’est pas internet"
      }
    ],
    "titresEtapes": {
      "reseau": "Un réseau de réseaux",
      "noms": "Des noms plutôt que des numéros",
      "web": "Le web n’est pas internet"
    }
  },
  {
    "slug": "ia",
    "titre": "L'IA, c'est quoi ?",
    "duree": "1 h 30",
    "public": [
      "collège (cycle 4)",
      "SNT (2de)",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Qu'appelle-t-on l'« effet IA » ?",
        "etape": "definir",
        "r": "Quand une machine finit par réussir une tâche, par exemple gagner aux échecs ou calculer un itinéraire, on arrête souvent d’appeler ça « IA ». La frontière de l’IA ne cesse donc de bouger."
      },
      {
        "q": "Quelle différence entre une IA à règles et une IA qui apprend à partir d'exemples ?",
        "etape": "regles",
        "r": "L’IA à règles applique des règles écrites à la main par des humains : elle sait expliquer, mais se trompe dès qu’on sort de ses règles. L’IA qui apprend trouve ses règles dans des exemples déjà classés : elle s’adapte, mais ne sait que ce que disent ses exemples."
      },
      {
        "q": "Qu'est-ce que l'apprentissage non supervisé, et qui donne un sens aux groupes trouvés ?",
        "etape": "groupes",
        "r": "La machine reçoit des données sans aucune étiquette et y trouve seule des groupes de choses qui se ressemblent. Mais c’est à nous de dire ce que signifient ces groupes, et de choisir combien en chercher."
      }
    ],
    "etapes": [
      {
        "ancre": "regles",
        "titre": "Deux façons de faire : des règles ou des exemples"
      },
      {
        "ancre": "groupes",
        "titre": "Apprendre sans professeur"
      },
      {
        "ancre": "recompenses",
        "titre": "Apprendre par essais et erreurs"
      }
    ],
    "titresEtapes": {
      "definir": "IA ou pas ?",
      "regles": "Deux façons de faire : des règles ou des exemples",
      "groupes": "Apprendre sans professeur"
    }
  },
  {
    "slug": "ia-agir",
    "titre": "Les IA qui agissent",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "EMC",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Informatique embarquée et objets connectés",
        "intitule": "Identifier des algorithmes de contrôle des comportements physiques à travers les données des capteurs, l’IHM et les actions des actionneurs dans des systèmes courants."
      },
      {
        "prog": "nsi1",
        "theme": "Architectures matérielles et systèmes d’exploitation",
        "intitule": "Identifier le rôle des capteurs et actionneurs."
      }
    ],
    "questions": [
      {
        "q": "Quelles sont les trois étapes de la boucle d'un robot, et pourquoi le retard est-il son pire ennemi ?",
        "etape": "boucle",
        "r": "Percevoir (les capteurs), décider (un calcul), agir (les moteurs), puis recommencer. Entre la mesure et la réaction, le monde a bougé : réagir fort à une information en retard fait osciller, réagir mollement fait arriver trop tard."
      },
      {
        "q": "À partir de quel niveau d'automatisation est-ce le système, et non la personne au volant, qui conduit ?",
        "etape": "freiner",
        "r": "À partir du niveau 3 (sur une échelle de 0 à 5), c’est le système qui conduit, dans certaines conditions. Jusqu’au niveau 2, ce n’est qu’une aide : la personne au volant conduit et surveille en permanence."
      },
      {
        "q": "Pourquoi faut-il lire avec prudence les chiffres sur la sécurité des taxis sans conducteur ?",
        "etape": "robotaxis",
        "r": "Parce que ces chiffres viennent surtout des entreprises elles-mêmes : l’étude sur Waymo est écrite par des salarié·es de Waymo, avec son kilométrage. Les accidents graves sont aussi trop rares pour conclure. Il faut des données vérifiées par d’autres."
      }
    ],
    "etapes": [
      {
        "ancre": "boucle",
        "titre": "Percevoir, décider, agir"
      },
      {
        "ancre": "freiner",
        "titre": "Voir n’est pas comprendre"
      },
      {
        "ancre": "armes",
        "titre": "Des machines qui tirent ?"
      }
    ],
    "titresEtapes": {
      "boucle": "Percevoir, décider, agir",
      "freiner": "Voir n’est pas comprendre",
      "robotaxis": "Plus sûrs que nous ?"
    }
  },
  {
    "slug": "ia-chercher",
    "titre": "Les IA qui cherchent et optimisent",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "NSI Tle"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Localisation, cartographie et mobilité",
        "intitule": "Représenter un calcul d’itinéraire comme un problème sur un graphe."
      },
      {
        "prog": "nsit",
        "theme": "Algorithmique",
        "intitule": "Chercher un chemin dans un graphe."
      }
    ],
    "questions": [
      {
        "q": "Comment une carte devient-elle un graphe pour l'algorithme de Dijkstra ?",
        "etape": "chemin",
        "r": "Les carrefours deviennent des nœuds, les rues des arêtes qui les relient, et chaque rue reçoit un coût, ici un temps en minutes. Dijkstra calcule ensuite le meilleur temps pour chaque carrefour, des plus proches aux plus lointains."
      },
      {
        "q": "Qu'ajoute A* à Dijkstra, et à quelle condition trouve-t-il toujours le meilleur trajet ?",
        "etape": "astar",
        "r": "A* ajoute une estimation de la distance qui reste jusqu’à l’arrivée, pour examiner d’abord les carrefours qui s’en rapprochent. Il trouve toujours le meilleur trajet tant que cette estimation ne surestime jamais le temps restant."
      },
      {
        "q": "Pourquoi le problème du voyageur de commerce est-il dit « combinatoire », et comment fait-on en pratique ?",
        "etape": "tournee",
        "r": "Parce que le nombre de tournées possibles explose quand on ajoute des villes : au-delà de quelques villes, on ne peut plus toutes les essayer. En pratique, on utilise des heuristiques, qui trouvent vite de très bonnes tournées sans garantir la meilleure."
      }
    ],
    "etapes": [
      {
        "ancre": "chemin",
        "titre": "Le plus court chemin"
      },
      {
        "ancre": "astar",
        "titre": "Chercher malin : A*"
      },
      {
        "ancre": "tournee",
        "titre": "Trop de tournées"
      }
    ],
    "titresEtapes": {
      "chemin": "Le plus court chemin",
      "astar": "Chercher malin : A*",
      "tournee": "Trop de tournées"
    }
  },
  {
    "slug": "ia-classer",
    "titre": "Les IA qui classent",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI Tle",
      "EMC"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Qu'est-ce que l'apprentissage supervisé ? Qui fixe les catégories ?",
        "etape": "trier",
        "r": "La machine apprend à ranger des cas dans des catégories à partir d’exemples déjà triés, avec la bonne réponse. Ce sont des humains qui fixent les catégories à l’avance ; la machine apprend seulement à y ranger les cas."
      },
      {
        "q": "Pour un filtre anti-spam, qu'est-ce qu'un faux positif et un faux négatif, et pourquoi le seuil est-il un choix ?",
        "etape": "seuil",
        "r": "Un faux positif est un vrai courriel bloqué par erreur ; un faux négatif est un spam qui passe. Baisser l’une de ces erreurs fait monter l’autre, alors on choisit le seuil selon ce que coûte chaque erreur : perdre une convocation coûte plus cher que lire une publicité."
      },
      {
        "q": "Pourquoi retirer la colonne « genre » ne suffit-il pas à supprimer le biais d'une IA de tri des candidatures ?",
        "etape": "personnes",
        "r": "Parce qu’une autre colonne peut porter la même information. Par exemple, l’interruption de carrière concerne beaucoup plus souvent les mères que les pères : c’est une variable indirecte (un « proxy ») qui transmet le même biais."
      }
    ],
    "etapes": [
      {
        "ancre": "bayes",
        "titre": "Compter les mots"
      },
      {
        "ancre": "seuil",
        "titre": "Le seuil : quelle erreur préfères-tu ?"
      },
      {
        "ancre": "personnes",
        "titre": "Quand on classe des personnes"
      }
    ],
    "titresEtapes": {
      "trier": "Trier, c'est décider",
      "seuil": "Le seuil : quelle erreur préfères-tu ?",
      "personnes": "Quand on classe des personnes"
    }
  },
  {
    "slug": "ia-collective",
    "titre": "L’IA, fruit d’une intelligence collective",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "D'où viennent les textes qui ont servi à entraîner GPT-3 ?",
        "etape": "donnees",
        "r": "De pages web (un web filtré issu de Common Crawl), d’articles d’encyclopédie comme Wikipédia et de livres. Chaque morceau a été écrit par quelqu’un qui ne savait pas qu’il servirait à entraîner une IA, et les créateurs ont donné plus de poids aux sources jugées meilleures."
      },
      {
        "q": "Comment les mots recopiés dans reCAPTCHA servaient-ils à numériser des livres ?",
        "etape": "recaptcha",
        "r": "Un des deux mots était déjà connu : le taper juste prouvait qu’on était humain·e. La réponse pour l’autre mot, tiré d’un vieux livre que les logiciels n’avaient pas su lire, devenait alors un vote. Avec plusieurs votes concordants, le mot était déchiffré."
      },
      {
        "q": "Que fait le « second modèle » appris à partir des comparaisons de réponses, et que retient finalement l'IA ?",
        "etape": "preferer",
        "r": "Il apprend à donner un score à n’importe quelle réponse, à partir des comparaisons « celle-ci plutôt que celle-là ». L’IA est ensuite entraînée à produire des réponses à haut score : elle reprend les goûts du petit groupe qui a comparé, et aussi ses oublis."
      }
    ],
    "etapes": [
      {
        "ancre": "recaptcha",
        "titre": "Un mot pour un livre"
      },
      {
        "ancre": "annoter",
        "titre": "Étiqueter le monde"
      },
      {
        "ancre": "preferer",
        "titre": "Préférer une réponse"
      }
    ],
    "titresEtapes": {
      "donnees": "Des milliards de pages",
      "recaptcha": "Un mot pour un livre",
      "preferer": "Préférer une réponse"
    }
  },
  {
    "slug": "ia-creer",
    "titre": "Les IA qui créent",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Connaître certaines notions juridiques (licence, droit d’auteur, droit d’usage, valeur d’un bien)."
      }
    ],
    "questions": [
      {
        "q": "Comment un modèle de diffusion apprend-il, et comment fabrique-t-il ensuite une image ?",
        "etape": "bruit",
        "r": "Pour apprendre, on abîme ses exemples en leur ajoutant du bruit, un peu plus à chaque étape, et le modèle s’entraîne à deviner l’exemple d’origine. Pour créer, il part d’un bruit pur et l’enlève pas à pas, jusqu’à ce qu’une forme apparaisse."
      },
      {
        "q": "Comment la machine compose-t-elle une mélodie, et pourquoi recopie-t-elle des passages entiers ?",
        "etape": "musique",
        "r": "Elle tire au sort chaque note selon ce qu’elle a entendu après les deux notes précédentes : elle devine la suite, comme les IA qui écrivent. Elle ne connaît que trois comptines : avec si peu d’exemples, elle recopie des passages entiers."
      },
      {
        "q": "Quelles sont les deux questions de droit d'auteur que posent les IA qui créent ?",
        "etape": "auteur",
        "r": "À qui appartient ce qui sort de l’IA ? En général à personne, car la plupart des pays réservent le droit d’auteur aux créations humaines. Et a-t-on le droit d’entraîner une IA sur des œuvres sans l’accord de leurs auteurs ? Les tribunaux tranchent au cas par cas."
      }
    ],
    "etapes": [
      {
        "ancre": "bruit",
        "titre": "Du bruit à la forme"
      },
      {
        "ancre": "musique",
        "titre": "Composer une mélodie"
      },
      {
        "ancre": "auteur",
        "titre": "À qui appartient l'œuvre ?"
      }
    ],
    "titresEtapes": {
      "bruit": "Du bruit à la forme",
      "musique": "Composer une mélodie",
      "auteur": "À qui appartient l'œuvre ?"
    }
  },
  {
    "slug": "ia-decident",
    "titre": "Les IA qui décident pour nous",
    "duree": "1 h",
    "public": [
      "NSI Tle",
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Qu'est-ce qu'une explication « contrefactuelle » d'une décision ?",
        "etape": "score",
        "r": "C’est une explication qui dit à la personne ce qu’il aurait fallu changer pour obtenir l’autre décision, par exemple un revenu plus élevé pour obtenir le crédit, sans détailler tout le calcul. Limite : certains critères ne se changent pas, comme un incident de paiement passé."
      },
      {
        "q": "Pourquoi ne peut-on pas rendre un score juste pour deux groupes selon toutes les définitions à la fois ?",
        "etape": "equite",
        "r": "Parce que les deux groupes ne sont pas touchés au même taux (on parle de taux de base). On ne peut alors pas avoir à la fois la même fiabilité des signalements et le même taux de personnes signalées à tort. Choisir quelle définition respecter est une décision politique, pas technique."
      },
      {
        "q": "Comment un modèle de ciblage des contrôles peut-il confirmer sa propre idée ?",
        "etape": "controles",
        "r": "On ne trouve des erreurs que là où l’on contrôle. Un groupe plus contrôlé a donc plus d’erreurs trouvées, même s’il n’en commet pas plus ; le modèle le juge plus risqué et le contrôle encore plus. Des contrôles tirés au hasard permettent de mesurer la réalité."
      }
    ],
    "etapes": [
      {
        "ancre": "score",
        "titre": "Un score qui décide"
      },
      {
        "ancre": "equite",
        "titre": "Juste, mais selon quelle définition ?"
      },
      {
        "ancre": "controles",
        "titre": "Qui est contrôlé ?"
      }
    ],
    "titresEtapes": {
      "score": "Un score qui décide",
      "equite": "Juste, mais selon quelle définition ?",
      "controles": "Qui est contrôlé ?"
    }
  },
  {
    "slug": "ia-entendre",
    "titre": "Les IA qui entendent et parlent",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi un CD prend-il 44 100 mesures par seconde ?",
        "etape": "nombres",
        "r": "Il faut un peu plus de deux mesures par vibration. Avec 44 100 mesures par seconde, un CD capte les sons les plus aigus que l’oreille perçoit, vers 20 000 vibrations par seconde. Avec moins de mesures, on fabriquerait de faux sons graves : c’est le repliement."
      },
      {
        "q": "Qu'est-ce qu'un formant, et pourquoi permet-il de reconnaître une voyelle ?",
        "etape": "spectre",
        "r": "Ta bouche, ta langue et tes lèvres forment une caisse de résonance qui renforce certaines fréquences : ce sont les formants, des bandes sombres sur le spectrogramme. Chaque voyelle a ses formants à des hauteurs différentes, qu’elle soit dite par une voix grave ou aiguë."
      },
      {
        "q": "Pourquoi le reconnaisseur de voyelles se trompe-t-il avec une voix d'enfant ?",
        "etape": "reconnaitre",
        "r": "Parce que ses modèles ont été appris sur des voix d’hommes adultes : une machine reconnaît mieux les voix qui ressemblent à celles de son apprentissage. Avec des modèles tirés de voix variées, les erreurs disparaissent ici."
      }
    ],
    "etapes": [
      {
        "ancre": "nombres",
        "titre": "Le son en nombres"
      },
      {
        "ancre": "spectre",
        "titre": "Voir le son"
      },
      {
        "ancre": "reconnaitre",
        "titre": "Reconnaître une voyelle"
      }
    ],
    "titresEtapes": {
      "nombres": "Le son en nombres",
      "spectre": "Voir le son",
      "reconnaitre": "Reconnaître une voyelle"
    }
  },
  {
    "slug": "ia-jouent",
    "titre": "Les IA qui jouent",
    "duree": "1 h 30",
    "public": [
      "NSI 1re",
      "NSI Tle",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "nsit",
        "theme": "Structures de données",
        "intitule": "Identifier des situations nécessitant une structure de données arborescente."
      }
    ],
    "questions": [
      {
        "q": "Comment la méthode minimax choisit-elle un coup ?",
        "etape": "arbre",
        "r": "L’IA construit un arbre de tous les coups et de toutes les réponses possibles, jusqu’à la fin de la partie. Pessimiste, elle suppose que l’adversaire choisit toujours la réponse la pire pour elle, et prend le coup dont la pire suite est la meilleure."
      },
      {
        "q": "Comment MENACE, fait de boîtes d'allumettes, apprend-il à jouer au morpion ?",
        "etape": "apprendre",
        "r": "Personne ne lui explique la stratégie : il tire ses coups au hasard, mais pas tous avec la même chance. Un coup qui a mené à la victoire gagne des perles, un coup qui a mené à la défaite en perd : peu à peu, les bons coups deviennent les plus probables. C’est l’apprentissage par renforcement."
      },
      {
        "q": "Pourquoi jouer des centaines de parties au hasard aide-t-il à choisir un coup au go ?",
        "etape": "go",
        "r": "Une seule partie jouée au hasard ne veut rien dire, mais des centaines, si : après un bon coup, on gagne plus souvent, même quand la suite est jouée n’importe comment. C’est la méthode de Monte-Carlo, utile quand l’arbre des coups est bien trop grand."
      }
    ],
    "etapes": [
      {
        "ancre": "arbre",
        "titre": "L’arbre des coups"
      },
      {
        "ancre": "apprendre",
        "titre": "Apprendre en jouant"
      },
      {
        "ancre": "go",
        "titre": "Le go et le hasard"
      }
    ],
    "titresEtapes": {
      "arbre": "L’arbre des coups",
      "apprendre": "Apprendre en jouant",
      "go": "Le go et le hasard"
    }
  },
  {
    "slug": "ia-predire",
    "titre": "Les IA qui prédisent",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi faut-il prévoir la consommation d'électricité du lendemain ?",
        "etape": "consommation",
        "r": "Parce que l’électricité se stocke mal : à chaque instant, il faut en produire autant que tout le pays en consomme. Il faut donc deviner la consommation de demain, par exemple en tenant compte du jour de la semaine et de la température prévue."
      },
      {
        "q": "Les ventes de glaces et les coups de soleil varient ensemble : l'une cause-t-elle l'autre ?",
        "etape": "correlation",
        "r": "Non. Elles varient ensemble parce qu’une troisième cause, la chaleur, agit sur les deux : à température égale, le lien disparaît presque. L’une permet de prédire l’autre, mais interdire les glaces ne protégerait personne du soleil."
      },
      {
        "q": "Pourquoi un logiciel de police prédictive peut-il confirmer tout seul sa propre prévision ?",
        "etape": "police",
        "r": "La police enregistre surtout les délits là où elle patrouille. Si le logiciel l’envoie là où l’on a déjà enregistré des délits, elle en trouve d’autres au même endroit, et la prévision se confirme toute seule : c’est une boucle de rétroaction. Il prédit où ira la police, pas où auront lieu les délits."
      }
    ],
    "etapes": [
      {
        "ancre": "consommation",
        "titre": "Prévoir la consommation"
      },
      {
        "ancre": "correlation",
        "titre": "Prédire n’est pas expliquer"
      },
      {
        "ancre": "police",
        "titre": "Prédire les délits ?"
      }
    ],
    "titresEtapes": {
      "consommation": "Prévoir la consommation",
      "correlation": "Prédire n’est pas expliquer",
      "police": "Prédire les délits ?"
    }
  },
  {
    "slug": "ia-recommander",
    "titre": "Les IA qui recommandent",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Les réseaux sociaux",
        "intitule": "Décrire comment l’information présentée par les réseaux sociaux est conditionnée par le choix préalable de ses amis."
      }
    ],
    "questions": [
      {
        "q": "Qu'est-ce que le filtrage collaboratif, et pourquoi une vidéo toute neuve est-elle difficile à recommander ?",
        "etape": "voisins",
        "r": "Le système cherche les personnes qui ont noté comme toi, puis te propose ce qu’elles ont aimé, sans rien savoir du contenu. Il lui faut donc beaucoup de notes : une vidéo que personne n’a encore vue est impossible à recommander, c’est le « démarrage à froid »."
      },
      {
        "q": "Que cherche à faire monter un système de recommandation ?",
        "etape": "objectif",
        "r": "Un chiffre choisi par l’entreprise : clics, temps passé, partages. Ce qui se mesure facilement devient l’objectif, même si ce n’est pas forcément ce qui te fait du bien : une vidéo peut te retenir sans te faire plaisir."
      },
      {
        "q": "Selon plusieurs grandes études sur Facebook, qu'est-ce qui limite le plus la diversité de ce qu'on lit ?",
        "etape": "bulle",
        "r": "Nos propres choix, comme nos amis et nos clics, plus que l’algorithme. La part de l’algorithme et son effet sur nos opinions restent toutefois discutés, car ils sont difficiles à mesurer."
      }
    ],
    "etapes": [
      {
        "ancre": "voisins",
        "titre": "Les gens qui te ressemblent"
      },
      {
        "ancre": "objectif",
        "titre": "Ce qu'on optimise"
      },
      {
        "ancre": "bulle",
        "titre": "Une bulle autour de toi ?"
      }
    ],
    "titresEtapes": {
      "voisins": "Les gens qui te ressemblent",
      "objectif": "Ce qu'on optimise",
      "bulle": "Une bulle autour de toi ?"
    }
  },
  {
    "slug": "ia-surveiller",
    "titre": "Les IA qui surveillent",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi même un bon détecteur de fraude déclenche-t-il surtout des fausses alertes ?",
        "etape": "fraude",
        "r": "Parce que la fraude est très rare (environ un paiement par carte sur 3 400 en 2025), alors que les paiements honnêtes un peu inhabituels, comme un voyage ou un cadeau, sont très nombreux. Il faut donc regarder la part des alertes justes, pas le pourcentage de réussite global."
      },
      {
        "q": "Les caméras testées pendant les Jeux de Paris 2024 reconnaissaient-elles les visages ? Que repéraient-elles ?",
        "etape": "cameras",
        "r": "Non, la loi l’interdit. Elles repéraient huit types de situations fixés par décret, comme un objet abandonné, une foule trop dense, une personne dans une zone interdite ou un départ de feu, et envoyaient un signalement à une personne, qui décidait."
      },
      {
        "q": "Cite deux usages de l'IA interdits dans l'Union européenne depuis le 2 février 2025.",
        "etape": "interdits",
        "r": "Par exemple : noter des personnes selon leur comportement social quand cette note les pénalise ailleurs ; prédire un crime d’après le seul profil d’une personne ; deviner les émotions au travail ou à l’école ; ou, pour la police, identifier les gens à distance et en temps réel dans l’espace public, sauf exceptions strictes."
      }
    ],
    "etapes": [
      {
        "ancre": "fraude",
        "titre": "Repérer la fraude"
      },
      {
        "ancre": "cameras",
        "titre": "Des caméras qui signalent"
      },
      {
        "ancre": "interdits",
        "titre": "Ce que la loi interdit"
      }
    ],
    "titresEtapes": {
      "fraude": "Repérer la fraude",
      "cameras": "Des caméras qui signalent",
      "interdits": "Ce que la loi interdit"
    }
  },
  {
    "slug": "ia-texte",
    "titre": "Les IA qui écrivent",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "NSI Tle",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Comment un modèle de langage écrit-il sa réponse ?",
        "etape": "prediction",
        "r": "Il l’écrit un morceau après l’autre, en devinant à chaque fois le morceau le plus probable après ce qui précède, d’après ce qu’il a lu. Il ne vérifie pas que c’est vrai : il calcule ce qui est vraisemblable."
      },
      {
        "q": "Qu'est-ce qu'un token, et pourquoi un mot rare en compte-t-il plusieurs ?",
        "etape": "tokens",
        "r": "Un token est un petit morceau de texte numéroté : souvent un mot courant, ou un bout de mot rare. Le découpage est appris en fusionnant les morceaux voisins les plus fréquents : un mot rare, peu vu, n’a pas son propre token et se découpe en plusieurs."
      },
      {
        "q": "Que règle la température lors de la génération, et que se passe-t-il si elle est basse ou haute ?",
        "etape": "generation",
        "r": "La température règle la dose de hasard quand le modèle tire au sort le mot suivant. Basse, il prend presque toujours le mot le plus probable : il est prévisible et se répète. Haute, les mots rares ont leur chance : il est plus inventif, mais déraille plus facilement."
      }
    ],
    "etapes": [
      {
        "ancre": "prediction",
        "titre": "Deviner le mot suivant"
      },
      {
        "ancre": "tokens",
        "titre": "Découper le texte en tokens"
      },
      {
        "ancre": "attention",
        "titre": "L'attention"
      }
    ],
    "titresEtapes": {
      "prediction": "Deviner le mot suivant",
      "tokens": "Découper le texte en tokens",
      "generation": "Écrire : un peu de hasard"
    }
  },
  {
    "slug": "ia-trompe",
    "titre": "Les IA qu’on trompe exprès",
    "duree": "1 h 30",
    "public": [
      "NSI Tle",
      "BTS SIO",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Qu'est-ce qu'un exemple adverse, et pourquoi la perturbation n'est-elle pas du bruit au hasard ?",
        "etape": "pixels",
        "r": "Un exemple adverse est une image modifiée de façon presque invisible pour nous, mais que le modèle classe autrement, avec assurance. La perturbation est calculée : chaque pixel bouge un tout petit peu, mais tous dans la direction qui gêne le plus ce modèle-là. Additionnés sur tous les pixels, ces petits changements font basculer la décision."
      },
      {
        "q": "Pourquoi un modèle de langage ne peut-il pas distinguer à coup sûr ta question d'un ordre caché dans une page ?",
        "etape": "injection",
        "r": "Pour un modèle de langage, tout est du texte : ta question, la page qu'il lit et l'ordre caché dedans. Il n'a aucun moyen sûr de savoir lequel vient de toi : c'est l'injection d'instructions. Filtrer des mots ne suffit pas ; la vraie protection est de ne lui laisser aucune action sensible sans ta validation."
      },
      {
        "q": "Comment une porte dérobée s'installe-t-elle par empoisonnement des données d'entraînement ?",
        "etape": "empoisonnement",
        "r": "On glisse quelques exemples piégés dans les données d'entraînement, par exemple des croix marquées d'un petit carré mais étiquetées « rond ». Le modèle apprend que le carré veut dire « rond ». Il reste parfait sur les dessins normaux, donc personne ne voit rien, mais qui connaît le carré lui fait dire ce qu'il veut."
      }
    ],
    "etapes": [
      {
        "ancre": "pixels",
        "titre": "Quelques pixels"
      },
      {
        "ancre": "injection",
        "titre": "Des instructions cachées"
      },
      {
        "ancre": "defenses",
        "titre": "Se défendre"
      }
    ],
    "titresEtapes": {
      "pixels": "Quelques pixels",
      "injection": "Des instructions cachées",
      "empoisonnement": "Empoisonner l’apprentissage"
    }
  },
  {
    "slug": "ia-voir",
    "titre": "Les IA qui voient",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "La photographie numérique",
        "intitule": "Traiter par programme une image pour la transformer en agissant sur les trois composantes de ses pixels."
      }
    ],
    "questions": [
      {
        "q": "Combien de nombres contient une photo en couleur de 12 millions de pixels, et pourquoi ?",
        "etape": "pixels",
        "r": "36 millions de nombres : une photo en couleur a trois nombres par pixel, la quantité de rouge, de vert et de bleu. 12 millions de pixels × 3 = 36 millions."
      },
      {
        "q": "Qu'est-ce qu'une convolution, et pourquoi un même filtre détecte-t-il un bord partout dans l'image ?",
        "etape": "filtres",
        "r": "Une convolution fait glisser sur l'image une petite grille de 9 coefficients, le filtre, et calcule une somme pour chaque pixel. Selon les coefficients, on floute ou on fait ressortir les bords. Comme le même filtre est appliqué partout, un bord est détecté où qu'il soit, en haut comme en bas de l'image."
      },
      {
        "q": "D'où viennent en grande partie les écarts d'erreur des logiciels d'analyse de visages entre groupes de personnes ?",
        "etape": "visages",
        "r": "En grande partie des photos d'entraînement et de test, longtemps composées surtout de personnes à la peau claire (près de 80 % ou plus dans deux bases d'évaluation courantes en 2018). Le système marche alors moins bien pour les autres, par exemple les femmes à peau foncée."
      }
    ],
    "etapes": [
      {
        "ancre": "pixels",
        "titre": "Une image, ce sont des nombres"
      },
      {
        "ancre": "filtres",
        "titre": "Des filtres pour voir les bords"
      },
      {
        "ancre": "visages",
        "titre": "Quand l'image est un visage"
      }
    ],
    "titresEtapes": {
      "pixels": "Une image, ce sont des nombres",
      "filtres": "Des filtres pour voir les bords",
      "visages": "Quand l'image est un visage"
    }
  },
  {
    "slug": "libre",
    "titre": "Le logiciel libre et les communs numériques",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "NSI 1re",
      "BTS SIO",
      "EMC"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Connaître certaines notions juridiques (licence, droit d’auteur, droit d’usage, valeur d’un bien)."
      },
      {
        "prog": "snt",
        "theme": "Localisation, cartographie et mobilité",
        "intitule": "Contribuer à OpenStreetMap de façon collaborative."
      },
      {
        "prog": "nsi1",
        "theme": "Architectures matérielles et systèmes d’exploitation",
        "intitule": "Identifier les fonctions d’un système d’exploitation."
      },
      {
        "prog": "nsi1",
        "theme": "Histoire de l’informatique",
        "intitule": "Situer dans le temps les principaux événements de l’histoire de l’informatique et leurs protagonistes."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n° 1 – Support et mise à disposition de services informatiques",
        "intitule": "Gérer le patrimoine informatique"
      }
    ],
    "questions": [
      {
        "q": "Une appli gratuite est-elle forcément un logiciel libre ? Et un logiciel libre est-il forcément gratuit ?",
        "etape": "libertes",
        "r": "Non dans les deux cas. Un logiciel est libre s'il donne quatre libertés : l'utiliser, l'étudier et l'adapter, le redistribuer, partager ses modifications. Une appli gratuite au code fermé n'en donne presque aucune. À l'inverse, la GPL permet de faire payer les copies : « libre » parle de liberté, pas de prix."
      },
      {
        "q": "Tu modifies un programme sous licence GPL et tu distribues ta version. Peux-tu garder ton code secret ? Et s'il était sous licence MIT ?",
        "etape": "licences",
        "r": "Avec la GPL, non : une version modifiée qu'on distribue doit rester sous GPL, avec son code source ; c'est le copyleft. Avec la licence MIT, permissive, oui : il suffit de garder la mention de l'auteur d'origine et le texte de la licence."
      },
      {
        "q": "Pourquoi une petite bibliothèque comme xz a-t-elle pu mettre en danger des serveurs du monde entier ?",
        "etape": "fragile",
        "r": "Parce que d'autres logiciels en dépendent, souvent sans le savoir : des distributions font charger à sshd la bibliothèque libsystemd, qui dépend de liblzma, la bibliothèque de xz. Tenue presque seule par un bénévole, elle a reçu en 2024 une porte dérobée d'un contributeur devenu de confiance, découverte de justesse par Andres Freund."
      }
    ],
    "etapes": [
      {
        "ancre": "libertes",
        "titre": "Quatre libertés, deux mouvements"
      },
      {
        "ancre": "licences",
        "titre": "Les licences : ce que tu as le droit de faire"
      },
      {
        "ancre": "fragile",
        "titre": "Qui paie ? La brique qui tient tout"
      }
    ],
    "titresEtapes": {
      "fragile": "Qui paie ? La brique qui tient tout",
      "libertes": "Quatre libertés, deux mouvements",
      "licences": "Les licences : ce que tu as le droit de faire"
    }
  },
  {
    "slug": "linux",
    "titre": "Linux : fichiers, droits, comptes et SSH",
    "duree": "2 × 1 h",
    "public": [
      "NSI 1re",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "nsi1",
        "theme": "Architectures matérielles et systèmes d’exploitation",
        "intitule": "Utiliser les commandes de base en ligne de commande."
      },
      {
        "prog": "nsi1",
        "theme": "Architectures matérielles et systèmes d’exploitation",
        "intitule": "Gérer les droits et permissions d’accès aux fichiers."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc de compétences n°3 - Cybersécurité des services informatiques",
        "intitule": "Sécuriser les équipements et les usages des utilisateurs"
      }
    ],
    "questions": [
      {
        "q": "Quelle différence entre un chemin absolu et un chemin relatif ?",
        "etape": "chemins",
        "r": "Un chemin absolu part de la racine : il commence par / et marche d'où que tu sois. Un chemin relatif part du dossier courant, sans / au début : il est tout aussi exact, mais son sens dépend de l'endroit où tu te trouves."
      },
      {
        "q": "Comment s'écrit rwxr-x--- en octal, et pourquoi ?",
        "etape": "droits",
        "r": "750. Chaque lettre a une valeur : r vaut 4, w vaut 2, x vaut 1, et on additionne pour chaque catégorie. Propriétaire rwx = 4 + 2 + 1 = 7 ; groupe r-x = 4 + 1 = 5 ; autres --- = 0."
      },
      {
        "q": "Pourquoi un propriétaire qui n'a que r-- ne peut-il pas modifier son propre fichier, même si son groupe a rw- ?",
        "etape": "qui-peut",
        "r": "Le noyau regarde une seule catégorie : propriétaire, sinon groupe, sinon les autres. Il s'arrête à la première qui correspond et ne cumule pas. Le propriétaire n'a donc que r--, sans w. Il peut en revanche changer les droits avec chmod : la propriété permet de changer les règles, pas de les ignorer."
      }
    ],
    "etapes": [
      {
        "ancre": "chemins",
        "titre": "Se déplacer : chemins absolus et relatifs"
      },
      {
        "ancre": "droits",
        "titre": "Les droits et leurs écritures"
      },
      {
        "ancre": "root-sudo",
        "titre": "root et sudo : administrer sans tout risquer"
      }
    ],
    "titresEtapes": {
      "chemins": "Se déplacer : chemins absolus et relatifs",
      "droits": "Les droits et leurs écritures",
      "qui-peut": "Qui peut faire quoi ?"
    }
  },
  {
    "slug": "machine-pense",
    "titre": "Une machine peut-elle penser ?",
    "duree": "1 h",
    "public": [
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi Turing remplace-t-il la question « les machines peuvent-elles penser ? » par un jeu ?",
        "etape": "imitation",
        "r": "Parce que les mots « machine » et « penser » sont trop flous. Avec le jeu de l'imitation, plus besoin de définir « penser » : on observe un comportement. Une machine peut-elle tromper un interrogateur dans une conversation écrite ? Réussir le jeu montre une bonne imitation, pas une pensée."
      },
      {
        "q": "Comment ELIZA fabrique-t-il ses réponses ?",
        "etape": "eliza",
        "r": "ELIZA ne comprend rien : il repère un mot-clé (« mère », « je suis »), retourne la phrase (« je » devient « tu ») et la glisse dans une phrase à trous. S'il ne reconnaît rien, il relance avec une phrase passe-partout. Le sens, c'est nous qui le prêtons à ses réponses."
      },
      {
        "q": "Que veut montrer John Searle avec la chambre chinoise ?",
        "etape": "chambre",
        "r": "Que manipuler des symboles selon des règles, sans accès à leur sens, ne serait pas comprendre : on peut répondre parfaitement en chinois en comparant des formes, sans comprendre un mot. Pour Searle, c'est ce que fait un ordinateur. Beaucoup de philosophes contestent l'argument, et la question reste ouverte."
      }
    ],
    "etapes": [
      {
        "ancre": "imitation",
        "titre": "Le jeu de l’imitation"
      },
      {
        "ancre": "eliza",
        "titre": "L’illusion d’ELIZA"
      },
      {
        "ancre": "chambre",
        "titre": "La chambre chinoise"
      }
    ],
    "titresEtapes": {
      "imitation": "Le jeu de l’imitation",
      "eliza": "L’illusion d’ELIZA",
      "chambre": "La chambre chinoise"
    }
  },
  {
    "slug": "materialite",
    "titre": "La matérialité du numérique",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Les données structurées et leur traitement",
        "intitule": "Identifier les principales causes de la consommation énergétique des centres de données ainsi que leur ordre de grandeur."
      },
      {
        "prog": "snt",
        "theme": "Internet",
        "intitule": "Caractériser quelques types de réseaux physiques : obsolètes ou actuels, rapides ou lents, filaires ou non."
      }
    ],
    "questions": [
      {
        "q": "Par où passe un message envoyé de Paris à Lagos ?",
        "etape": "cables",
        "r": "Pas par l'espace : il file dans des fibres optiques, sous les routes, puis dans des câbles posés au fond de la mer. Les satellites ne font qu'une toute petite part de la capacité (0,37 % de la capacité internationale des États-Unis)."
      },
      {
        "q": "Selon l'ADEME, quelle part de l'empreinte carbone d'un smartphone vient de sa fabrication ?",
        "etape": "telephone",
        "r": "99 % selon l'ADEME : presque toute l'empreinte carbone d'un smartphone vient de sa fabrication (extraire les métaux, graver les puces, assembler, transporter), avant même qu'on l'allume."
      },
      {
        "q": "Pourquoi les chiffres publiés sur le coût d'une requête varient-ils de 1 à plus de 100 ?",
        "etape": "combien",
        "r": "Parce que chacun ne compte pas la même chose. Les chiffres changent selon le périmètre (serveur seul ou aussi réseau, écran, fabrication), l'année, l'électricité utilisée, la tâche et qui publie. Avant de croire un chiffre, on se demande : qui le publie, en quelle année, et qu'est-ce qui est compté ?"
      }
    ],
    "etapes": [
      {
        "ancre": "cables",
        "titre": "Où passe ton message ?"
      },
      {
        "ancre": "centres",
        "titre": "L'usine à calcul"
      },
      {
        "ancre": "combien",
        "titre": "Une requête, combien ?"
      }
    ],
    "titresEtapes": {
      "cables": "Où passe ton message ?",
      "telephone": "Ce que pèse un téléphone avant d'être allumé",
      "combien": "Une requête, combien ?"
    }
  },
  {
    "slug": "objectifs-mal-poses",
    "titre": "Les objectifs mal posés",
    "duree": "1 h",
    "public": [
      "NSI Tle",
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi un objectif mal posé devient-il plus dangereux quand la machine est plus rapide et plus capable ?",
        "etape": "souhait",
        "r": "Une machine ne devine pas nos intentions : elle suit exactement la consigne, qui oublie toujours quelque chose. Une machine faible montre vite l'écart et on le corrige. Plus elle est rapide et capable, plus elle peut aller loin dans la mauvaise direction avant qu'on s'en aperçoive."
      },
      {
        "q": "Que devient un indicateur quand on se met à le récompenser ?",
        "etape": "mesure",
        "r": "Il cesse d'être une bonne mesure : on apprend à le faire monter par des moyens qui n'améliorent pas, voire abîment, ce qu'il devait mesurer. Exemple : à Hanoï en 1902, une prime par queue de rat a poussé des habitant·es à élever des rats."
      },
      {
        "q": "Le bateau « triche »-t-il vraiment ? D'où vient le problème ?",
        "etape": "bateau",
        "r": "Non, pas au sens humain : il n'a aucune intention et ne sait pas ce qu'est une course. Il cherche ce qui rapporte le plus de points ; récompensé pour chaque cible, il fait des allers-retours au lieu de finir. Le problème vient de la récompense mal choisie, pas de la machine."
      }
    ],
    "etapes": [
      {
        "ancre": "trombones",
        "titre": "Le maximiseur de trombones"
      },
      {
        "ancre": "mesure",
        "titre": "Quand la mesure devient un objectif"
      },
      {
        "ancre": "bateau",
        "titre": "Des IA qui trichent ?"
      }
    ],
    "titresEtapes": {
      "souhait": "Un souhait exaucé à la lettre",
      "mesure": "Quand la mesure devient un objectif",
      "bateau": "Des IA qui trichent ?"
    }
  },
  {
    "slug": "ondes",
    "titre": "Les ondes : Wi-Fi, 4G, 5G",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Internet",
        "intitule": "Caractériser quelques types de réseaux physiques : obsolètes ou actuels, rapides ou lents, filaires ou non."
      },
      {
        "prog": "snt",
        "theme": "Localisation, cartographie et mobilité",
        "intitule": "Régler les paramètres de confidentialité d’un téléphone pour partager ou non sa position."
      }
    ],
    "questions": [
      {
        "q": "Pourquoi ton Wi-Fi ralentit-il quand beaucoup d'appareils l'utilisent en même temps ?",
        "etape": "ecouter",
        "r": "Sur un même canal, une seule radio peut parler à la fois. Chaque appareil écoute avant d'émettre et tire au hasard un temps d'attente ; s'il y a collision, il recommence avec une attente plus longue. Le temps de parole se partage : avec dix appareils actifs, chacun n'en a qu'environ un dixième, et les collisions en font perdre encore un peu."
      },
      {
        "q": "Pourquoi la 64-QAM donne-t-elle plus de débit que la 4-QAM, et pourquoi ne l'utilise-t-on pas tout le temps ?",
        "etape": "modulation",
        "r": "Avec 64 points, chaque symbole porte 6 bits au lieu de 2. Mais les points sont plus serrés : le bruit qui brouille le signal pousse plus facilement un point reçu vers son voisin, et le récepteur se trompe. On n'utilise donc les grilles denses que quand le signal est bon, par exemple près de la box."
      },
      {
        "q": "Ton GPS est coupé. Ton opérateur sait-il quand même où tu te trouves ?",
        "etape": "position",
        "r": "Oui, approximativement : pour t'acheminer appels et messages, le réseau sait à quelle antenne ton téléphone est accroché. La précision va de quelques centaines de mètres en ville à plusieurs kilomètres à la campagne. La loi limite l'usage de ces données à l'acheminement, sauf consentement, appel d'urgence ou obligations de conservation. Le mode avion coupe cette connexion."
      }
    ],
    "etapes": [
      {
        "ancre": "modulation",
        "titre": "Mettre des bits sur une onde"
      },
      {
        "ancre": "canaux",
        "titre": "Partager l'air : bandes et canaux"
      },
      {
        "ancre": "ecouter",
        "titre": "Écouter avant de parler"
      },
      {
        "ancre": "cellules",
        "titre": "Le réseau mobile : cellules et antennes"
      },
      {
        "ancre": "position",
        "titre": "Ce que le réseau sait de ta position"
      }
    ],
    "titresEtapes": {
      "ecouter": "Écouter avant de parler",
      "modulation": "Mettre des bits sur une onde",
      "position": "Ce que le réseau sait de ta position"
    }
  },
  {
    "slug": "ordinateur",
    "titre": "Comment marche un ordinateur",
    "duree": "2 × 1 h",
    "public": [
      "collège (cycle 4)",
      "SNT (2de)",
      "NSI 1re"
    ],
    "programme": [
      {
        "prog": "nsi1",
        "theme": "Représentation des données : types et valeurs de base",
        "intitule": "Dresser la table d’une expression booléenne."
      },
      {
        "prog": "nsi1",
        "theme": "Architectures matérielles et systèmes d’exploitation",
        "intitule": "Distinguer les rôles et les caractéristiques des différents constituants d’une machine."
      },
      {
        "prog": "nsi1",
        "theme": "Architectures matérielles et systèmes d’exploitation",
        "intitule": "Dérouler l’exécution d’une séquence d’instructions simples du type langage machine."
      }
    ],
    "questions": [
      {
        "q": "Combien de valeurs différentes un octet peut-il prendre ?",
        "etape": "binaire",
        "r": "256 valeurs, de 0 à 255 : un octet regroupe 8 bits, et chaque bit peut valoir 0 ou 1."
      },
      {
        "q": "Quand la sortie d'un OU exclusif est-elle allumée, et à quoi va-t-il servir ?",
        "etape": "portes",
        "r": "La sortie du OU exclusif est allumée quand une seule des deux entrées est allumée (pas les deux). On s'en servira pour additionner."
      },
      {
        "q": "Que fait le processeur en boucle, et à quoi sert le compteur de programme ?",
        "etape": "processeur",
        "r": "Il répète sans fin la même boucle : chercher une instruction en mémoire, la décoder, l'exécuter, puis passer à la suivante, des milliards de fois par seconde. Le compteur de programme indique la case de la mémoire où se trouve la prochaine instruction à lire."
      }
    ],
    "etapes": [
      {
        "ancre": "portes",
        "titre": "Les portes logiques"
      },
      {
        "ancre": "calcul",
        "titre": "Calculer : l'additionneur"
      },
      {
        "ancre": "processeur",
        "titre": "Le processeur : chercher, décoder, exécuter"
      }
    ],
    "titresEtapes": {
      "binaire": "Tout est nombre",
      "portes": "Les portes logiques",
      "processeur": "Le processeur : chercher, décoder, exécuter"
    }
  },
  {
    "slug": "pagerank",
    "titre": "PageRank : les liens comme des votes",
    "duree": "1 h 30",
    "public": [
      "SNT (2de)",
      "NSI Tle",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Mener une analyse critique des résultats fournis par un moteur de recherche."
      },
      {
        "prog": "nsit",
        "theme": "Structures de données",
        "intitule": "Modéliser des situations sous forme de graphes."
      }
    ],
    "questions": [
      {
        "q": "Pourquoi, dans PageRank, un lien venant d'une page importante compte-t-il davantage ?",
        "etape": "voix",
        "r": "Parce qu'un lien est une recommandation, et que chaque page partage son importance entre ses liens sortants. Être cité par une page elle-même très citée rapporte donc beaucoup ; être cité par une page peu citée, ou qui met cent liens, rapporte peu. Une page est importante quand des pages importantes la citent."
      },
      {
        "q": "Que représente le PageRank d'une page pour le surfeur aléatoire ?",
        "etape": "surfeur",
        "r": "La part du temps qu'un internaute imaginaire, qui clique au hasard de lien en lien, passe sur cette page, autrement dit la probabilité de l'y trouver. De temps en temps, il repart d'une page au hasard pour ne pas rester coincé. C'est un modèle, pas un vrai internaute."
      },
      {
        "q": "Qu'est-ce qu'une ferme de liens, et comment les moteurs y répondent-ils ?",
        "etape": "ferme",
        "r": "C'est un réseau de pages créées seulement pour se citer entre elles ou pointer vers un site à promouvoir, pour le faire grimper. Les moteurs répondent par des règles (acheter des liens pour grimper est interdit), par la détection, et par des calculs qui partent de sites jugés fiables, comme TrustRank."
      }
    ],
    "etapes": [
      {
        "ancre": "voix",
        "titre": "Un lien, une voix ?"
      },
      {
        "ancre": "surfeur",
        "titre": "Le surfeur aléatoire"
      },
      {
        "ancre": "ferme",
        "titre": "Les fermes de liens"
      }
    ],
    "titresEtapes": {
      "voix": "Un lien, une voix ?",
      "surfeur": "Le surfeur aléatoire",
      "ferme": "Les fermes de liens"
    }
  },
  {
    "slug": "regards-ailleurs",
    "titre": "Des regards venus d’ailleurs",
    "duree": "1 h",
    "public": [
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Selon l'éthique ubuntu, pourquoi une décision automatisée ne touche-t-elle pas seulement une personne isolée ?",
        "etape": "ubuntu",
        "r": "Pour l'ubuntu, on devient une personne à travers ses relations avec les autres. Une décision automatisée peut donc abîmer des liens : classer quelqu'un « à risque » touche aussi sa famille, son entourage, sa communauté. La question devient : ce système renforce-t-il ou défait-il les relations entre les gens ?"
      },
      {
        "q": "Quelle différence entre les principes FAIR et les principes CARE pour partager des données ?",
        "etape": "donnees",
        "r": "Les principes FAIR portent sur les données : trouvables, accessibles, interopérables, réutilisables ; ils poussent à l'ouverture. Les principes CARE, élaborés par des réseaux autochtones, rappellent qu'il y a des personnes derrière : bénéfice collectif, autorité de contrôle, responsabilité, éthique. On peut faire les deux : « Be FAIR and CARE »."
      },
      {
        "q": "Pourquoi Kate Crawford décrit-elle l'IA comme une technique d'« extraction » ?",
        "etape": "extraction",
        "r": "Parce que l'IA, présentée comme immatérielle, prend en réalité des ressources : des minerais tirés de la terre, du travail mal payé de travailleur·ses de l'information, et des données prises dans chacune de nos actions et expressions."
      }
    ],
    "etapes": [
      {
        "ancre": "ubuntu",
        "titre": "Je suis parce que nous sommes"
      },
      {
        "ancre": "donnees",
        "titre": "À qui sont les données ?"
      },
      {
        "ancre": "extraction",
        "titre": "Ce que l’IA prend"
      }
    ],
    "titresEtapes": {
      "ubuntu": "Je suis parce que nous sommes",
      "donnees": "À qui sont les données ?",
      "extraction": "Ce que l’IA prend"
    }
  },
  {
    "slug": "sagesse-des-foules",
    "titre": "La sagesse des foules",
    "duree": "1 h",
    "public": [
      "collège (cycle 4)",
      "SNT (2de)",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi la moyenne des estimations se rapproche-t-elle du vrai poids du bœuf ?",
        "etape": "boeuf",
        "r": "Chaque estimation mêle un peu de vérité et une erreur personnelle. Si les erreurs partent dans tous les sens, celles vers le haut compensent celles vers le bas. Plus il y a d'estimations, meilleure est la compensation : la moyenne finit plus près du vrai poids que presque tous les individus."
      },
      {
        "q": "Pourquoi une erreur commune à tout le monde ne se compense-t-elle pas ?",
        "etape": "erreur-commune",
        "r": "La moyenne n'efface que les erreurs personnelles, indépendantes, qui partent dans tous les sens. Une erreur que tout le monde partage, comme une même rumeur, pousse tout le monde dans la même direction : elle s'ajoute au lieu de s'annuler. Elle reste entière, même avec des centaines de personnes."
      },
      {
        "q": "Qu'est-ce qu'une cascade informationnelle, et pourquoi fait-elle perdre des informations ?",
        "etape": "cascade",
        "r": "C'est quand chacun·e suit les réponses précédentes plutôt que son propre indice : la file se met à se copier. L'indice personnel de chacun·e est alors perdu pour tout le monde. La cascade peut ainsi emporter toute la file dans la mauvaise direction à cause des toutes premières réponses."
      }
    ],
    "etapes": [
      {
        "ancre": "boeuf",
        "titre": "Le bœuf de Galton"
      },
      {
        "ancre": "jury",
        "titre": "Le jury de Condorcet"
      },
      {
        "ancre": "cascade",
        "titre": "Quand on se copie"
      }
    ],
    "titresEtapes": {
      "boeuf": "Le bœuf de Galton",
      "erreur-commune": "Une erreur partagée",
      "cascade": "Quand on se copie"
    }
  },
  {
    "slug": "savoirs",
    "titre": "Savoirs : à qui appartient la connaissance ?",
    "duree": "2 × 1 h",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Connaître certaines notions juridiques (licence, droit d’auteur, droit d’usage, valeur d’un bien)."
      }
    ],
    "questions": [
      {
        "q": "Qu'est-ce que l'accès ouvert, et quelles sont les deux grandes façons de le pratiquer ?",
        "etape": "qui-paie",
        "r": "L'accès ouvert, c'est mettre les articles scientifiques en ligne gratuitement, pour tout le monde. Deux grandes façons : déposer son article dans une archive ouverte (voie verte), ou publier dans une revue elle-même gratuite à lire (voie dorée). Gratuit à lire ne veut pas dire gratuit à publier."
      },
      {
        "q": "Que permet à une chercheuse l'article 30 de la loi pour une République numérique (2016) ?",
        "etape": "deposer",
        "r": "Si sa recherche est financée au moins pour moitié par l'argent public, elle a le droit de mettre en libre accès la version acceptée de son article, même après avoir signé avec un éditeur : au plus tard 6 mois après la publication (sciences, techniques, médecine) ou 12 mois (sciences humaines et sociales). C'est un droit, pas une obligation."
      },
      {
        "q": "Pourquoi le modèle « diamant » compte-t-il pour les chercheur·ses des pays du Sud ?",
        "etape": "sud",
        "r": "Avec la voie dorée, lire est gratuit mais publier coûte : environ 2 400 € par article en moyenne en Europe (2024). Ces frais risquent de créer un nouveau mur pour les pays du Sud. Le modèle diamant, très présent en Amérique latine, ne fait payer ni la lecture ni la publication."
      }
    ],
    "etapes": [
      {
        "ancre": "voyage",
        "titre": "Le voyage d'un article"
      },
      {
        "ancre": "qui-paie",
        "titre": "Payer pour lire, payer pour publier"
      },
      {
        "ancre": "sci-hub",
        "titre": "Sci-Hub et Alexandra Elbakyan"
      }
    ],
    "titresEtapes": {
      "qui-paie": "Payer pour lire, payer pour publier",
      "deposer": "Le droit de déposer ses articles",
      "sud": "Le savoir vu du Sud"
    }
  },
  {
    "slug": "se-proteger",
    "titre": "Se protéger : mots de passe, hameçonnage, chiffrement, mises à jour",
    "duree": "2 × 1 h",
    "public": [
      "collège (cycle 4)",
      "SNT (2de)",
      "NSI Tle",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Le Web",
        "intitule": "Sécuriser sa navigation en ligne et analyser les pages et fichiers."
      },
      {
        "prog": "nsit",
        "theme": "Architectures matérielles, systèmes d’exploitation et réseaux",
        "intitule": "Décrire les principes de chiffrement symétrique (clef partagée) et asymétrique (avec clef privée/clef publique)."
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc de compétences n°3 - Cybersécurité des services informatiques",
        "intitule": "Sécuriser les équipements et les usages des utilisateurs"
      }
    ],
    "questions": [
      {
        "q": "Qu'est-ce qui rend un mot de passe fort : la complexité ou la longueur ?",
        "etape": "mot-de-passe",
        "r": "La longueur, et surtout le hasard. Un bon mot de passe est long et imprévisible, pas compliqué : une phrase de mots tirés au hasard se retient mieux et se devine moins bien que « P@ssw0rd! », dont les substitutions sont les premières testées par les attaquants."
      },
      {
        "q": "Pourquoi réutiliser un mot de passe est-il dangereux, et que change la double authentification ?",
        "etape": "comptes",
        "r": "Les bases de données fuient, puis des robots essaient les mêmes identifiants sur d'autres sites : un mot de passe réutilisé ouvre donc plusieurs comptes. La double authentification ajoute une deuxième preuve, si bien qu'un mot de passe volé ne suffit plus."
      },
      {
        "q": "Quelle différence entre le chiffrement symétrique et le chiffrement à clé publique ?",
        "etape": "cle-publique",
        "r": "En chiffrement symétrique (comme AES), la même clé chiffre et déchiffre. En chiffrement à clé publique, une clé publique chiffre et seule la clé privée déchiffre. En pratique, on combine les deux : la clé publique sert à convenir d'une clé symétrique, plus rapide."
      }
    ],
    "etapes": [
      {
        "ancre": "mot-de-passe",
        "titre": "Ton mot de passe"
      },
      {
        "ancre": "arnaques",
        "titre": "Hameçonnage et arnaques"
      },
      {
        "ancre": "cle-publique",
        "titre": "La clé publique : un secret partagé en public"
      }
    ],
    "titresEtapes": {
      "mot-de-passe": "Ton mot de passe",
      "comptes": "Tes comptes : quand les mots de passe fuient",
      "cle-publique": "La clé publique : un secret partagé en public"
    }
  },
  {
    "slug": "sous-reseaux",
    "titre": "Découper un réseau en sous-réseaux",
    "duree": "1 h 30",
    "public": [
      "NSI 1re",
      "BTS SIO"
    ],
    "programme": [
      {
        "prog": "bts-sio",
        "theme": "Bloc n°6 – Mathématiques pour l’informatique",
        "intitule": "Comprendre et résoudre les problèmes mathématiques élémentaires auxquels une personne informaticienne est couramment confrontée (calcul binaire, masque de réseau, opérateurs logiques…)"
      },
      {
        "prog": "bts-sio",
        "theme": "Bloc n° 2 – Option « Solutions d’infrastructure, systèmes et réseaux »",
        "intitule": "Concevoir une solution d’infrastructure réseau"
      }
    ],
    "questions": [
      {
        "q": "Combien de sous-réseaux obtient-on en empruntant k bits à la partie machine ?",
        "etape": "parts-egales",
        "r": "2 puissance k sous-réseaux : chaque bit emprunté double le nombre de sous-réseaux et divise leur taille par deux. Avec 2 bits empruntés à un /24, on obtient 4 sous-réseaux /26."
      },
      {
        "q": "Pour un plan d'adressage VLSM, dans quel ordre traite-t-on les besoins, et comment choisit-on la taille de chaque bloc ?",
        "etape": "vlsm",
        "r": "On trie les besoins du plus grand au plus petit, comme pour ranger une valise. Pour chacun, on prend le plus petit bloc qui suffit, en comptant les appareils à venir : avec h bits de machine, il faut 2 puissance h, moins 2, au moins égal au nombre de machines. Puis on le pose au premier endroit libre bien aligné."
      },
      {
        "q": "Avec un préfixe /56 attribué par le fournisseur, combien de réseaux locaux /64 peut-on créer, et pourquoi ?",
        "etape": "ipv6",
        "r": "256 réseaux locaux. Entre /56 et /64, il reste 64 − 56 = 8 bits pour numéroter les réseaux locaux, et 2 puissance 8 = 256. En IPv6, chaque réseau local reçoit un /64."
      }
    ],
    "etapes": [
      {
        "ancre": "parts-egales",
        "titre": "Couper en parts égales"
      },
      {
        "ancre": "vlsm",
        "titre": "Des parts à la bonne taille"
      },
      {
        "ancre": "exercices",
        "titre": "Exercices corrigés"
      }
    ],
    "titresEtapes": {
      "parts-egales": "Couper en parts égales",
      "vlsm": "Des parts à la bonne taille",
      "ipv6": "Et en IPv6 ?"
    }
  },
  {
    "slug": "surveillance-vie-privee",
    "titre": "Surveillance et vie privée",
    "duree": "1 h",
    "public": [
      "SNT (2de)",
      "EMC",
      "culture générale"
    ],
    "programme": [
      {
        "prog": "snt",
        "theme": "Les données structurées et leur traitement",
        "intitule": "Définir une donnée personnelle."
      }
    ],
    "questions": [
      {
        "q": "Dans le panoptique, pourquoi une tour opaque suffit-elle à changer les comportements ?",
        "etape": "panoptique",
        "r": "Parce que les détenu·es ne peuvent pas savoir s'ils sont observés : ils se comportent donc comme s'ils l'étaient toujours. Plus besoin de regarder tout le monde, la possibilité d'être vu·e suffit à changer les comportements."
      },
      {
        "q": "Pourquoi retirer le nom d'un fichier ne le rend-il pas anonyme ?",
        "etape": "unique",
        "r": "Parce que quelques informations banales, combinées (quartier, sexe, date de naissance), suffisent souvent à désigner une seule personne, qu'on retrouve en croisant avec un autre fichier. Par exemple, code postal, sexe et date de naissance rendaient probablement uniques 87 % des habitant·es des États-Unis. On parle de données « pseudonymisées »."
      },
      {
        "q": "Que peut-on déduire d'un journal d'appels qui ne contient aucun mot de conversation ?",
        "etape": "metadonnees",
        "r": "Beaucoup : qui appelle qui, quand et combien de temps révèle des relations, des habitudes et parfois la santé. Des appels à un service de cardiologie, à une pharmacie et à l'assistance d'un moniteur cardiaque laissent deviner un problème cardiaque, sans écouter une seule conversation."
      }
    ],
    "etapes": [
      {
        "ancre": "panoptique",
        "titre": "Le panoptique"
      },
      {
        "ancre": "unique",
        "titre": "Unique dans la foule"
      },
      {
        "ancre": "metadonnees",
        "titre": "Rien que des métadonnées"
      }
    ],
    "titresEtapes": {
      "panoptique": "Le panoptique",
      "unique": "Unique dans la foule",
      "metadonnees": "Rien que des métadonnées"
    }
  },
  {
    "slug": "technique-neutre",
    "titre": "La technique est-elle neutre ?",
    "duree": "1 h 30",
    "public": [
      "EMC",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Que veut dire Kranzberg quand il écrit que la technique n'est « ni bonne ni mauvaise », mais « pas neutre non plus » ?",
        "etape": "kranzberg",
        "r": "Une technique n'a pas de morale en elle-même, mais elle n'est pas indifférente : elle a des effets imprévus, surtout à grande échelle, qui changent selon le pays, le moment et les personnes. Interdire le DDT n'avait pas le même sens dans un pays riche et dans un pays frappé par le paludisme."
      },
      {
        "q": "Selon Lessig, en quoi le code agit-il autrement que la loi ?",
        "etape": "code",
        "r": "La loi punit après coup ; le code, lui, rend une action possible ou impossible, avant même qu'on y pense. Ceux qui écrivent les logiciels fixent donc, en partie, les règles d'internet, et un réglage peut changer par une mise à jour, souvent sans débat public."
      },
      {
        "q": "Qu'est-ce que le dilemme de Collingridge ?",
        "etape": "collingridge",
        "r": "Quand une technique est nouvelle, la changer est facile, mais on ne connaît pas encore ses effets ; quand on les connaît, elle est partout et la changer est devenu coûteux, difficile et long. Collingridge propose de repérer ses dégâts tôt et de garder la capacité de la changer."
      }
    ],
    "etapes": [
      {
        "ancre": "artefacts",
        "titre": "Les objets font-ils de la politique ?"
      },
      {
        "ancre": "code",
        "titre": "Le code est la loi"
      },
      {
        "ancre": "jevons",
        "titre": "Plus efficace, plus consommé"
      }
    ],
    "titresEtapes": {
      "kranzberg": "Ni bonne, ni mauvaise, ni neutre",
      "code": "Le code est la loi",
      "collingridge": "Trop tôt pour savoir, trop tard pour changer"
    }
  }
];

export const ficheProf = (slug: string) => FICHES_PROFS.find((f) => f.slug === slug);
export const programme = (id: string) => PROGRAMMES.find((p) => p.id === id);
