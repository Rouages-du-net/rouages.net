// Parcours guidés : des suites ordonnées de modules, ou d'étapes précises de
// modules, pour ne pas se perdre au premier passage. Page /parcours/, bloc
// « Par où commencer ? » de l'accueil, bandeau sur les modules ouverts depuis
// un parcours (?parcours=<id>, composant BandeauParcours).
//
// Durées : mesurées sur le site construit par `npm run parcours:temps`
// (src/data/parcours-temps.json) : texte commun et niveau 🟢, sans les encarts
// repliés, à 200 mots par minute, plus 2 minutes par animation. Pour un module
// entier, la page compte en entier (chapo, « En bref », bilan) ; pour des
// étapes, seulement leurs sections. À relancer après l'ajout d'un module.
//
// Ajouter un parcours : une entrée dans PARCOURS ; le test
// tests/unit/parcours.test.ts vérifie que chaque module et chaque ancre
// existent et que les durées sont mesurées.
//
// Version anglaise (/en/paths/) : un parcours y apparaît tout seul dès que
// chacune de ses haltes est un module traduit (déclaré dans
// src/i18n/traductions.ts), à condition d'avoir ses textes anglais (champs
// `en` du parcours et de chaque halte ; le test exige ces textes dès que les
// modules sont traduits). Durées anglaises : `npm run parcours:temps:en`
// (src/data/en/parcours-temps.json), même mesure sur les pages /en/.
import temps from './parcours-temps.json';
import tempsEn from './en/parcours-temps.json';
import { duree, MOTS_PAR_MINUTE, MINUTES_PAR_ANIMATION } from '../lib/relecture-etat';
import { TRADUCTIONS, versions } from '../i18n/traductions';
import type { Langue } from '../i18n';

export interface Halte {
  /** Slug du module (src/pages/modules/<module>.astro). */
  module: string;
  /** Ancres des étapes à lire, dans l'ordre du module ; absent : le module entier. */
  etapes?: string[];
  /** Ce qu'on y gagne, et pourquoi à ce moment du parcours. */
  pourquoi: string;
  /** Intertitre facultatif (thème d'un programme, par exemple). */
  groupe?: string;
  /** Textes anglais (page /en/paths/<id>/) : à écrire quand les modules du parcours sont traduits. */
  en?: { pourquoi: string; groupe?: string };
}

export interface Parcours {
  id: string;
  titre: string;
  /** Pour qui. */
  public: string;
  /** Une ou deux phrases : l'idée du parcours. */
  resume: string;
  haltes: Halte[];
  /** Pour continuer après le parcours (page du site). */
  ensuite?: { texte: string; lien: string };
  /**
   * Textes anglais (/en/paths/), facultatifs tant que les modules du parcours
   * ne sont pas tous traduits. `ensuite` : texte du lien, qui mène à la page
   * anglaise si elle existe, sinon à la page française (« in French »).
   */
  en?: { titre: string; public: string; resume: string; ensuite?: string };
}

