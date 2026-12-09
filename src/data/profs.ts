// Fiches « pour les profs » : durée, public, points des programmes officiels
// (SNT, NSI, BTS SIO) traités par chaque module, questions pour la classe.
// Dossier de recherche : docs/sources/profs.md. Les intitulés sont recopiés des
// textes officiels ; les durées sont des estimations, pas des mesures en classe.
// Fichier généré une fois puis maintenu à la main.

export const VERIFIE = '2026-12-09';

export interface Programme { id: string; nom: string; texte: string; url: string; date: string }
export interface Correspondance { prog: string; theme: string; intitule: string }
export interface Question { q: string; etape: string }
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
        "etape": "ipv4"
      },
      {
        "q": "Comment abrège-t-on 2001:0db8:0000:0000:0000:0000:0000:0001, et quelles sont les deux règles de raccourci ?",
        "etape": "ipv6"
      },
      {
        "q": "Avec un préfixe /n, combien de machines un réseau IPv4 peut-il accueillir, et pourquoi retire-t-on deux adresses ?",
        "etape": "masque"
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
        "etape": "neurone"
      },
      {
        "q": "Dans la descente de gradient, pourquoi la taille du pas compte-t-elle ?",
        "etape": "erreur"
      },
      {
        "q": "Pourquoi garde-t-on des exemples de côté pour faire passer un « examen » au modèle, et qu'est-ce que le sur-apprentissage ?",
        "etape": "examen"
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
        "etape": "ranger"
      },
      {
        "q": "Pourquoi un fabricant de pneus offrait-il le Guide Michelin aux automobilistes en 1900 ?",
        "etape": "guides"
      },
      {
        "q": "Qu'est-ce que la « boucle de popularité » d'un hit-parade, et pourquoi le choix des poids d'un classement est-il une décision éditoriale ?",
        "etape": "palmares"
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
      "NSI 1re"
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
        "etape": "paquets"
      },
      {
        "q": "Comment écrit-on un nombre décimal dans une autre base, et dans quel ordre lit-on les restes ?",
        "etape": "conversion"
      },
      {
        "q": "Pourquoi un chiffre hexadécimal remplace-t-il exactement 4 bits, et que veut dire chmod 755 ?",
        "etape": "raccourcis"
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
        "etape": "tramway"
      },
      {
        "q": "Pourquoi une préférence majoritaire, comme celles recueillies par Moral Machine, n'est-elle pas forcément juste ?",
        "etape": "moral-machine"
      },
      {
        "q": "Quelle différence entre la règle « le plus au total » et le critère du « maximin » défendu par Rawls ?",
        "etape": "voile"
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
        "etape": "moyenne"
      },
      {
        "q": "Pourquoi les tris « tendance » font-ils vieillir les publications ?",
        "etape": "tendance"
      },
      {
        "q": "D'où vient la forme en J des avis en ligne ? Nomme les deux biais.",
        "etape": "j"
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
        "etape": "qui-demande"
      },
      {
        "q": "Que désigne le port, par rapport à l'adresse IP, et quel port HTTPS utilise-t-il par défaut ?",
        "etape": "ports"
      },
      {
        "q": "Que signifient les familles de codes 2xx, 3xx, 4xx et 5xx, et à quoi sert la ligne Host d'une requête ?",
        "etape": "http"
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
        "etape": "ecrire"
      },
      {
        "q": "Comment des bénévoles peuvent-ils dessiner en quelques jours la carte d'une zone touchée par une catastrophe ?",
        "etape": "cartographier"
      },
      {
        "q": "Selon Elinor Ostrom, pourquoi un quota ne suffit-il pas à faire durer un commun ?",
        "etape": "communs"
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
        "etape": "termes"
      },
      {
        "q": "Dans Tor, pourquoi aucun relais seul ne peut-il relier un·e internaute aux sites qu'il ou elle visite ?",
        "etape": "oignon"
      },
      {
        "q": "Cite trois choses que Tor ne protège pas, selon sa propre documentation.",
        "etape": "limites"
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
        "etape": "polis"
      },
      {
        "q": "Qu'est-ce que la règle « du pont » pour afficher une note, et en quoi diffère-t-elle de la règle de la majorité ?",
        "etape": "notes"
      },
      {
        "q": "Pourquoi une assemblée de volontaires ne ressemble-t-elle pas à la population, et que change le tirage au sort par catégories ?",
        "etape": "tirage"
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
        "etape": "tuyaux"
      },
      {
        "q": "Que se passe-t-il pendant l'« enchère en temps réel » d'un emplacement publicitaire ?",
        "etape": "enchere"
      },
      {
        "q": "Qu'est-ce qu'un marché à deux faces, et pourquoi la formule « si c'est gratuit, c'est toi le produit » est-elle trop simple ?",
        "etape": "gratuit"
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
        "etape": "nom"
      },
      {
        "q": "Que fait TCP pour que la page arrive complète et dans l'ordre ?",
        "etape": "liaison"
      },
      {
        "q": "Comment le navigateur et le serveur fabriquent-ils une clé secrète sans l'envoyer sur le réseau, et à quoi sert le certificat ?",
        "etape": "cadenas"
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
      "EMC",
      "SNT (2de)",
      "BTS SIO"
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
        "etape": "donnees"
      },
      {
        "q": "Qu'est-ce que la neutralité du net ?",
        "etape": "neutralite"
      },
      {
        "q": "À quelles étapes de la connexion un fournisseur d'accès peut-il bloquer un site, et pourquoi un blocage précis coûte-t-il plus cher ?",
        "etape": "bloquer"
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
        "etape": "couches"
      },
      {
        "q": "Comment l'IETF prend-elle ses décisions, puisqu'on n'y vote pas ?",
        "etape": "consensus"
      },
      {
        "q": "Pourquoi les serveurs racine du DNS portent-ils 13 lettres, et comment chaque lettre est-elle copiée aujourd'hui ?",
        "etape": "racine"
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
        "etape": "avant"
      },
      {
        "q": "Quelles sont les deux grandes façons de faire de l'IA qui s'affrontent dès les années 1950 ?",
        "etape": "deux-voies"
      },
      {
        "q": "Quels trois ingrédients se rencontrent dans les années 2010 pour relancer l'apprentissage automatique ?",
        "etape": "donnees"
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
        "etape": "avant"
      },
      {
        "q": "Qui a cassé le chiffre Enigma dès 1932, et à qui ces travaux ont-ils été transmis ?",
        "etape": "machines"
      },
      {
        "q": "Pourquoi le réseau soviétique de centres de calcul proposé par Viktor Glouchkov n'a-t-il pas vu le jour ?",
        "etape": "choix"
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
        "etape": "reseau"
      },
      {
        "q": "Pourquoi a-t-on inventé le DNS en 1983 ?",
        "etape": "noms"
      },
      {
        "q": "Quelle différence entre le web et internet ?",
        "etape": "web"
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
        "etape": "definir"
      },
      {
        "q": "Quelle différence entre une IA à règles et une IA qui apprend à partir d'exemples ?",
        "etape": "regles"
      },
      {
        "q": "Qu'est-ce que l'apprentissage non supervisé, et qui donne un sens aux groupes trouvés ?",
        "etape": "groupes"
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
        "etape": "boucle"
      },
      {
        "q": "À partir de quel niveau d'automatisation est-ce le système, et non la personne au volant, qui conduit ?",
        "etape": "freiner"
      },
      {
        "q": "Pourquoi faut-il lire avec prudence les chiffres sur la sécurité des taxis sans conducteur ?",
        "etape": "robotaxis"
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
        "etape": "chemin"
      },
      {
        "q": "Qu'ajoute A* à Dijkstra, et à quelle condition trouve-t-il toujours le meilleur trajet ?",
        "etape": "astar"
      },
      {
        "q": "Pourquoi le problème du voyageur de commerce est-il dit « combinatoire », et comment fait-on en pratique ?",
        "etape": "tournee"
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
        "etape": "trier"
      },
      {
        "q": "Pour un filtre anti-spam, qu'est-ce qu'un faux positif et un faux négatif, et pourquoi le seuil est-il un choix ?",
        "etape": "seuil"
      },
      {
        "q": "Pourquoi retirer la colonne « genre » ne suffit-il pas à supprimer le biais d'une IA de tri des candidatures ?",
        "etape": "personnes"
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
        "etape": "donnees"
      },
      {
        "q": "Comment les mots recopiés dans reCAPTCHA servaient-ils à numériser des livres ?",
        "etape": "recaptcha"
      },
      {
        "q": "Que fait le « second modèle » appris à partir des comparaisons de réponses, et que retient finalement l'IA ?",
        "etape": "preferer"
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
        "etape": "bruit"
      },
      {
        "q": "Comment la machine compose-t-elle une mélodie, et pourquoi recopie-t-elle des passages entiers ?",
        "etape": "musique"
      },
      {
        "q": "Quelles sont les deux questions de droit d'auteur que posent les IA qui créent ?",
        "etape": "auteur"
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
      "EMC",
      "NSI Tle",
      "culture générale"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Qu'est-ce qu'une explication « contrefactuelle » d'une décision ?",
        "etape": "score"
      },
      {
        "q": "Pourquoi ne peut-on pas rendre un score juste pour deux groupes selon toutes les définitions à la fois ?",
        "etape": "equite"
      },
      {
        "q": "Comment un modèle de ciblage des contrôles peut-il confirmer sa propre idée ?",
        "etape": "controles"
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
        "etape": "nombres"
      },
      {
        "q": "Qu'est-ce qu'un formant, et pourquoi permet-il de reconnaître une voyelle ?",
        "etape": "spectre"
      },
      {
        "q": "Pourquoi le reconnaisseur de voyelles se trompe-t-il avec une voix d'enfant ?",
        "etape": "reconnaitre"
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
        "etape": "arbre"
      },
      {
        "q": "Comment MENACE, fait de boîtes d'allumettes, apprend-il à jouer au morpion ?",
        "etape": "apprendre"
      },
      {
        "q": "Pourquoi jouer des centaines de parties au hasard aide-t-il à choisir un coup au go ?",
        "etape": "go"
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
        "etape": "consommation"
      },
      {
        "q": "Les ventes de glaces et les coups de soleil varient ensemble : l'une cause-t-elle l'autre ?",
        "etape": "correlation"
      },
      {
        "q": "Pourquoi un logiciel de police prédictive peut-il confirmer tout seul sa propre prévision ?",
        "etape": "police"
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
        "etape": "voisins"
      },
      {
        "q": "Que cherche à faire monter un système de recommandation ?",
        "etape": "objectif"
      },
      {
        "q": "Selon plusieurs grandes études sur Facebook, qu'est-ce qui limite le plus la diversité de ce qu'on lit ?",
        "etape": "bulle"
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
        "etape": "fraude"
      },
      {
        "q": "Les caméras testées pendant les Jeux de Paris 2024 reconnaissaient-elles les visages ? Que repéraient-elles ?",
        "etape": "cameras"
      },
      {
        "q": "Cite deux usages de l'IA interdits dans l'Union européenne depuis le 2 février 2025.",
        "etape": "interdits"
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
        "etape": "prediction"
      },
      {
        "q": "Qu'est-ce qu'un token, et pourquoi un mot rare en compte-t-il plusieurs ?",
        "etape": "tokens"
      },
      {
        "q": "Que règle la température lors de la génération, et que se passe-t-il si elle est basse ou haute ?",
        "etape": "generation"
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
        "etape": "pixels"
      },
      {
        "q": "Pourquoi un modèle de langage ne peut-il pas distinguer à coup sûr ta question d'un ordre caché dans une page ?",
        "etape": "injection"
      },
      {
        "q": "Comment une porte dérobée s'installe-t-elle par empoisonnement des données d'entraînement ?",
        "etape": "empoisonnement"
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
        "etape": "pixels"
      },
      {
        "q": "Qu'est-ce qu'une convolution, et pourquoi un même filtre détecte-t-il un bord partout dans l'image ?",
        "etape": "filtres"
      },
      {
        "q": "D'où viennent en grande partie les écarts d'erreur des logiciels d'analyse de visages entre groupes de personnes ?",
        "etape": "visages"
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
        "etape": "chemins"
      },
      {
        "q": "Comment s'écrit rwxr-x--- en octal, et pourquoi ?",
        "etape": "droits"
      },
      {
        "q": "Pourquoi un propriétaire qui n'a que r-- ne peut-il pas modifier son propre fichier, même si son groupe a rw- ?",
        "etape": "qui-peut"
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
      "culture générale",
      "EMC"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi Turing remplace-t-il la question « les machines peuvent-elles penser ? » par un jeu ?",
        "etape": "imitation"
      },
      {
        "q": "Comment ELIZA fabrique-t-il ses réponses ?",
        "etape": "eliza"
      },
      {
        "q": "Que veut montrer John Searle avec la chambre chinoise ?",
        "etape": "chambre"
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
        "etape": "cables"
      },
      {
        "q": "Selon l'ADEME, quelle part de l'empreinte carbone d'un smartphone vient de sa fabrication ?",
        "etape": "telephone"
      },
      {
        "q": "Pourquoi les chiffres publiés sur le coût d'une requête varient-ils de 1 à plus de 100 ?",
        "etape": "combien"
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
      "culture générale",
      "EMC",
      "NSI Tle"
    ],
    "programme": [],
    "questions": [
      {
        "q": "Pourquoi un objectif mal posé devient-il plus dangereux quand la machine est plus rapide et plus capable ?",
        "etape": "souhait"
      },
      {
        "q": "Que devient un indicateur quand on se met à le récompenser ?",
        "etape": "mesure"
      },
      {
        "q": "Le bateau « triche »-t-il vraiment ? D'où vient le problème ?",
        "etape": "bateau"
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
        "etape": "binaire"
      },
      {
        "q": "Quand la sortie d'un OU exclusif est-elle allumée, et à quoi va-t-il servir ?",
        "etape": "portes"
      },
      {
        "q": "Que fait le processeur en boucle, et à quoi sert le compteur de programme ?",
        "etape": "processeur"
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
        "etape": "voix"
      },
      {
        "q": "Que représente le PageRank d'une page pour le surfeur aléatoire ?",
        "etape": "surfeur"
      },
      {
        "q": "Qu'est-ce qu'une ferme de liens, et comment les moteurs y répondent-ils ?",
        "etape": "ferme"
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
        "etape": "ubuntu"
      },
      {
        "q": "Quelle différence entre les principes FAIR et les principes CARE pour partager des données ?",
        "etape": "donnees"
      },
      {
        "q": "Pourquoi Kate Crawford décrit-elle l'IA comme une technique d'« extraction » ?",
        "etape": "extraction"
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
        "etape": "boeuf"
      },
      {
        "q": "Pourquoi une erreur commune à tout le monde ne se compense-t-elle pas ?",
        "etape": "erreur-commune"
      },
      {
        "q": "Qu'est-ce qu'une cascade informationnelle, et pourquoi fait-elle perdre des informations ?",
        "etape": "cascade"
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
      "EMC",
      "SNT (2de)",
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
        "etape": "qui-paie"
      },
      {
        "q": "Que permet à une chercheuse l'article 30 de la loi pour une République numérique (2016) ?",
        "etape": "deposer"
      },
      {
        "q": "Pourquoi le modèle « diamant » compte-t-il pour les chercheur·ses des pays du Sud ?",
        "etape": "sud"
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
        "etape": "mot-de-passe"
      },
      {
        "q": "Pourquoi réutiliser un mot de passe est-il dangereux, et que change la double authentification ?",
        "etape": "comptes"
      },
      {
        "q": "Quelle différence entre le chiffrement symétrique et le chiffrement à clé publique ?",
        "etape": "cle-publique"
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
      "comptes": "Tes comptes : fuites, double authentification, passkeys",
      "cle-publique": "La clé publique : un secret partagé en public"
    }
  },
  {
    "slug": "sous-reseaux",
    "titre": "Découper un réseau en sous-réseaux",
    "duree": "1 h 30",
    "public": [
      "BTS SIO",
      "NSI 1re"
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
        "etape": "parts-egales"
      },
      {
        "q": "Pour un plan d'adressage VLSM, dans quel ordre traite-t-on les besoins, et comment choisit-on la taille de chaque bloc ?",
        "etape": "vlsm"
      },
      {
        "q": "Avec un préfixe /56 attribué par le fournisseur, combien de réseaux locaux /64 peut-on créer, et pourquoi ?",
        "etape": "ipv6"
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
      "EMC",
      "SNT (2de)",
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
        "etape": "panoptique"
      },
      {
        "q": "Pourquoi retirer le nom d'un fichier ne le rend-il pas anonyme ?",
        "etape": "unique"
      },
      {
        "q": "Que peut-on déduire d'un journal d'appels qui ne contient aucun mot de conversation ?",
        "etape": "metadonnees"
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
        "etape": "kranzberg"
      },
      {
        "q": "Selon Lessig, en quoi le code agit-il autrement que la loi ?",
        "etape": "code"
      },
      {
        "q": "Qu'est-ce que le dilemme de Collingridge ?",
        "etape": "collingridge"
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
