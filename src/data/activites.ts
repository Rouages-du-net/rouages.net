// Fiches d'activité imprimables pour une séance de 55 minutes, une par module
// relié au programme de SNT (src/data/profs.ts). Pages : /profs/<slug>/activite/
// (fiche et feuille élève) et /profs/<slug>/activite/corrige/.
//
// Règles (vérifiées par tests/unit/activites.test.ts) :
// - le déroulé fait 55 minutes et passe par une accroche, une manipulation,
//   une mise en commun et une trace écrite ;
// - les labos cités existent (src/data/labos.ts) et appartiennent au module ;
// - 4 à 6 questions, chacune renvoie à une étape du module et a son corrigé ;
// - les points de programme visés sont recopiés de la fiche du module.
// Le contenu des questions, des corrigés et des traces écrites vient du module
// seul : aucun fait nouveau ici. Pour un fait, la source est dans le module.

export type TypePhase = 'accroche' | 'manipulation' | 'mise-en-commun' | 'trace-ecrite';

export interface Phase {
  type: TypePhase;
  minutes: number;
  titre: string;
  /** Ce que fait l'enseignant·e, ce que font les élèves (texte simple). */
  consignes: string[];
  /** Labos utilisés (identifiants de src/data/labos.ts). */
  labos?: string[];
  /** Questions de la feuille élève traitées pendant la phase (numéros, à partir de 1). */
  questions?: number[];
}

export interface QuestionEleve {
  q: string;
  /** Ancre de l'étape du module où se trouve la réponse. */
  etape: string;
  corrige: string;
}

export interface Activite {
  slug: string;
  /** Intitulés SNT visés, recopiés de la fiche du module (src/data/profs.ts). */
  programme: string[];
  /** Ce que les élèves savent faire à la fin de la séance. */
  objectif: string;
  prerequis: string[];
  materiel: {
    videoprojecteur: boolean;
    postes: 'aucun' | 'un pour deux' | 'un par élève';
    complement?: string;
  };
  deroule: Phase[];
  questions: QuestionEleve[];
  /** Trace écrite à recopier : reprise des encadrés « À retenir » du module. */
  trace: string[];
  prolongements: { texte: string; lien: string }[];
  /** Remarque pour l'enseignant·e (limite du module par rapport au programme…). */
  note?: string;
}

export const DUREE_SEANCE = 55;

/** Date de vérification des fiches d'activité (contenu repris des modules à cette date). */
export const VERIFIE_ACTIVITES = '2026-12-25';

export const LIBELLES_PHASES: Record<TypePhase, string> = {
  accroche: 'Accroche',
  manipulation: 'Manipulation',
  'mise-en-commun': 'Mise en commun',
  'trace-ecrite': 'Trace écrite',
};

const NIVEAU_CURIEUX = 'Niveau de lecture 🟡 « curieux » choisi en haut du module : certaines réponses sont dans ces paragraphes.';