export const PARCOURS: Parcours[] = [
  {
    id: 'internet-en-une-heure',
    titre: 'Comprendre internet en une heure',
    public: 'Tout le monde, sans prérequis.',
    resume:
      "Un voyage complet, de la barre d'adresse au serveur, puis quatre zooms : ce que demande le navigateur, un autre usage du réseau (l'e-mail), le poids physique d'internet et qui en écrit les règles.",
    haltes: [
      {
        module: 'entree-a-la-page',
        pourquoi:
          "Le fil rouge : tout ce qui se passe en une seconde quand tu tapes une adresse. On commence par là, parce que chaque halte suivante zoome sur un morceau de ce voyage.",
        en: { pourquoi: 'The common thread: everything that happens in one second when you type an address. We start here because each of the following stops zooms in on one piece of this journey.' },
      },
      {
        module: 'client-serveur',
        etapes: ['qui-demande', 'ports', 'url'],
        pourquoi:
          "Tu viens de voir ton navigateur parler à un serveur : ici, tu apprends qui joue quel rôle, à quelle porte il frappe et ce que dit chaque morceau d'une URL.",
        en: { pourquoi: 'You have just seen your browser talk to a server: here you learn who plays which part, which door it knocks at and what each piece of a URL says.' },
      },
      {
        module: 'courriel',
        etapes: ['envoyer', 'mx', 'transport'],
        pourquoi:
          "Le web n'est qu'un usage d'internet. Suivre un e-mail montre d'autres serveurs, un autre protocole, et la même question posée au DNS que tu connais déjà.",
        en: { pourquoi: 'The web is only one use of the internet. Following an email shows you other servers, another protocol, and the same question to the DNS that you already know.' },
      },
      {
        module: 'histoire-internet',
        etapes: ['web'],
        pourquoi: "Deux usages, un même réseau : maintenant que tu les as vus, la différence entre le web et internet devient évidente.",
        en: { pourquoi: 'Two uses, one network: now that you have seen both, the difference between the web and the internet becomes obvious.' },
      },
      {
        module: 'materialite',
        etapes: ['cables', 'centres'],
        pourquoi:
          "Les paquets voyagent par de vrais câbles et arrivent dans des centres de données qui consomment électricité et eau : le « nuage » a un poids.",
        en: { pourquoi: 'Packets travel through real cables and arrive in data centres that use electricity and water: the “cloud” weighs something.' },
      },
      {
        module: 'gouvernance-technique',
        etapes: ['couches'],
        pourquoi:
          "Pour finir : personne ne « dirige » internet, mais quelqu'un écrit les règles de chaque couche. De quoi comprendre pourquoi tout ce que tu as vu marche ensemble.",
        en: { pourquoi: 'To finish: nobody “runs” the internet, but somebody writes the rules for each layer. Enough to understand why everything you have seen works together.' },
      },
    ],
    ensuite: { texte: 'Le glossaire, pour retrouver un mot croisé en route', lien: '/glossaire/' },
    en: {
      titre: 'Understanding the internet in one hour',
      public: 'Everyone, no prior knowledge needed.',
      resume:
        'A complete journey, from the address bar to the server, then four close-ups: what the browser asks for, another use of the network (email), the physical weight of the internet, and who writes its rules.',
      ensuite: 'The glossary, to look up a word you met along the way',
    },
  },
  {
    id: 'ia-sans-mystere',
    titre: "L'IA sans mystère",
    public: "Tout le monde ; utile avant de se servir d'un assistant au travail ou en classe.",
    resume:
      "Ce qu'on appelle IA, comment une machine apprend, comment écrit un assistant, qui le fabrique, et deux limites à connaître.",
    haltes: [
      {
        module: 'ia',
        pourquoi:
          "La porte d'entrée : ce qu'on range sous le mot « IA », règles ou exemples, et les grandes façons d'apprendre. Le reste du parcours s'appuie sur ce vocabulaire.",
      },
      {
        module: 'apprendre',
        pourquoi:
          "Voir un petit réseau de neurones se régler sous tes yeux enlève une bonne part du mystère, et montre pourquoi les données font le modèle.",
      },
      {
        module: 'ia-texte',
        etapes: ['prediction', 'tokens', 'generation', 'fabrication'],
        pourquoi:
          "Les assistants qui écrivent appliquent ce que tu viens de voir à une idée simple : deviner le mot suivant. Tu la manipules, puis tu découvres ce qu'il faut pour fabriquer un tel modèle.",
      },
      {
        module: 'ia-collective',
        etapes: ['annoter', 'preferer'],
        pourquoi:
          "Derrière l'IA, des personnes étiquettent des exemples et comparent des réponses : le travail qu'on ne voit pas à l'écran.",
      },
      {
        module: 'machine-pense',
        etapes: ['perroquets'],
        pourquoi:
          "Alors, ces modèles comprennent-ils ce qu'ils écrivent ? Maintenant que tu sais comment ils sont faits, tu peux peser les arguments des deux camps.",
      },
      {
        module: 'ia-trompe',
        etapes: ['injection'],
        pourquoi:
          "Une limite concrète avant de confier une tâche à un assistant : il peut obéir à une page qu'il lit plutôt qu'à toi.",
      },
    ],
    ensuite: { texte: "Toutes les IA, par ce qu'elles font", lien: '/ia/' },
  },
  {
    id: 'se-proteger',
    titre: 'Se protéger en ligne',
    public: 'Tout le monde ; à faire à plusieurs, avec ses proches.',
    resume:
      'Les gestes qui protègent le plus, dans leur ordre d’efficacité, puis ce que le chiffrement protège vraiment, ce que révèlent les métadonnées et les droits que te donne la loi.',
    haltes: [
      {
        module: 'se-proteger',
        etapes: ['mot-de-passe', 'comptes', 'double-authentification', 'arnaques'],
        pourquoi:
          "D'abord ce qui protège le plus de comptes : une phrase de passe, vérifier les fuites, une deuxième preuve, et le réflexe face à un message piégé.",
      },
      {
        module: 'courriel',
        etapes: ['preuves', 'spam'],
        pourquoi:
          "Tu viens de croiser l'hameçonnage : voici pourquoi l'adresse affichée d'un e-mail peut mentir, et ce que les serveurs vérifient pour toi.",
      },
      {
        module: 'se-proteger',
        etapes: ['qui-voit', 'mises-a-jour'],
        pourquoi:
          "Ce que le cadenas et le chiffrement de bout en bout cachent, et ce qu'ils laissent voir ; puis les deux réflexes contre les rançongiciels : mettre à jour, sauvegarder.",
      },
      {
        module: 'surveillance-vie-privee',
        etapes: ['rien-a-cacher', 'metadonnees'],
        pourquoi:
          "Le chiffrement cache le contenu, pas qui parle à qui : pour répondre à « je n'ai rien à cacher », regarde ce que révèlent des données sans aucun message.",
      },
      {
        module: 'etats-regulation',
        etapes: ['donnees'],
        pourquoi: 'La loi te protège aussi : tes droits sur tes données (RGPD), et comment les faire valoir.',
      },
    ],
    ensuite: { texte: 'Vrai ou faux : la navigation privée rend-elle anonyme, et autres idées reçues', lien: '/vrai-ou-faux/' },
  },
  {
    id: 'qui-decide',
    titre: 'Qui décide sur internet ?',
    public: 'Curieux·ses de politique du numérique, à partir du lycée.',
    resume:
      "Trois pouvoirs qui se croisent : celles et ceux qui écrivent les règles techniques, les États qui font les lois, les entreprises qui paient les tuyaux et vendent l'attention.",
    haltes: [
      {
        module: 'gouvernance-technique',
        pourquoi:
          "On commence par les règles du réseau lui-même : qui écrit les protocoles, distribue les adresses et tient la racine des noms, sans roi ni vote.",
      },
      {
        module: 'etats-regulation',
        pourquoi:
          'Puis les États : RGPD, DSA, AI Act, neutralité du net, blocages et coupures. Tu verras les lois buter sur les règles techniques de la halte précédente.',
      },
      {
        module: 'economie',
        etapes: ['tuyaux', 'argent', 'monopoles', 'normes'],
        pourquoi:
          "Les entreprises pèsent autant que les États : qui paie les câbles, d'où vient l'argent, ce que peuvent les autorités face à un géant, et comment une entreprise dominante écrit elle-même la règle.",
      },
      {
        module: 'technique-neutre',
        etapes: ['code'],
        pourquoi:
          "Une idée pour relier le tout : le code lui-même fait la loi, en permettant ou en empêchant, quelle que soit l'intention de qui l'a écrit.",
      },
    ],
    ensuite: { texte: 'Les institutions : fiches et carte de qui finance, nomme ou contrôle qui', lien: '/institutions/' },
  },
  {
    id: 'snt',
    titre: 'Préparer un cours de SNT',
    public: 'Enseignant·es de SNT (seconde) et leurs élèves.',
    resume:
      "Une étape de module pour chaque point du programme de 2019 que le site traite, dans l'ordre des thèmes du programme. Les durées sont celles d'une lecture, pas d'une séance. État au 18 décembre 2026 : ce programme est en cours de refonte, le Coin des profs suit le projet.",
    haltes: [
      {
        groupe: 'Internet',
        module: 'entree-a-la-page',
        etapes: ['nom', 'liaison', 'voyage'],
        pourquoi:
          "Retrouver une adresse IP à partir d'un nom, distinguer le rôle d'IP et de TCP, comprendre le routage et ses limites : trois points du programme, avec des animations pour le vidéoprojecteur.",
      },
      {
        groupe: 'Internet',
        module: 'materialite',
        etapes: ['cables'],
        pourquoi: 'Les réseaux physiques, câbles sous-marins compris : de quoi caractériser des réseaux filaires ou non, rapides ou lents.',
      },
      {
        groupe: 'Le Web',
        module: 'client-serveur',
        etapes: ['url', 'http'],
        pourquoi: "Décomposer l'URL d'une page, puis le contenu d'une requête HTTP et ses paramètres.",
      },
      {
        groupe: 'Le Web',
        module: 'histoire-internet',
        etapes: ['web'],
        pourquoi: "Les étapes du développement du web, et pourquoi le web n'est pas internet.",
      },
      {
        groupe: 'Le Web',
        module: 'pagerank',
        etapes: ['surfeur', 'ferme'],
        pourquoi: "Analyser de façon critique les résultats d'un moteur de recherche, à partir du calcul qui les classe et des façons de le tromper.",
      },
      {
        groupe: 'Le Web',
        module: 'se-proteger',
        etapes: ['arnaques', 'qui-voit'],
        pourquoi: 'Sécuriser sa navigation : reconnaître un faux site, puis savoir ce que HTTPS protège et ce qu’il laisse voir.',
      },
      {
        groupe: 'Les réseaux sociaux',
        module: 'economie',
        etapes: ['argent', 'gratuit'],
        pourquoi: 'Les sources de revenus des entreprises de réseautage social, au-delà de la formule « c’est toi le produit ».',
      },
      {
        groupe: 'Les réseaux sociaux',
        module: 'ia-recommander',
        etapes: ['voisins', 'bulle'],
        pourquoi: "Comment ce qu'on te montre dépend de qui te ressemble, et ce que disent les recherches sur les bulles.",
      },
      {
        groupe: 'Les données structurées et leur traitement',
        module: 'classer-notes',
        etapes: ['moyenne'],
        pourquoi: 'Un calcul et un tri sur une table de notes, et pourquoi classer par la moyenne trompe.',
      },
      {
        groupe: 'Les données structurées et leur traitement',
        module: 'surveillance-vie-privee',
        etapes: ['unique'],
        pourquoi: "Définir une donnée personnelle : un fichier sans nom n'est pas anonyme pour autant.",
      },
      {
        groupe: 'Les données structurées et leur traitement',
        module: 'cloud',
        etapes: ['photo'],
        pourquoi: 'Utiliser un stockage dans le nuage et régler la synchronisation de son téléphone : où vont vraiment les fichiers, en combien de copies, et qui garde la clé.',
      },
      {
        groupe: 'Les données structurées et leur traitement',
        module: 'materialite',
        etapes: ['centres'],
        pourquoi: 'La consommation énergétique des centres de données, ses causes et ses ordres de grandeur.',
      },
      {
        groupe: 'Localisation, cartographie et mobilité',
        module: 'ia-chercher',
        etapes: ['chemin'],
        pourquoi: "Un calcul d'itinéraire vu comme un problème sur un graphe, pas à pas.",
      },
      {
        groupe: 'Localisation, cartographie et mobilité',
        module: 'construire-ensemble',
        etapes: ['cartographier'],
        pourquoi: 'Contribuer à OpenStreetMap : comment des bénévoles dessinent ensemble la carte d’une catastrophe.',
      },
      {
        groupe: 'Informatique embarquée et objets connectés',
        module: 'ia-agir',
        etapes: ['boucle'],
        pourquoi: 'Capteurs, décision, actionneurs : la boucle de contrôle d’un robot, et pourquoi le retard compte.',
      },
      {
        groupe: 'La photographie numérique',
        module: 'ia-voir',
        etapes: ['pixels'],
        pourquoi: 'Une image, ce sont des nombres : les trois composantes de chaque pixel, à modifier soi-même.',
      },
      {
        groupe: 'La photographie numérique',
        module: 'compression',
        etapes: ['perte'],
        pourquoi: "Une étape de la construction de l'image finale : ce que JPEG jette sans qu'on le voie.",
      },
    ],
    ensuite: { texte: 'Le Coin des profs : fiches par module, programmes, questions pour la classe', lien: '/profs/' },
  },
  {
    id: 'du-transistor-a-la-page',
    titre: 'Du transistor à la page web',
    public: 'Curieux·ses qui veulent tout comprendre de bas en haut ; NSI, BTS SIO.',
    resume:
      "On monte les étages un à un : l'ordinateur, la langue des 0 et des 1, les adresses du réseau, la conversation entre machines, puis tout ensemble dans le voyage d'une page.",
    haltes: [
      {
        module: 'ordinateur',
        pourquoi:
          "On part du bas : un interrupteur sans doigt, des portes logiques, une mémoire, un processeur qui suit un programme. Tout le reste est construit là-dessus.",
      },
      {
        module: 'bases',
        pourquoi:
          "Le processeur ne manie que des 0 et des 1 : apprendre à lire le binaire et l'hexadécimal, la langue des adresses qui arrivent juste après.",
      },
      {
        module: 'adresses-ip',
        etapes: ['ipv4', 'masque'],
        pourquoi: 'Une adresse IPv4, ce sont 32 bits : ce que tu sais du binaire sert à lire une adresse et son masque.',
      },
      {
        module: 'client-serveur',
        etapes: ['qui-demande', 'ports', 'http'],
        pourquoi: 'Des machines qui ont une adresse peuvent se parler : qui demande, qui répond, sur quel port et avec quels mots.',
      },
      {
        module: 'entree-a-la-page',
        pourquoi:
          "Tout s'assemble : du nom tapé dans la barre d'adresse aux pixels à l'écran, chaque étage que tu as monté entre en jeu.",
      },
    ],
    ensuite: { texte: 'Linux : fichiers, droits, comptes et SSH, pour passer de l’autre côté du serveur', lien: '/modules/linux/' },
  },
  {
    id: 'couches',
    titre: 'Les couches du réseau, de bas en haut',
    public: 'Curieux·ses qui ont entendu parler du « modèle OSI » ; NSI, BTS SIO.',
    resume:
      "On découvre d'abord le principe des couches, puis on les monte une à une avec les modules qui les racontent : le câble et l'onde, le réseau local, les adresses, la conversation, le chiffrement, l'application.",
    haltes: [
      {
        module: 'couches',
        etapes: ['pourquoi', 'osi', 'tcp-ip', 'encapsulation'],
        pourquoi: "La carte avant le voyage : pourquoi on découpe en couches, les sept d'OSI, les quatre d'internet, et une requête qui gagne une enveloppe à chaque étage.",
        en: { pourquoi: 'The map before the journey: why the network is split into layers, the seven of OSI, the four of the internet, and a request that gains an envelope on every floor.' },
      },
      {
        module: 'materialite',
        etapes: ['cables'],
        pourquoi: 'Couche 1, côté câble : les bits voyagent dans des fibres et des câbles bien réels, jusque sous les océans.',
        en: { pourquoi: 'Layer 1, the cable side: bits travel through very real fibres and cables, all the way under the oceans.' },
      },
      {
        module: 'ondes',
        etapes: ['modulation', 'ecouter'],
        pourquoi: "Couches 1 et 2, côté air : mettre des bits sur une onde, puis partager le même canal sans que tout le monde parle en même temps.",
        en: { pourquoi: 'Layers 1 and 2, the air side: putting bits on a radio wave, then sharing the same channel without everyone talking at once.' },
      },
      {
        module: 'entree-a-la-page',
        etapes: ['box'],
        pourquoi: 'Couche 2 chez toi : ta box, le réseau local, les adresses privées et la traduction d’adresses (NAT).',
        en: { pourquoi: 'Layer 2 at home: your box, the local network, private addresses and network address translation (NAT).' },
      },
      {
        module: 'adresses-ip',
        etapes: ['ipv4', 'masque'],
        pourquoi: 'Couche 3 : l’adresse IP qui permet de trouver une machine n’importe où, et le masque qui dit qui est sur le même réseau.',
        en: { pourquoi: 'Layer 3: the IP address that lets you find a machine anywhere, and the mask that tells who is on the same network.' },
      },
      {
        module: 'entree-a-la-page',
        etapes: ['liaison', 'cadenas'],
        pourquoi: 'Couche 4, puis le chiffrement : TCP ouvre une liaison fiable, TLS la rend secrète. On voit TLS déborder des cases du modèle.',
        en: { pourquoi: 'Layer 4, then encryption: TCP opens a reliable connection, TLS makes it secret. You will see TLS spill over the boxes of the model.' },
      },
      {
        module: 'client-serveur',
        etapes: ['ports', 'http'],
        pourquoi: 'Tout en haut, la couche application : les ports pour trouver le bon programme, et HTTP, les mots que s’échangent navigateur et serveur.',
        en: { pourquoi: 'At the very top, the application layer: ports to find the right program, and HTTP, the words that browser and server exchange.' },
      },
      {
        module: 'couches',
        etapes: ['debords', 'carte'],
        pourquoi: 'Retour à la carte : là où le modèle ne colle pas à la réalité, et la liste des modules pour approfondir chaque couche.',
        en: { pourquoi: 'Back to the map: where the model does not fit reality, and the list of modules for going deeper into each layer.' },
      },
    ],
    ensuite: { texte: 'Le voyage d’un e-mail, pour voir toutes les couches au service d’une autre application', lien: '/modules/courriel/' },
    en: {
      titre: 'The layers of the network, from the bottom up',
      public: 'Curious people who have heard of the “OSI model”; computer science and IT students.',
      resume:
        'First the idea of layers, then we climb them one by one with the modules that tell their story: the cable and the radio wave, the local network, addresses, the conversation, encryption, the application.',
      ensuite: 'The journey of an email, to see all the layers at work for another application',
    },
  },
];

// ——— Calculs ———

interface Mesure { mots: number; animations: number }
interface TempsModule extends Mesure { titre: string; etapes: Record<string, Mesure & { titre: string }> }
const TEMPS: Record<Langue, Record<string, TempsModule>> = {
  fr: (temps as { modules: Record<string, TempsModule> }).modules,
  en: (tempsEn as { modules: Record<string, TempsModule> }).modules,
};

const minutes = (m: Mesure) => Math.ceil(m.mots / MOTS_PAR_MINUTE + m.animations * MINUTES_PAR_ANIMATION);
const prefixe = (langue: Langue) => (langue === 'en' ? '/en' : '');

/** Mesure d'un module (undefined s'il n'a pas été mesuré : relancer npm run parcours:temps, ou parcours:temps:en). */
export const tempsModule = (slug: string, langue: Langue = 'fr'): TempsModule | undefined => TEMPS[langue][slug];

/** Titre du module, dans la langue demandée. */
export const titreModule = (slug: string, langue: Langue = 'fr') => TEMPS[langue][slug]?.titre ?? slug;

/** Étapes de la halte : ancre, titre, lien. */
export function etapesHalte(h: Halte, parcours?: string, langue: Langue = 'fr') {
  return (h.etapes ?? []).map((ancre) => ({
    ancre,
    titre: TEMPS[langue][h.module]?.etapes[ancre]?.titre ?? ancre,
    lien: `${prefixe(langue)}/modules/${h.module}/${parcours ? `?parcours=${parcours}` : ''}#${ancre}`,
  }));
}