export const ACTIVITES: Activite[] = [
  {
    slug: 'entree-a-la-page',
    programme: [
      'Sur des exemples réels, retrouver une adresse IP à partir d’une adresse symbolique et inversement.',
      'Distinguer le rôle des protocoles IP et TCP.',
      'Caractériser les principes du routage et ses limites.',
    ],
    objectif:
      "Expliquer comment un nom de site devient une adresse IP, pourquoi TCP ouvre une liaison et fait renvoyer les paquets perdus, et comment les paquets trouvent leur chemin de routeur en routeur.",
    prerequis: ['Savoir ouvrir une page web en tapant son adresse.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Que se passe-t-il quand on appuie sur Entrée ?',
        consignes: [
          "Au tableau : « Entre l'appui sur Entrée et l'affichage de la page, que se passe-t-il ? » Noter les hypothèses des élèves sans les corriger.",
          "Projeter le premier labo, taper « rouages.net » puis « chat qui dort » : le navigateur décide déjà si c'est une adresse ou une recherche.",
        ],
        labos: ['entree-a-la-page-avant'],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Le nom devient une adresse (DNS)',
        consignes: [
          "Par deux : choisir « Mémoire vide », avancer pas à pas et noter qui le résolveur interroge, dans l'ordre.",
          "Recommencer avec « Cas courant » puis « Déjà en mémoire » et compter les questions posées.",
        ],
        labos: ['entree-a-la-page-nom'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Ouvrir la liaison (TCP)',
        consignes: [
          'Repérer les trois messages de la poignée de main, puis le morceau perdu et son renvoi.',
          "Lire la ligne « Lisible pour l'instant » : pourquoi reste-t-elle bloquée ?",
        ],
        labos: ['entree-a-la-page-liaison'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Le voyage des paquets (routage)',
        consignes: [
          "Envoyer un paquet et suivre la baisse du TTL à chaque routeur ; couper un lien et renvoyer un paquet.",
          'Choisir la destination « À New York » et comparer les durées.',
        ],
        labos: ['entree-a-la-page-voyage'],
        questions: [4, 5],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Remettre les étapes dans l’ordre',
        consignes: [
          "Reprendre les hypothèses de l'accroche et les ranger : le nom, la liaison, le voyage.",
          "Projeter le tableau « Et si ça ne marche pas ? » de la fin du module : à quelle étape correspond chaque message d'erreur ?",
          'Corriger la feuille élève à l’oral.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Pourquoi ton ordinateur doit-il interroger le DNS avant de pouvoir contacter rouages.net ?',
        etape: 'nom',
        corrige:
          "Il ne comprend que des numéros, les adresses IP, comme 109.234.166.10. Le DNS, l'annuaire d'internet, traduit le nom en adresse.",
      },
      {
        q: "Le résolveur qui ne connaît pas la réponse interroge trois sortes de serveurs. Lesquels, dans l'ordre ? Pourquoi, en vrai, saute-t-il souvent les premières questions ?",
        etape: 'nom',
        corrige:
          "Le serveur racine (« Qui s'occupe des .net ? »), le registre du .net, puis les serveurs du domaine, qui donnent l'adresse. Chaque réponse est gardée un moment en mémoire (le TTL) : le résolveur connaît déjà les serveurs du .net.",
      },
      {
        q: 'Les paquets peuvent se perdre ou arriver dans le désordre. Que fait TCP pour que la page arrive entière ?',
        etape: 'liaison',
        corrige:
          "TCP commence par une poignée de main en trois temps (SYN, SYN-ACK, ACK). Ensuite, il numérote les paquets, accuse réception, remet de l'ordre et fait renvoyer ce qui manque.",
      },
      {
        q: 'Un routeur connaît-il tout le chemin jusqu’au serveur ? Que se passe-t-il quand un lien est coupé ?',
        etape: 'voyage',
        corrige:
          "Non : chaque routeur sait seulement à qui passer le paquet ensuite. Les réseaux s'annoncent les adresses qu'ils savent atteindre (c'est BGP) ; quand un lien est coupé, une autre route est trouvée.",
      },
      {
        q: 'Pourquoi la distance du serveur compte-t-elle autant, même à la vitesse de la lumière ?',
        etape: 'voyage',
        corrige:
          "Le voyage ne se fait pas une seule fois : chaque aller-retour (ouvrir la liaison, chiffrer, demander la page, chercher les autres fichiers) le refait. Et traverser l'Atlantique prend du temps, même à la vitesse de la lumière.",
      },
    ],
    trace: [
      "L'ordinateur ne connaît que des numéros, les adresses IP. Le DNS, un annuaire réparti entre de nombreux serveurs, traduit le nom en adresse, et chaque réponse est gardée un moment en mémoire.",
      'Internet transporte des paquets qui peuvent se perdre ou arriver dans le désordre. TCP commence par une poignée de main en trois temps, puis numérote, range et fait renvoyer ce qui manque.',
      "Les paquets voyagent de routeur en routeur, et chaque routeur sait seulement à qui les passer ensuite. Ce voyage se refait à chaque aller-retour : c'est pourquoi la distance du serveur compte.",
    ],
    prolongements: [
      { texte: 'Séance suivante : décomposer une URL et une requête HTTP (Client et serveur)', lien: '/profs/client-serveur/activite/' },
      { texte: 'Le rôle d’IP et de TCP couche par couche (Les couches du réseau)', lien: '/profs/couches/activite/' },
      { texte: 'Le cadenas, l’affichage et les autres étapes du module', lien: '/modules/entree-a-la-page/#cadenas' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
  {
    slug: 'client-serveur',
    programme: [
      'Décomposer l’URL d’une page.',
      'Décomposer le contenu d’une requête HTTP et identifier les paramètres passés.',
    ],
    objectif:
      "Distinguer le client et le serveur, nommer chaque morceau d'une URL, dire quel fichier le serveur renvoie, et lire une requête HTTP et son code de réponse.",
    prerequis: ['Avoir vu le trajet d’une page (séance « De l’Entrée à la page ») est utile, pas indispensable.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Une URL au tableau',
        consignes: [
          'Écrire au tableau une URL complète, par exemple https://cours.example:8080/reseau/ports.html#exemple.',
          'Demander aux élèves d’entourer les morceaux qu’ils reconnaissent et de deviner leur rôle. Garder la réponse pour la mise en commun.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Qui demande, sur quel port',
        consignes: [
          'Au vidéoprojecteur : faire avancer le dialogue client-serveur, puis cliquer sur les protocoles du serveur cours.example.',
          'Faire remarquer que c’est toujours le client qui commence, et que le port désigne le programme.',
        ],
        labos: ['client-serveur-qui-demande', 'client-serveur-ports'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Lire une URL, trouver le fichier',
        consignes: [
          'Par deux : découper plusieurs exemples, dont une URL avec :8080 et une avec un fragment après #.',
          'Puis choisir des URL dans la liste et regarder quel fichier s’allume, avec son code : dossier, barre finale manquante, fichier absent.',
        ],
        labos: ['client-serveur-url', 'client-serveur-fichiers'],
        questions: [2, 3],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Une conversation HTTP',
        consignes: [
          'Par deux : cliquer sur les quatre échanges et lire, pour chacun, la première ligne de la requête, la ligne Host et le code de réponse.',
          "Si le temps le permet : dans un navigateur, ouvrir les outils de développement (souvent F12), onglet « Réseau », et recharger une page : chaque ligne est une requête, avec son code.",
        ],
        labos: ['client-serveur-http'],
        questions: [4, 5],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Corriger l’URL de l’accroche',
        consignes: [
          "Revenir à l'URL du tableau et nommer chaque morceau : schéma, hôte, port, chemin, fragment.",
          'Classer les codes de réponse rencontrés selon leur premier chiffre. Corriger la feuille élève.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Une même machine fait tourner un site web et un accès SSH. Qu’est-ce qui permet de s’adresser à l’un ou à l’autre ?',
        etape: 'ports',
        corrige:
          "Le port. L'adresse IP désigne la machine, comme l'adresse d'un immeuble ; le port désigne le programme à qui l'on parle, comme le numéro de l'appartement : 443 pour HTTPS, 22 pour SSH. Ces numéros sont des conventions tenues par l'IANA.",
      },
      {
        q: 'Découpe l’URL https://cours.example:8080/reseau/ports.html#exemple : nomme chaque morceau et dis à quoi il sert.',
        etape: 'url',
        corrige:
          "Schéma : https (comment parler). Hôte : cours.example (à qui). Port : 8080, écrit parce que ce n'est pas le port habituel de https, 443. Chemin : /reseau/ports.html (quoi demander). Fragment : #exemple, un endroit dans la page, jamais envoyé au serveur.",
      },
      {
        q: 'Sur un serveur web simple, quel fichier le serveur envoie-t-il pour le chemin /reseau/ports.html ? Et pour une URL qui finit par / ?',
        etape: 'fichiers',
        corrige:
          "Le fichier ports.html du sous-dossier reseau, dans le dossier du site. Pour une URL qui désigne un dossier, il envoie le fichier index.html de ce dossier. Si rien ne correspond, il répond 404.",
      },
      {
        q: 'Que contient la première ligne d’une requête HTTP ? À quoi sert la ligne Host ?',
        etape: 'http',
        corrige:
          "La méthode (GET pour lire, POST pour envoyer un formulaire), le chemin demandé et la version. La ligne Host dit quel site on veut : grâce à elle, un seul serveur, à une seule adresse IP, peut héberger de nombreux sites.",
      },
      {
        q: 'Classe ces codes de réponse : 200, 301, 404, 500. Dans chaque cas, qui a un problème ?',
        etape: 'http',
        corrige:
          "200 : tout va bien (2xx). 301 : redirection, « c'est ailleurs » (3xx). 404 : le client s'est trompé, page introuvable (4xx). 500 : le serveur a un problème (5xx).",
      },
    ],
    trace: [
      "Le client demande, le serveur répond, et c'est toujours le client qui commence. L'adresse IP désigne la machine, le port désigne le programme : 443 pour HTTPS, 22 pour SSH.",
      'Une URL dit au client comment parler (le schéma), à qui (le serveur, parfois avec le port) et quoi demander (le chemin). Le fragment après # reste dans le navigateur.',
      'En HTTP, le client envoie quelques lignes de texte et le serveur répond par un code et un contenu : 2xx ça va, 3xx c’est ailleurs, 4xx erreur du client, 5xx problème du serveur. HTTPS, c’est la même conversation dans un canal chiffré.',
    ],
    prolongements: [
      { texte: 'FTP, FTPS et SFTP : déposer des fichiers sans montrer son mot de passe', lien: '/modules/client-serveur/#transferts' },
      { texte: 'Sécuriser sa navigation (Se protéger)', lien: '/profs/se-proteger/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le troisième point du thème (« inspecter le code d'une page… ») n'est qu'effleuré : le module montre l'onglet « Réseau » des outils de développement, pas le code d'une page.",
  },
  {
    slug: 'materialite',
    programme: [
      'Caractériser quelques types de réseaux physiques : obsolètes ou actuels, rapides ou lents, filaires ou non.',
      'Identifier les principales causes de la consommation énergétique des centres de données ainsi que leur ordre de grandeur.',
    ],
    objectif:
      "Décrire le chemin physique d'un message entre deux continents, donner l'ordre de grandeur de la consommation des centres de données, et expliquer pourquoi la fabrication des appareils pèse plus que leur usage.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée. Sans postes élèves, tout se fait au vidéoprojecteur.' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Par où passe un message vers Lagos ?',
        consignes: [
          'Demander aux élèves de dessiner le trajet d’un message envoyé de Paris à Lagos. Beaucoup dessinent un satellite : garder les dessins.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Où passe ton message ?',
        consignes: ['Suivre le message étape par étape, de Paris à Lagos par Marseille, et lire ce qui se passe à chaque lieu.'],
        labos: ['materialite-cables'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 15,
        titre: 'Les centres de données et les chiffres',
        consignes: [
          'Comparer les barres à l’échelle du monde puis de la France ; distinguer estimation passée et scénario.',
          'Choisir une action (recherche, question à un assistant, vidéo) et lire sous chaque chiffre l’année, qui publie et le périmètre.',
        ],
        labos: ['materialite-centres', 'materialite-combien'],
        questions: [2, 3, 4],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Le téléphone, avant et après',
        consignes: [
          "Cliquer sur les pièces du téléphone et noter d'où viennent leurs matières.",
          'Bouger le curseur « Je garde mon téléphone » et lire la ligne en dessous.',
        ],
        labos: ['materialite-telephone', 'materialite-apres'],
        questions: [5],
      },
      {
        type: 'mise-en-commun',
        minutes: 8,
        titre: 'Revenir aux dessins',
        consignes: [
          "Corriger les dessins de l'accroche : câbles sous les routes et au fond de la mer.",
          'Corriger la feuille élève ; insister sur les questions à poser devant un chiffre.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Par où passe surtout un message envoyé de Paris à Lagos ? Qu’est-ce qui coupe le plus souvent ce chemin ?',
        etape: 'cables',
        corrige:
          "Par des câbles de fibre optique, sous les routes jusqu'à la côte (par exemple Marseille), puis au fond de la mer : pas par les satellites. On compte environ deux cents pannes par an, aux deux tiers causées par la pêche et les ancres, et une réparation prend du temps.",
      },
      {
        q: 'Qu’est-ce que le « cloud » ? Quelle part de l’électricité mondiale les centres de données ont-ils consommée en 2025 ?',
        etape: 'centres',
        corrige:
          "Des bâtiments remplis d'ordinateurs allumés jour et nuit, qu'il faut alimenter et refroidir. Près de 500 TWh en 2025 (485 selon l'AIE) : un peu plus de 1,5 % de l'électricité mondiale, en hausse de plus de 15 % en un an.",
      },
      {
        q: 'Qu’est-ce qui fait grimper la consommation des centres de données ?',
        etape: 'centres',
        corrige:
          "L'IA : elle n'en fait pas encore la majorité, mais c'est elle qui fait grimper la courbe, et l'AIE prévoit un doublement d'ici 2030. La consommation pèse surtout là où les centres sont concentrés.",
      },
      {
        q: 'Les chiffres publiés sur l’énergie d’une recherche varient de 1 à plus de 100. Pourquoi ? Quelles questions poser devant un chiffre ?',
        etape: 'combien',
        corrige:
          "Ils ne comptent pas la même chose : le périmètre (serveur seul, ou aussi réseau, écran, fabrication), l'année, l'électricité, la tâche, et qui publie. Questions à poser : qui le publie, en quelle année, et qu'est-ce qui est compté ?",
      },
      {
        q: 'Pour un smartphone, qu’est-ce qui pèse le plus dans l’empreinte carbone : la fabrication ou l’usage ? Quel geste compte le plus ?',
        etape: 'telephone',
        corrige:
          "La fabrication (extraire les métaux, graver les puces, assembler, transporter) : la grande majorité de l'empreinte, 99 % selon l'ADEME. Le geste qui compte le plus : garder ses appareils longtemps.",
      },
    ],
    trace: [
      'Internet passe surtout par des câbles de fibre optique, sous les routes et au fond des océans, pas par les satellites. Ces câbles se cassent souvent, surtout à cause de la pêche et des ancres.',
      'Le « cloud », ce sont des bâtiments pleins d’ordinateurs allumés jour et nuit, qui consomment de l’électricité et de l’eau. En 2025, un peu plus de 1,5 % de l’électricité mondiale, et l’IA fait grimper la courbe.',
      'L’essentiel de l’empreinte d’un téléphone vient de sa fabrication : le geste qui compte le plus est de garder ses appareils longtemps. Devant un chiffre : qui le publie, en quelle année, et qu’est-ce qui est compté ?',
    ],
    prolongements: [
      { texte: 'Les réseaux sans fil : Wi-Fi, 4G, 5G (Les ondes)', lien: '/modules/ondes/' },
      { texte: 'L’énergie et l’eau de l’IA (Les IA qui écrivent)', lien: '/modules/ia-texte/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
  {
    slug: 'se-proteger',
    programme: ['Sécuriser sa navigation en ligne et analyser les pages et fichiers.'],
    objectif:
      "Choisir un mot de passe solide, reconnaître un message d'hameçonnage, et dire ce que HTTPS et le chiffrement de bout en bout protègent ou laissent voir.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Un bon mot de passe ?',
        consignes: [
          'Demander : « Qu’est-ce qu’un bon mot de passe ? » Noter les propositions, et écrire « P@ssw0rd! » au tableau : bon ou pas ?',
          'Ne pas demander aux élèves leurs vrais mots de passe.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Mot de passe et deuxième preuve',
        consignes: [
          'Par deux : pousser le curseur « Nombre de mots » et lire le temps moyen d’attaque.',
          'Puis avancer dans l’animation de la double authentification et comparer les deux colonnes face à un faux site.',
        ],
        labos: ['se-proteger-mot-de-passe', 'se-proteger-double-authentification'],
        questions: [1, 2, 3],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Piège ou pas piège ?',
        consignes: [
          'Par deux : lire chaque message fictif, regarder l’expéditeur et le lien, répondre, puis lire l’explication.',
          'Noter les signes qui reviennent.',
        ],
        labos: ['se-proteger-arnaques'],
        questions: [4],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Qui voit quoi ?',
        consignes: [
          'Au vidéoprojecteur : cliquer sur les trois situations et lire, pour chaque observateur, s’il voit le contenu.',
        ],
        labos: ['se-proteger-qui-voit'],
        questions: [5],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Les gestes qui protègent',
        consignes: [
          "Revenir à « P@ssw0rd! » ; lister les signes d'hameçonnage trouvés par la classe.",
          'Corriger la feuille élève.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Qu’est-ce qui rend un mot de passe difficile à deviner : la complication ou la longueur ? Que proposer à la place de « P@ssw0rd! » ?',
        etape: 'mot-de-passe',
        corrige:
          "La longueur et le hasard. Une phrase de passe, faite de mots tirés au hasard, se retient mieux et se devine moins bien. Chaque mot en plus multiplie le temps d'attaque.",
      },
      {
        q: 'Pourquoi réutiliser le même mot de passe sur plusieurs sites est-il dangereux ?',
        etape: 'comptes',
        corrige:
          "Les bases de données des sites fuient, et des robots essaient ensuite les mêmes identifiants ailleurs : une seule fuite ouvre tous les comptes où le mot de passe a été recopié. Il en faut un par site ; un gestionnaire de mots de passe s'en souvient.",
      },
      {
        q: 'Pourquoi un code reçu par SMS ne protège-t-il pas d’un faux site, alors qu’une passkey, si ?',
        etape: 'double-authentification',
        corrige:
          "Si tu tapes le code sur un faux site, l'escroc peut le relayer aussitôt au vrai. La passkey est liée à l'adresse du vrai site : sur un faux, elle ne fonctionne pas.",
      },
      {
        q: 'Cite trois signes d’un message d’hameçonnage, et le bon réflexe.',
        etape: 'arnaques',
        corrige:
          "L'urgence, une petite somme à payer, un lien vers un domaine qui ressemble au vrai, une demande de code. Le réflexe : passer par l'appli ou l'adresse que tu tapes toi-même. Aucune banque ne demande tes codes.",
      },
      {
        q: 'Sur un site en HTTPS, le Wi-Fi du café voit-il ce que tu tapes ? Et le site ? Avec une messagerie chiffrée de bout en bout, que reste-t-il de visible ?',
        etape: 'qui-voit',
        corrige:
          "HTTPS chiffre le trajet : le Wi-Fi du café ne voit pas ce que tu tapes, mais le site, lui, voit tout. Avec le chiffrement de bout en bout, même la messagerie ne peut pas lire les messages ; restent visibles les métadonnées : qui, quand, combien.",
      },
    ],
    trace: [
      'Un bon mot de passe est long et tiré au hasard, pas compliqué. Il en faut un différent pour chaque site, et un gestionnaire de mots de passe s’en souvient pour toi. La double authentification ajoute une deuxième preuve.',
      "L'hameçonnage imite un service connu pour te faire cliquer, payer ou donner un code. Méfie-toi de l'urgence et des demandes de code, et passe par l'appli ou l'adresse que tu tapes toi-même.",
      'HTTPS chiffre le trajet : le réseau ne voit pas ce que tu tapes, mais le site voit tout. Le chiffrement de bout en bout empêche même la messagerie de lire tes messages ; restent les métadonnées.',
    ],
    prolongements: [
      { texte: 'Mettre à jour et sauvegarder face aux rançongiciels', lien: '/modules/se-proteger/#mises-a-jour' },
      { texte: 'Ce que révèlent les métadonnées (Surveillance et vie privée)', lien: '/profs/surveillance-vie-privee/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
  {
    slug: 'pagerank',
    programme: ['Mener une analyse critique des résultats fournis par un moteur de recherche.'],
    objectif:
      "Expliquer comment PageRank classe les pages à partir des liens, comment on triche avec des fermes de liens, et pourquoi le classement d'un moteur est un enjeu de pouvoir.",
    prerequis: ['Savoir ce qu’est un lien hypertexte.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Pourquoi ce site arrive-t-il en premier ?',
        consignes: [
          'Demander : « Quand tu fais une recherche, pourquoi tel site arrive-t-il en premier ? » Noter les hypothèses.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Un lien, une voix ?',
        consignes: [
          'Par deux : comparer la taille des pages selon « nombre de liens reçus » et « PageRank » ; comparer la mairie et le blog.',
          'Ajouter un lien et regarder ce qui fait bouger le classement.',
        ],
        labos: ['pagerank-voix'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Le surfeur aléatoire',
        consignes: [
          'Faire cliquer le surfeur 1, 100 puis 2 000 fois et comparer les colonnes « Temps passé » et « PageRank ».',
          'Baisser le curseur d et observer.',
        ],
        labos: ['pagerank-surfeur'],
        questions: [2],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Tricher, puis parer',
        consignes: [
          'Pousser le curseur « Pages de la ferme », lire la place de la boutique, puis cocher « Ne repartir que depuis des sites de confiance ».',
        ],
        labos: ['pagerank-ferme'],
        questions: [3],
      },
      {
        type: 'mise-en-commun',
        minutes: 12,
        titre: 'Un classement n’est pas neutre',
        consignes: [
          'Lire ensemble les étapes « Bien avant Google » et « Un classement, des milliards en jeu ».',
          "Revenir aux hypothèses de l'accroche. Corriger la feuille élève.",
        ],
        questions: [4, 5],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Deux pages reçoivent autant de liens. Pourquoi n’ont-elles pas forcément le même PageRank ?',
        etape: 'voix',
        corrige:
          "Un lien compte plus s'il vient d'une page elle-même importante, et moins si cette page distribue beaucoup de liens. Dans l'animation, la mairie et le blog reçoivent autant de liens, mais ceux de la mairie viennent du wiki et du journal, très cités.",
      },
      {
        q: 'Avec le surfeur aléatoire, que représente le PageRank d’une page ?',
        etape: 'surfeur',
        corrige:
          "La part du temps qu'un internaute imaginaire, qui clique au hasard, passe sur cette page. De temps en temps, il repart d'une page au hasard pour ne pas rester coincé : avec d = 0,85, il suit un lien 85 fois sur 100.",
      },
      {
        q: 'Qu’est-ce qu’une ferme de liens ? Comment les moteurs répondent-ils, et qui écrit leurs règles ?',
        etape: 'ferme',
        corrige:
          "Un réseau de pages créées seulement pour se citer ou pointer vers un site à promouvoir. Les moteurs répondent par des règles (acheter des liens pour grimper est interdit), par la détection et par des calculs qui partent de sites jugés fiables. Ces règles, l'entreprise les écrit et les applique elle-même.",
      },
      {
        q: 'Google a-t-il inventé l’idée de classer par les liens ?',
        etape: 'avant',
        corrige:
          "Non. Elle vient de l'analyse des citations scientifiques (Garfield, Pinski et Narin) et de la sociologie (Katz). Plusieurs équipes l'ont appliquée au web presque en même temps, aux États-Unis comme en Chine : Robin Li (RankDex, 1996), Jon Kleinberg (HITS), Brin et Page (1998).",
      },
      {
        q: 'Que reproche-t-on à Google devant les tribunaux et les autorités ?',
        etape: 'concurrence',
        corrige:
          "Pas PageRank lui-même : d'avoir payé pour être le moteur par défaut sur les téléphones et les navigateurs, et de favoriser ses propres services (achats, hôtels, transports) dans ses résultats. Plusieurs décisions sont encore contestées.",
      },
    ],
    trace: [
      'Pour PageRank, un lien est une recommandation : elle compte plus si elle vient d’une page importante, et moins si cette page distribue beaucoup de liens.',
      'Le PageRank d’une page, c’est la part du temps qu’un internaute imaginaire, qui clique au hasard, passe sur cette page.',
      'Puisque les liens font grimper, certain·es fabriquent des fermes de liens. Les moteurs répondent par des règles, la détection et des calculs partant de sites fiables : des règles que l’entreprise écrit elle-même. Être en tête vaut beaucoup d’argent.',
    ],
    prolongements: [
      { texte: 'Classer par les notes : moyennes, avis et faux avis', lien: '/profs/classer-notes/activite/' },
      { texte: 'Quand une machine devine tes goûts (Les IA qui recommandent)', lien: '/profs/ia-recommander/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
  {
    slug: 'histoire-internet',
    programme: ['Connaître les étapes du développement du Web.'],
    objectif:
      "Distinguer le web et internet, situer les grandes étapes de leur développement, et montrer que cette histoire est mondiale et collective.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: {
      videoprojecteur: true,
      postes: 'un pour deux',
      complement: 'Feuille élève imprimée. De grandes feuilles ou le tableau pour une frise collective.',
    },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Qui a inventé internet ? Et le web ?',
        consignes: [
          'Demander : « Qui a inventé internet ? Et le web ? Est-ce la même chose ? » Noter les noms et les dates proposés.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 15,
        titre: 'La frise filtrée',
        consignes: [
          'Par deux : chaque binôme choisit une région ou un thème dans la frise et relève trois dates, avec leur source.',
          'Un binôme coche « seulement les pionnières ».',
        ],
        labos: ['histoire-internet-frise'],
        questions: [5],
      },
      {
        type: 'manipulation',
        minutes: 15,
        titre: 'Lire trois étapes du module',
        consignes: [
          'Par groupes : lire les étapes « Un réseau de réseaux », « Des noms plutôt que des numéros » et « Le web n’est pas internet », et répondre aux questions correspondantes.',
        ],
        questions: [1, 2, 3, 4],
      },
      {
        type: 'mise-en-commun',
        minutes: 12,
        titre: 'Une frise collective',
        consignes: [
          'Chaque binôme place ses dates sur une frise au tableau. Faire apparaître ce qui relève d’internet et ce qui relève du web.',
          "Revenir aux réponses de l'accroche. Corriger la feuille élève.",
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Quelle différence entre le web et internet ?',
        etape: 'web',
        corrige:
          "Le web, ce sont des pages reliées par des liens. Internet est le réseau qui les transporte, avec bien d'autres services : courriels, visios, jeux, applis.",
      },
      {
        q: 'Où, quand et par qui le web a-t-il été créé ?',
        etape: 'web',
        corrige:
          "En 1989-1990 au CERN, près de Genève, imaginé par Tim Berners-Lee avec Robert Cailliau, sur un internet qui existait déjà. Nicola Pellow, étudiante en stage, écrit le navigateur en mode ligne. Le 30 avril 1993, le CERN place le logiciel du web dans le domaine public.",
      },
      {
        q: 'Le Minitel, ouvert en France en 1983, était-il déjà le web ?',
        etape: 'web',
        corrige:
          "Non. Il offrait un service en ligne à tout le pays, dix ans avant le web, mais sur un réseau national et centralisé, pas un réseau de réseaux. Il s'arrête le 30 juin 2012.",
      },
      {
        q: 'Quelle idée de l’équipe française CYCLADES a été reprise par TCP/IP ? Pourquoi a-t-on ensuite inventé le DNS ?',
        etape: 'reseau',
        corrige:
          "Les données voyagent en paquets indépendants, et ce sont les ordinateurs aux deux bouts qui vérifient que tout est arrivé. Le DNS (1983) remplace un annuaire tenu à la main dans un seul fichier, par l'équipe d'Elizabeth « Jake » Feinler, devenu trop gros : il est réparti entre de nombreux serveurs.",
      },
      {
        q: 'L’histoire d’internet se limite-t-elle aux États-Unis ? Donne deux exemples ailleurs.',
        etape: 'ailleurs',
        corrige:
          "Non. En 1982, en Corée du Sud, l'équipe de Kilnam Chon relie deux villes avec ses propres routeurs ; au Ghana, l'entreprise de Nii Quaynor se connecte dès 1993 ; au Kenya, M-Pesa permet dès 2007 d'envoyer de l'argent par téléphone.",
      },
    ],
    trace: [
      'Internet est une convention pour relier des réseaux différents. Les données voyagent en paquets indépendants : une idée de CYCLADES, reprise par TCP/IP.',
      'Les ordinateurs se trouvent par des numéros, mais nous retenons des noms. L’annuaire, d’abord tenu à la main dans un seul fichier, a été réparti entre de nombreux serveurs : c’est le DNS.',
      'Le web, ce sont des pages reliées par des liens ; internet est le réseau qui les transporte, avec bien d’autres services. Le web est né au CERN sur un internet qui existait déjà. Cette histoire passe aussi par l’Asie, l’Afrique et l’Amérique latine.',
    ],
    prolongements: [
      { texte: 'Le web aujourd’hui : URL et requêtes HTTP (Client et serveur)', lien: '/profs/client-serveur/activite/' },
      { texte: 'La guerre des protocoles : OSI contre TCP/IP', lien: '/modules/couches/#histoire' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
  {
    slug: 'classer-notes',
    programme: ['Réaliser des opérations de recherche, filtre, tri ou calcul sur une ou plusieurs tables.'],
    objectif:
      "Comparer plusieurs façons de trier une table de produits notés (moyenne, méthodes prudentes), expliquer pourquoi une moyenne sur peu d'avis trompe, et lire une note avec esprit critique.",
    prerequis: ['Savoir calculer une moyenne.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: '5/5 ou 4,6/5 ?',
        consignes: [
          'Demander : « Un produit noté 5/5 par deux personnes, un autre 4,6/5 par trois cents : lequel choisis-tu, et pourquoi ? » Recueillir les arguments.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Trier la table autrement',
        consignes: [
          'Par deux : changer la façon de classer et suivre la lampe ; bouger le curseur des avis imaginaires de la moyenne bayésienne.',
          'Cliquer sur « Acheter 30 faux avis » et observer la montre.',
        ],
        labos: ['classer-notes-moyenne'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Combien d’avis pour être sûr ?',
        consignes: ['Comparer « 2 sur 2 » et « 100 sur 101 » : regarder la zone colorée s’étaler ou se resserrer.'],
        labos: ['classer-notes-prudence'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Les avis en J',
        consignes: ['Cocher les deux biais un par un et comparer les deux graphiques et les deux moyennes.'],
        labos: ['classer-notes-j'],
        questions: [4],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Lire une note sans se faire avoir',
        consignes: [
          'Lire ensemble l’étape « Les faux avis » et le tableau des réflexes de la fin du module.',
          "Revenir à la question de l'accroche. Corriger la feuille élève.",
        ],
        questions: [5],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Pourquoi la lampe, notée par deux personnes seulement, passe-t-elle devant tout le monde quand on trie par moyenne ?',
        etape: 'moyenne',
        corrige: 'La moyenne ne dit pas combien de personnes ont noté : avec deux avis, un coup de chance suffit pour un 5/5.',
      },
      {
        q: 'Que font les méthodes de tri « prudentes » ? Que ne savent-elles pas faire ?',
        etape: 'moyenne',
        corrige:
          "Elles croient davantage une note quand il y a beaucoup d'avis. Mais aucune ne sait reconnaître un faux avis : 30 faux avis font grimper la montre, quelle que soit la méthode.",
      },
      {
        q: 'Compare « 2 avis positifs sur 2 » et « 100 sur 101 ». Que montre la zone colorée, et comment s’appelle-t-elle ?',
        etape: 'prudence',
        corrige:
          "Tout ce qui reste plausible pour la part de satisfaits : avec peu d'avis, elle s'étale ; avec beaucoup, elle se resserre. C'est l'intervalle de confiance, comme pour un sondage. 100 % sur deux avis ne prouve presque rien.",
      },
      {
        q: 'Pourquoi presque tout semble-t-il noté 4,5 étoiles ?',
        etape: 'j',
        corrige:
          "Les avis ne sont pas un sondage : n'écrivent que des gens qui ont acheté, souvent pour dire qu'ils adorent ou détestent. Les avis publiés penchent vers les extrêmes (la forme en J), et leur moyenne est plus haute que l'opinion de tout le monde.",
      },
      {
        q: 'Quelle est la parade contre les faux avis ?',
        etape: 'faux',
        corrige:
          "Elle n'est pas mathématique : les plateformes cherchent des signaux suspects, et la loi interdit d'acheter ou de fabriquer de faux avis. Un avis « vérifié » n'est pas forcément sincère.",
      },
    ],
    trace: [
      'La moyenne ne dit pas combien de personnes ont noté : avec deux avis, un coup de chance suffit pour un 5/5. Les méthodes prudentes croient davantage une note quand il y a beaucoup d’avis.',
      'Comme pour un sondage, peu d’avis laissent une grande incertitude : c’est l’intervalle de confiance.',
      'Les avis ne sont pas un sondage : ils penchent vers les extrêmes. Aucun calcul ne reconnaît un faux avis ; la parade, c’est la détection et la loi.',
    ],
    prolongements: [
      { texte: 'Ce qui est frais : le temps dans le classement d’un fil', lien: '/labos/classer-notes-tendance/' },
      { texte: 'Deviner les goûts à partir des notes des autres (Les IA qui recommandent)', lien: '/profs/ia-recommander/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module trie et calcule dans ses animations ; il ne fait pas manipuler de tableur ni de programme. Pour le point du programme, refaire un tri sur une table de votre choix prolonge la séance.",
  },
  {
    slug: 'surveillance-vie-privee',
    programme: ['Définir une donnée personnelle.'],
    objectif:
      "Montrer qu'un fichier sans nom n'est pas anonyme, que les métadonnées révèlent beaucoup, et discuter l'argument « je n'ai rien à cacher » en présentant les deux camps.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: '« Je n’ai rien à cacher »',
        consignes: [
          'Écrire la phrase au tableau. Vote à main levée : d’accord, pas d’accord, ne sait pas. Noter le résultat pour y revenir.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Le panoptique',
        consignes: [
          'Au vidéoprojecteur : régler la part de cellules regardées, puis rendre la tour opaque et remettre le curseur à 0.',
        ],
        labos: ['surveillance-vie-privee-panoptique'],
        questions: [1],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Unique dans la foule',
        consignes: [
          'Par deux : cocher une à une les informations connues et noter combien de personnes correspondent encore.',
        ],
        labos: ['surveillance-vie-privee-unique'],
        questions: [2],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Rien que des métadonnées',
        consignes: [
          'Par deux : lire le journal d’appels et écrire ce qu’on en déduit, avant de cliquer sur « Chercher à qui sont ces numéros ».',
        ],
        labos: ['surveillance-vie-privee-metadonnees'],
        questions: [3, 4],
      },
      {
        type: 'mise-en-commun',
        minutes: 12,
        titre: 'Revenir au vote',
        consignes: [
          'Lire ensemble l’étape « Je n’ai rien à cacher » : présenter l’argument de la sécurité, puis les objections.',
          'Refaire le vote de l’accroche. Corriger la feuille élève.',
        ],
        questions: [5],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Dans le panoptique, pourquoi presque tout le monde obéit-il quand la tour est opaque, même si personne ne regarde ?',
        etape: 'panoptique',
        corrige:
          "Quand on ne peut pas savoir si l'on est observé·e, on se comporte comme si on l'était toujours : la possibilité d'être vu·e suffit à changer les comportements.",
      },
      {
        q: 'Un fichier dont on a retiré les noms est-il anonyme ? Explique avec l’animation.',
        etape: 'unique',
        corrige:
          "Non. Quartier, sexe, année puis jour et mois de naissance : à chaque information, le groupe fond, jusqu'à une seule personne. C'est leur combinaison qui désigne quelqu'un, qu'on retrouve en croisant avec un autre fichier. On parle de données « pseudonymisées » plutôt qu'anonymes.",
      },
      {
        q: 'Qu’est-ce qu’une métadonnée ? Donne des exemples.',
        etape: 'metadonnees',
        corrige:
          "Une donnée qui décrit une communication sans en donner le contenu : qui appelle qui, quand, combien de temps, d'où.",
      },
      {
        q: 'Que peut-on déduire d’un journal d’appels où ne figure aucune conversation ?',
        etape: 'metadonnees',
        corrige:
          "Des relations, des habitudes et parfois la santé : dans l'animation, les numéros appelés font deviner un problème de santé, sans avoir écouté une seule conversation.",
      },
      {
        q: 'Quel argument mettent en avant les défenseurs de la surveillance ? Donne deux objections à « je n’ai rien à cacher ».',
        etape: 'rien-a-cacher',
        corrige:
          "La sécurité : prévenir des attentats, retrouver des criminels, protéger des victimes. Objections : ce qui est « à cacher » change (lois, régimes, travail) ; on ne contrôle pas ce qu'on déduit de nos données ; la vie privée protège une liberté, pas une faute.",
      },
    ],
    trace: [
      'Quand on ne peut pas savoir si l’on est observé·e, on se comporte comme si on l’était toujours : la possibilité d’être vu·e suffit à changer les comportements.',
      'Retirer le nom d’un fichier ne le rend pas anonyme : quelques informations banales, combinées, suffisent souvent à désigner une seule personne. On parle de données « pseudonymisées ».',
      'Les métadonnées disent qui parle à qui, quand et combien de temps, sans le contenu ; elles révèlent pourtant des relations, des habitudes, parfois la santé. Le débat porte sur l’équilibre entre sécurité et libertés.',
    ],
    prolongements: [
      { texte: 'Ce que voient HTTPS et le chiffrement de bout en bout (Se protéger)', lien: '/profs/se-proteger/activite/' },
      { texte: 'La vidéosurveillance algorithmique (Les IA qui voient)', lien: '/profs/ia-voir/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module ne donne pas de définition juridique de la donnée personnelle : il montre pourquoi des données sans nom permettent quand même de reconnaître quelqu'un. La définition se fait à partir du texte de référence de votre choix.",
  },
  {
    slug: 'ia-recommander',
    programme: ['Décrire comment l’information présentée par les réseaux sociaux est conditionnée par le choix préalable de ses amis.'],
    objectif:
      "Expliquer comment un système de recommandation devine des goûts à partir des notes des autres, ce qu'il cherche à maximiser, et ce que disent les recherches sur les bulles de filtre.",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Pourquoi ton fil n’est pas celui de ton voisin',
        consignes: [
          'Demander : « Pourquoi ton fil de vidéos ne ressemble-t-il pas à celui de ton voisin ou ta voisine ? Qui choisit ? » Noter les hypothèses.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Les gens qui te ressemblent',
        consignes: [
          'Par deux : noter au moins deux vidéos, lire la liste des personnes qui ressemblent et la recommandation ; changer une note.',
        ],
        labos: ['ia-recommander-voisins'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Ce qu’on optimise',
        consignes: [
          'Cocher ses thèmes, puis glisser le curseur de « ce qui te plaît » vers « le temps passé » et lire le bilan des 5 premières vidéos.',
        ],
        labos: ['ia-recommander-objectif'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'La boucle de popularité',
        consignes: ['Rejouer plusieurs fois les deux mondes et comparer les gagnants et l’inégalité.'],
        labos: ['ia-recommander-boucle'],
        questions: [4],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Une bulle autour de toi ?',
        consignes: [
          'Lire ensemble l’étape « Une bulle autour de toi ? » et le tableau « Reprendre la main » de la fin du module.',
          "Revenir aux hypothèses de l'accroche. Corriger la feuille élève.",
        ],
        questions: [5],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Comment le système peut-il te recommander une vidéo sans rien savoir de son contenu ?',
        etape: 'voisins',
        corrige:
          "C'est le filtrage collaboratif : il cherche les personnes qui ont noté comme toi, puis te propose ce qu'elles ont aimé. Il n'a besoin que des notes.",
      },
      {
        q: 'Pourquoi une vidéo toute neuve est-elle impossible à recommander de cette façon ?',
        etape: 'voisins',
        corrige: "Personne ne l'a encore vue ni notée : c'est le problème du « démarrage à froid ». Le filtrage collaboratif a besoin de beaucoup de notes.",
      },
      {
        q: 'Que cherche à maximiser un fil de recommandation ? Qu’est-ce que cela change ?',
        etape: 'objectif',
        corrige:
          "Un chiffre choisi par l'entreprise : clics, temps passé, partages. Ce qui se mesure facilement n'est pas forcément ce qui te fait du bien : dans l'animation, optimiser le temps passé fait monter des vidéos « choc », sans que personne l'ait programmé.",
      },
      {
        q: 'Pourquoi ce qui est déjà populaire le devient-il encore plus ?',
        etape: 'boucle',
        corrige:
          "Un succès précoce, même dû au hasard, attire plus d'écoutes, donc plus de recommandations, donc plus d'écoutes. Avec un classement visible, les écarts explosent et le gagnant dépend du hasard du début.",
      },
      {
        q: 'Les recherches montrent-elles que l’algorithme nous enferme dans une bulle ?',
        etape: 'bulle',
        corrige:
          "Pas de réponse simple. La séparation des informations selon les opinions existe, mais nos propres choix (amis, clics) y jouent un grand rôle. La part de l'algorithme et son effet sur nos opinions restent discutés, car ils sont difficiles à mesurer.",
      },
    ],
    trace: [
      'Le filtrage collaboratif cherche les personnes qui notent comme toi, puis te propose ce qu’elles ont aimé, sans comprendre les contenus.',
      'Un fil de recommandation pousse vers le haut un chiffre choisi par l’entreprise : clics, temps passé, partages. Montrer ce qui est déjà populaire le rend encore plus populaire.',
      'La séparation des informations selon les opinions existe, mais nos propres choix y jouent un grand rôle ; la part de l’algorithme reste discutée. En Europe, la loi impose d’expliquer les recommandations et de proposer un fil sans profilage.',
    ],
    prolongements: [
      { texte: 'Qui paie les réseaux sociaux ? (Entreprises et économie du net)', lien: '/profs/economie/activite/' },
      { texte: 'Des goûts cachés : la carte que le modèle apprend seul', lien: '/labos/ia-recommander-gouts/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
  {
    slug: 'economie',
    programme: ['Identifier les sources de revenus des entreprises de réseautage social.'],
    objectif:
      "Identifier d'où viennent les revenus de Google, Meta et Amazon, décrire une enchère publicitaire en temps réel, et nuancer la formule « si c'est gratuit, c'est toi le produit ».",
    prerequis: ['Aucun.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: '« Si c’est gratuit, c’est toi le produit »',
        consignes: ['Écrire la formule au tableau : qu’en pensent les élèves ? Qui paie les réseaux sociaux qu’ils utilisent ?'],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Une publicité aux enchères',
        consignes: [
          'Par deux : avancer pas à pas en suivant le chronomètre ; noter qui parle à qui, l’acheteur arrivé trop tard, et ce que reçoivent les perdants.',
        ],
        labos: ['economie-enchere'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'D’où vient l’argent ?',
        consignes: [
          'Cliquer sur chaque entreprise et comparer les barres ; pour Amazon, comparer « ventes » et « résultat d’exploitation ».',
        ],
        labos: ['economie-argent'],
        questions: [3, 4],
      },
      {
        type: 'manipulation',
        minutes: 8,
        titre: 'Gratuit, vraiment ?',
        consignes: ['Lire l’étape « Gratuit, vraiment ? » et relever qui peut payer à la place de l’utilisateur·rice.'],
        questions: [5],
      },
      {
        type: 'mise-en-commun',
        minutes: 10,
        titre: 'Revenir à la formule',
        consignes: [
          "Reprendre la formule de l'accroche : ce qu'elle dit de vrai, ce qu'elle oublie.",
          'Corriger la feuille élève.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Que se passe-t-il, en une fraction de seconde, quand une page avec un emplacement publicitaire s’ouvre ?',
        etape: 'enchere',
        corrige:
          "L'emplacement est mis aux enchères : des programmes se le disputent, et le plus offrant y affiche sa publicité. Ils achètent ton attention. Dans l'exemple de la norme OpenRTB, le délai est de 120 millisecondes ; qui répond trop tard est ignoré.",
      },
      {
        q: 'Pourquoi ces enchères posent-elles une question de vie privée, même pour les acheteurs qui perdent ?',
        etape: 'enchere',
        corrige:
          "Des données sur la page et sur ton appareil sont envoyées à plusieurs acheteurs, gagnants ou non. C'est pourquoi le consentement à ces échanges fait débat en Europe.",
      },
      {
        q: 'D’où vient l’essentiel de l’argent de Google et de Meta ? Et le résultat d’Amazon ?',
        etape: 'argent',
        corrige:
          "De la publicité : environ 73 % pour Google, presque tout pour Meta. Amazon vend surtout des objets, mais gagne l'essentiel de son résultat en louant des ordinateurs (le cloud).",
      },
      {
        q: 'D’où viennent ces chiffres, et quelle est leur limite ?',
        etape: 'argent',
        corrige:
          "Des rapports annuels (« 10-K ») que les entreprises cotées en Bourse aux États-Unis doivent publier : une source primaire et publique. Limite : chaque entreprise choisit comment découper ses activités.",
      },
      {
        q: 'Pourquoi la formule « si c’est gratuit, c’est toi le produit » est-elle trop simple ?',
        etape: 'gratuit',
        corrige:
          "« Gratuit » veut dire « payé par quelqu'un d'autre » : un annonceur, mais aussi des donateur·rices ou l'argent public. Une plateforme attire deux publics à la fois, et plus un service a d'utilisateur·rices, plus il vaut : cela avantage les plus gros.",
      },
    ],
    trace: [
      'À chaque page, ton attention est mise aux enchères en une fraction de seconde ; des données sur la page et sur ton appareil sont envoyées à plusieurs acheteurs.',
      'Google et Meta vivent surtout de la publicité, qui finance leurs services gratuits. Amazon gagne l’essentiel de son résultat en louant des ordinateurs. Ces chiffres viennent des rapports annuels publics des entreprises.',
      '« Gratuit » veut dire « payé par quelqu’un d’autre » : un annonceur, des donateur·rices ou l’argent public. Les effets de réseau avantagent ceux qui sont déjà gros.',
    ],
    prolongements: [
      { texte: 'Qui paie les tuyaux ? Transit et peering', lien: '/labos/economie-tuyaux/' },
      { texte: 'Ce que le fil cherche à maximiser (Les IA qui recommandent)', lien: '/profs/ia-recommander/activite/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
  {
    slug: 'ia-voir',
    programme: ['Traiter par programme une image pour la transformer en agissant sur les trois composantes de ses pixels.'],
    objectif:
      "Expliquer qu'une image numérique est un tableau de nombres (trois par pixel en couleur), comment un filtre transforme une image, et pourquoi un système d'analyse de visages peut se tromper davantage pour certains groupes.",
    prerequis: ['Savoir multiplier et additionner des nombres entiers.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée (une par élève).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'Que « voit » un ordinateur ?',
        consignes: ['Projeter une photo et demander : « Que reçoit l’ordinateur quand on lui montre cette image ? » Noter les réponses.'],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Une image, ce sont des nombres',
        consignes: [
          'Par deux : dessiner dans la grille et lire les nombres à droite (0 pour vide, 255 pour plein).',
          'Calculer combien de nombres il faut pour une photo de téléphone en couleur.',
        ],
        labos: ['ia-voir-pixels'],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Des filtres pour voir les bords',
        consignes: [
          'Essayer les quatre noyaux, comparer l’image de départ et le résultat, et lire la ligne de calcul.',
        ],
        labos: ['ia-voir-filtres'],
        questions: [3],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'Quand l’image est un visage',
        consignes: [
          'Au vidéoprojecteur : choisir chaque service testé et comparer la barre « Tout le monde » avec celles des différents groupes.',
        ],
        labos: ['ia-voir-visages'],
        questions: [4, 5],
      },
      {
        type: 'mise-en-commun',
        minutes: 8,
        titre: 'Des nombres aux décisions',
        consignes: [
          "Revenir aux réponses de l'accroche. Lire le tableau « Les IA qui voient, autour de toi » de la fin du module.",
          'Corriger la feuille élève.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 8,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Que reçoit vraiment l’ordinateur quand on lui montre une image en niveaux de gris ? Et une photo en couleur ?',
        etape: 'pixels',
        corrige:
          "Un tableau de nombres, un par pixel : dans l'animation, 0 pour vide et 255 pour plein. En couleur, trois nombres par pixel : la quantité de rouge, de vert et de bleu.",
      },
      {
        q: 'Combien de nombres faut-il pour une photo de téléphone de 12 millions de pixels, en couleur ?',
        etape: 'pixels',
        corrige: '36 millions : trois nombres (rouge, vert, bleu) pour chacun des 12 millions de pixels.',
      },
      {
        q: 'Comment fonctionne un filtre (une convolution) ? À quoi sert-il ?',
        etape: 'filtres',
        corrige:
          "On fait glisser sur l'image une petite grille de 9 coefficients et on calcule, pour chaque pixel, une somme de 9 multiplications. Selon les coefficients, on floute l'image ou on fait ressortir ses bords, où qu'ils soient.",
      },
      {
        q: 'Pourquoi est-il difficile pour une machine de reconnaître un objet dans une image ?',
        etape: 'pixels',
        corrige:
          "Le même objet, un peu décalé ou autrement éclairé, donne des nombres très différents : il faut retrouver une régularité dans des millions de nombres.",
      },
      {
        q: 'Que montre la comparaison des taux d’erreur de trois logiciels d’analyse de visages en 2018 ?',
        etape: 'visages',
        corrige:
          "Le taux d'erreur moyen semble bas, mais il est bien plus élevé pour un groupe, les femmes à peau foncée : la moyenne cache l'écart. Il vient en grande partie des photos d'entraînement, longtemps composées surtout de personnes à la peau claire.",
      },
    ],
    trace: [
      'Pour un ordinateur, une image n’est qu’un tableau de nombres : un par pixel en niveaux de gris, trois (rouge, vert, bleu) en couleur.',
      'Un filtre (une convolution) fait glisser une petite grille de 9 coefficients sur toute l’image et calcule une somme pour chaque pixel : selon les coefficients, il floute ou fait ressortir les bords.',
      'Un système d’analyse de visages peut se tromper beaucoup plus pour certains groupes, notamment à cause des photos d’entraînement ; une moyenne peut cacher cet écart.',
    ],
    prolongements: [
      { texte: 'Ce que JPEG jette sans qu’on le voie (La compression)', lien: '/modules/compression/#perte' },
      { texte: 'Un réseau qui apprend ses filtres', lien: '/labos/ia-voir-reseau/' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
    note:
      "Le module agit sur les pixels par ses animations, sans faire écrire de programme. Le point du programme demande un traitement « par programme » : cette séance prépare le travail en programmation, elle ne le remplace pas.",
  },
  {
    slug: 'couches',
    programme: ['Distinguer le rôle des protocoles IP et TCP.'],
    objectif:
      "Expliquer pourquoi on découpe le réseau en couches, nommer les quatre couches du modèle TCP/IP, et distinguer ce que font IP et TCP grâce à l'encapsulation.",
    prerequis: ['Avoir vu le trajet d’une page (séance « De l’Entrée à la page ») est utile.', NIVEAU_CURIEUX],
    materiel: { videoprojecteur: true, postes: 'un pour deux', complement: 'Feuille élève imprimée. Quelques enveloppes de tailles différentes pour l’accroche (facultatif).' },
    deroule: [
      {
        type: 'accroche',
        minutes: 5,
        titre: 'La lettre dans l’enveloppe',
        consignes: [
          'Glisser une lettre dans une enveloppe, puis dans une plus grande : qui lit quoi, de l’expéditeur au facteur ? Faire le lien avec un message qui traverse le réseau.',
        ],
      },
      {
        type: 'manipulation',
        minutes: 12,
        titre: 'Pourquoi des couches, et lesquelles',
        consignes: [
          'Par deux : lire les étapes « Pourquoi des couches ? », « Les sept couches du modèle OSI » et « Le modèle d’internet : TCP/IP ».',
        ],
        questions: [1, 2],
      },
      {
        type: 'manipulation',
        minutes: 13,
        titre: 'L’enveloppe dans l’enveloppe',
        consignes: [
          'Par deux : avancer pas à pas ; noter ce que chaque couche ajoute, ce que lit le commutateur, ce qui change au routeur.',
        ],
        labos: ['couches-encapsulation'],
        questions: [3, 4],
      },
      {
        type: 'manipulation',
        minutes: 10,
        titre: 'À chacun sa couche',
        consignes: ['Ranger chaque élément dans sa couche, puis lire la correction avant de passer au suivant.'],
        labos: ['couches-classer'],
        questions: [5],
      },
      {
        type: 'mise-en-commun',
        minutes: 8,
        titre: 'IP et TCP, côte à côte',
        consignes: [
          'Au tableau, deux colonnes : ce que fait IP, ce que fait TCP. Les remplir avec la classe.',
          'Corriger la feuille élève.',
        ],
      },
      {
        type: 'trace-ecrite',
        minutes: 7,
        titre: 'Trace écrite',
        consignes: ['Recopier ou coller la trace écrite ci-dessous.'],
      },
    ],
    questions: [
      {
        q: 'Pourquoi découpe-t-on le réseau en couches ?',
        etape: 'pourquoi',
        corrige:
          "Pour que chacune fasse un seul métier, rende service à celle du dessus et puisse changer sans toucher aux autres : ton navigateur n'a pas besoin de savoir si tu es en Wi-Fi ou sur un câble.",
      },
      {
        q: 'Combien de couches compte le modèle d’internet, et lesquelles ? Et le modèle OSI ?',
        etape: 'tcp-ip',
        corrige:
          "Le modèle TCP/IP en compte quatre : liaison, internet, transport, application. Le modèle OSI en compte sept ; il sert surtout de vocabulaire commun.",
      },
      {
        q: 'Quelles informations ajoute l’en-tête TCP ? Et l’en-tête IP ? Quel problème règle chacun ?',
        etape: 'encapsulation',
        corrige:
          "TCP (transport) ajoute les ports : il amène la demande au bon programme, sans rien perdre. IP (internet) ajoute les adresses et le TTL : il fait traverser les réseaux jusqu'au bon ordinateur.",
      },
      {
        q: 'Au passage d’un routeur, qu’est-ce qui change dans le paquet, et qu’est-ce qui ne change pas ?',
        etape: 'encapsulation',
        corrige:
          "Le TTL baisse de 1 et l'en-tête de liaison est refait, avec des adresses MAC neuves. Les adresses IP ne bougent pas : elles valent pour tout le trajet.",
      },
      {
        q: 'Dans quelle couche ranger le DNS ? Pourquoi est-ce un piège ?',
        etape: 'classer',
        corrige: "C'est une application : il sert au réseau, mais il voyage dans UDP ou TCP, comme une demande de page.",
      },
    ],
    trace: [
      'On découpe le réseau en couches pour que chacune fasse un seul métier, rende service à celle du dessus et puisse changer sans toucher aux autres. Internet utilise le modèle TCP/IP, à quatre couches : liaison, internet, transport, application.',
      'En descendant les couches, la demande reçoit un en-tête par couche : HTTP, puis TCP (les ports), IP (les adresses et le TTL), Ethernet (les adresses MAC).',
      'IP fait traverser les réseaux jusqu’au bon ordinateur : l’adresse IP vaut pour tout le trajet. TCP amène la demande au bon programme sans rien perdre.',
    ],
    prolongements: [
      { texte: 'TCP en action : la poignée de main et les paquets perdus', lien: '/labos/entree-a-la-page-liaison/' },
      { texte: 'Chaque couche sur le site : la carte des modules', lien: '/modules/couches/#carte' },
      { texte: 'Le parcours « Préparer un cours de SNT »', lien: '/parcours/snt/' },
    ],
  },
];

export const activite = (slug: string) => ACTIVITES.find((a) => a.slug === slug);