/**
 * Lien de la halte : le module, ou sa première étape. Avec un parcours, le
 * lien porte ?parcours=<id>, que lit le bandeau du module (BandeauParcours).
 */
export const lienHalte = (h: Halte, parcours?: string, langue: Langue = 'fr') =>
  `${prefixe(langue)}/modules/${h.module}/${parcours ? `?parcours=${parcours}` : ''}${h.etapes?.length ? `#${h.etapes[0]}` : ''}`;

/** Minutes de lecture de la halte (module entier ou somme de ses étapes). */
export function minutesHalte(h: Halte, langue: Langue = 'fr'): number {
  const t = TEMPS[langue][h.module];
  if (!t) return 0;
  if (!h.etapes?.length) return minutes(t);
  return h.etapes.reduce((s, e) => s + (t.etapes[e] ? minutes(t.etapes[e]) : 0), 0);
}

/** Minutes de lecture du parcours : somme des haltes. */
export const minutesParcours = (p: Parcours, langue: Langue = 'fr') => p.haltes.reduce((s, h) => s + minutesHalte(h, langue), 0);

/** Durée en anglais : « 45 min », « 1 hr », « 1 hr 5 min ». */
export function dureeEn(m: number): string {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return m % 60 === 0 ? `${h} hr` : `${h} hr ${m % 60} min`;
}

/** Durée dans la langue de la page. */
export const dureeLisible = (m: number, langue: Langue = 'fr') => (langue === 'en' ? dureeEn(m) : duree(m));

/** Durée affichée : arrondie aux 5 minutes supérieures (« 1 h 05 », « 30 min » ; « 1 hr 5 min »). */
export const dureeParcours = (p: Parcours, langue: Langue = 'fr') => dureeLisible(Math.ceil(minutesParcours(p, langue) / 5) * 5, langue);

export { duree };

export const parcoursParId = (id: string) => PARCOURS.find((p) => p.id === id);

// ——— Version anglaise ———

/** Slugs des modules traduits en anglais (src/i18n/traductions.ts). */
export function modulesTraduits(): Set<string> {
  return new Set(TRADUCTIONS.map((t) => t.en.match(/^\/en\/modules\/([^/]+)\/$/)?.[1]).filter((s): s is string => !!s));
}

/** Toutes les haltes du parcours sont-elles des modules traduits ? */
export const parcoursTraduisible = (p: Parcours, traduits: Set<string> = modulesTraduits()) =>
  p.haltes.every((h) => traduits.has(h.module));

/** A-t-il ses textes anglais (parcours et chaque halte) ? */
export const textesAnglaisComplets = (p: Parcours) => !!p.en && p.haltes.every((h) => !!h.en?.pourquoi);

/**
 * Parcours publiés en anglais (/en/paths/) : ceux dont chaque halte est un
 * module traduit et qui ont leurs textes anglais. Calculé à chaque
 * construction : un parcours apparaît dès que son dernier module est traduit.
 */
export const parcoursAnglais = (liste: Parcours[] = PARCOURS, traduits: Set<string> = modulesTraduits()) =>
  liste.filter((p) => parcoursTraduisible(p, traduits) && textesAnglaisComplets(p));

/** Textes du parcours dans la langue demandée (l'anglais suppose textesAnglaisComplets). */
export function textesParcours(p: Parcours, langue: Langue = 'fr') {
  const en = langue === 'en' && p.en;
  let ensuite: { texte: string; lien: string; enFrancais: boolean } | undefined;
  if (p.ensuite) {
    // Lien vers la page anglaise si elle existe ; sinon la page française, signalée « in French ».
    const [, chemin, suite] = p.ensuite.lien.match(/^([^?#]*)(.*)$/)!;
    const cheminEn = en ? versions(chemin)?.en : undefined;
    ensuite = {
      texte: en ? (en.ensuite ?? p.ensuite.texte) : p.ensuite.texte,
      lien: cheminEn ? cheminEn + suite : p.ensuite.lien,
      enFrancais: !!en && !cheminEn,
    };
  }
  return {
    titre: en ? en.titre : p.titre,
    public: en ? en.public : p.public,
    resume: en ? en.resume : p.resume,
    ensuite,
    lien: en ? `/en/paths/${p.id}/` : `/parcours/${p.id}/`,
  };
}

/** « Pourquoi » et intertitre de la halte dans la langue demandée. */
export const textesHalte = (h: Halte, langue: Langue = 'fr') =>
  langue === 'en' && h.en ? { pourquoi: h.en.pourquoi, groupe: h.en.groupe ?? h.groupe } : { pourquoi: h.pourquoi, groupe: h.groupe };

/** Pages d'un parcours publié dans les deux langues : /parcours/<id>/ ↔ /en/paths/<id>/ (hreflang, lien « English »). */
export function versionsParcours(chemin: string, liste: Parcours[] = parcoursAnglais()): Record<Langue, string> | null {
  const id = chemin.match(/^(?:\/parcours|\/en\/paths)\/([^/]+)\/?$/)?.[1];
  return id && liste.some((p) => p.id === id) ? { fr: `/parcours/${id}/`, en: `/en/paths/${id}/` } : null;
}

/**
 * Données du bandeau « halte n sur N » d'un module (BandeauParcours) : les
 * parcours de la langue qui passent par ce module, avec leurs haltes.
 */
export function donneesBandeau(module: string, langue: Langue = 'fr', liste: Parcours[] = langue === 'en' ? parcoursAnglais() : PARCOURS) {
  const guillemets = (x: string) => (langue === 'en' ? `“${x}”` : `« ${x} »`);
  return Object.fromEntries(
    liste.filter((p) => p.haltes.some((h) => h.module === module)).map((p) => {
      const textes = textesParcours(p, langue);
      return [
        p.id,
        {
          titre: textes.titre,
          lien: textes.lien,
          haltes: p.haltes.map((h) => {
            const etapes = etapesHalte(h, undefined, langue);
            return {
              module: h.module,
              etapes: h.etapes ?? [],
              lien: lienHalte(h, p.id, langue),
              titre: etapes.length ? `${guillemets(etapes[0].titre)} (${titreModule(h.module, langue)})` : titreModule(h.module, langue),
            };
          }),
        },
      ];
    }),
  );
}
