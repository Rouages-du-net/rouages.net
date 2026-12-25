// Données et calculs du module « Le cloud : l'ordinateur de quelqu'un d'autre ».
// Sources : docs/sources/cloud.md. Testé par tests/unit/cloud.test.ts.

export const fr = (x: number, d = 0) =>
  x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });

// ---------------------------------------------------------------------------
// Étape 0 : le voyage d'une photo (animation Voyage)

export type EtatZone = 'vide' | 'copie' | 'panne';
export interface EtapeVoyage {
  /** Où en est la photo : sur le téléphone, en route, arrivée dans la région. */
  photo: 'telephone' | 'chiffree' | 'route' | 'region';
  /** État des trois zones de la région (A, B, C). */
  zones: [EtatZone, EtatZone, EtatZone];
  /** La région entière est-elle injoignable ? */
  regionCoupee: boolean;
  /** La photo reste-t-elle lisible depuis ton téléphone ? */
  lisible: boolean;
  texte: string;
}

export const VOYAGE: EtapeVoyage[] = [
  {
    photo: 'telephone', zones: ['vide', 'vide', 'vide'], regionCoupee: false, lisible: true,
    texte: 'Tu prends une photo : environ 3 Mo, rangés dans la mémoire de ton téléphone. Pour l’instant, elle n’existe qu’à un seul endroit : si tu perds le téléphone, tu la perds.',
  },
  {
    photo: 'chiffree', zones: ['vide', 'vide', 'vide'], regionCoupee: false, lisible: true,
    texte: 'La sauvegarde est activée. Le téléphone chiffre la photo avec une clé : sans cette clé, les octets ne ressemblent à rien. Qui garde la clé ? Le fournisseur, dans le réglage par défaut des grands services ; toi seul·e, avec le chiffrement de bout en bout.',
  },
  {
    photo: 'route', zones: ['vide', 'vide', 'vide'], regionCoupee: false, lisible: true,
    texte: 'La photo chiffrée part par ta box ou l’antenne, puis par les câbles d’internet, dans une connexion TLS (le cadenas). Destination : un centre de données du fournisseur, ou d’un prestataire qu’il loue.',
  },
  {
    photo: 'region', zones: ['copie', 'copie', 'copie'], regionCoupee: false, lisible: true,
    texte: 'Elle arrive dans une « région » : un groupe de centres de données, répartis en zones séparées de plusieurs kilomètres, chacune avec son électricité et son réseau. Le service range une copie dans au moins trois zones.',
  },
  {
    photo: 'region', zones: ['copie', 'panne', 'copie'], regionCoupee: false, lisible: true,
    texte: 'Un incendie détruit un bâtiment de la zone B. Ta photo est toujours là : il en reste deux copies, dans les zones A et C, et le service en refait une troisième ailleurs. C’est pour cela qu’on copie dans des bâtiments distincts.',
  },
  {
    photo: 'region', zones: ['copie', 'copie', 'copie'], regionCoupee: true, lisible: false,
    texte: 'Autre jour, autre panne : une erreur de logiciel rend toute la région injoignable. Les copies sont intactes, mais personne ne peut les lire tant que la région ne répond plus. Seules les données copiées dans une autre région restent accessibles.',
  },
];

// ---------------------------------------------------------------------------
// Étape 1 : partager une machine (animation Partage)

export type TypeBloc = 'materiel' | 'hyperviseur' | 'noyau' | 'appli' | 'fonction' | 'libre';
export interface Bloc { nom: string; type: TypeBloc }
export interface EtapePartage {
  titre: string;
  /** Couches, de bas en haut ; chaque couche est une rangée de blocs côte à côte. */
  couches: Bloc[][];
  partage: string;
  isole: string;
  texte: string;
}

export const PARTAGE: EtapePartage[] = [
  {
    titre: 'Une machine, un client',
    couches: [
      [{ nom: 'Serveur : processeurs, mémoire, disques, carte réseau', type: 'materiel' }],
      [{ nom: 'Système d’exploitation (Linux)', type: 'noyau' }],
      [{ nom: 'Site de la boulangerie', type: 'appli' }, { nom: 'inutilisé', type: 'libre' }, { nom: 'inutilisé', type: 'libre' }],
    ],
    partage: 'rien : la machine entière appartient à un seul client',
    isole: 'tout, mais au prix fort',
    texte: 'Un serveur physique, un système, un site. Le site de la boulangerie n’occupe qu’une petite partie de la machine : le reste du temps, les processeurs attendent. C’est cher et gaspilleur.',
  },
  {
    titre: 'Des machines virtuelles',
    couches: [
      [{ nom: 'Serveur physique', type: 'materiel' }],
      [{ nom: 'Hyperviseur', type: 'hyperviseur' }],
      [{ nom: 'Noyau A', type: 'noyau' }, { nom: 'Noyau B', type: 'noyau' }, { nom: 'Noyau C', type: 'noyau' }],
      [{ nom: 'Boulangerie', type: 'appli' }, { nom: 'Mairie', type: 'appli' }, { nom: 'Jeu en ligne', type: 'appli' }],
    ],
    partage: 'le serveur physique et l’hyperviseur',
    isole: 'chaque client a son propre système, avec son propre noyau',
    texte: 'Un logiciel, l’hyperviseur, découpe le serveur en trois machines virtuelles. Chacune croit avoir son processeur, sa mémoire et son disque, et démarre son propre système. Trois clients qui ne se connaissent pas partagent le même serveur.',
  },
  {
    titre: 'Ce qui est partagé, ce qui est isolé',
    couches: [
      [{ nom: 'Serveur physique (partagé)', type: 'materiel' }],
      [{ nom: 'Hyperviseur (partagé)', type: 'hyperviseur' }],
      [{ nom: 'Noyau A (isolé)', type: 'noyau' }, { nom: 'Noyau B (isolé)', type: 'noyau' }, { nom: 'Noyau C (isolé)', type: 'noyau' }],
      [{ nom: 'Boulangerie', type: 'appli' }, { nom: 'Mairie', type: 'appli' }, { nom: 'Jeu en ligne', type: 'appli' }],
    ],
    partage: 'le matériel : si le jeu en ligne fait tourner les processeurs à fond, ses voisins peuvent ralentir',
    isole: 'la mémoire et les fichiers : une machine virtuelle ne peut pas lire ceux de sa voisine, sauf faille de l’hyperviseur',
    texte: 'La frontière est tenue par l’hyperviseur, aidé par le processeur. Une panne ou un virus dans la machine de la mairie reste chez la mairie. Mais tout le monde dépend du même serveur : s’il tombe, les trois tombent.',
  },
  {
    titre: 'Des conteneurs',
    couches: [
      [{ nom: 'Serveur (ou machine virtuelle)', type: 'materiel' }],
      [{ nom: 'Un seul noyau Linux, partagé', type: 'noyau' }],
      [
        { nom: 'Site', type: 'appli' }, { nom: 'Base de données', type: 'appli' }, { nom: 'Recherche', type: 'appli' },
        { nom: 'Paiement', type: 'appli' }, { nom: 'Images', type: 'appli' }, { nom: 'Courriel', type: 'appli' },
      ],
    ],
    partage: 'le noyau du système : tous les conteneurs lui parlent directement',
    isole: 'ce que chaque conteneur voit : ses fichiers, ses processus, son réseau, et sa part limitée de processeur et de mémoire',
    texte: 'Un conteneur n’a pas de système à démarrer : c’est un groupe de programmes à qui le noyau montre une vue à part. Il démarre en une seconde environ, et une machine en fait tourner beaucoup. En échange, l’isolement est plus faible : tous partagent le même noyau.',
  },
  {
    titre: 'Sans serveur ? (« serverless »)',
    couches: [
      [{ nom: 'Serveurs du fournisseur', type: 'materiel' }],
      [{ nom: 'Machines virtuelles et conteneurs, gérés par le fournisseur', type: 'hyperviseur' }],
      [{ nom: 'fonction « réduire la photo »', type: 'fonction' }, { nom: 'fonction « envoyer le reçu »', type: 'fonction' }, { nom: 'en attente', type: 'libre' }],
    ],
    partage: 'tout ce qui est sous ton code, que tu ne vois plus',
    isole: 'chaque exécution de ta fonction, lancée à la demande',
    texte: 'Dernier étage : tu ne loues plus de machine du tout. Tu confies une fonction au fournisseur, qui la lance quand un événement arrive (une photo déposée, un clic) et facture le temps de calcul. Les serveurs n’ont pas disparu : ce sont les siens.',
  },
];

// ---------------------------------------------------------------------------
// Étape 2 : qui gère quoi ? (animation QuiGere)

export type Qui = 'toi' | 'fournisseur';
export interface Couche { cle: string; nom: string }
export const COUCHES: Couche[] = [
  { cle: 'donnees', nom: 'Les données (ce que tu y mets, qui y a accès)' },
  { cle: 'appli', nom: 'L’application' },
  { cle: 'execution', nom: 'L’environnement d’exécution (langage, bibliothèques)' },
  { cle: 'systeme', nom: 'Le système d’exploitation' },
  { cle: 'virtualisation', nom: 'La virtualisation (hyperviseur)' },
  { cle: 'serveurs', nom: 'Les serveurs physiques' },
  { cle: 'stockage', nom: 'Les disques' },
  { cle: 'reseau', nom: 'Le réseau du centre de données' },
  { cle: 'batiment', nom: 'Le bâtiment, l’électricité, le refroidissement' },
];

export interface Modele { cle: string; nom: string; exemple: string; reponses: Record<string, Qui>; notes: Record<string, string> }

const tout = (q: Qui) => Object.fromEntries(COUCHES.map((c) => [c.cle, q])) as Record<string, Qui>;

export const MODELES: Modele[] = [
  {
    cle: 'local', nom: 'Chez toi', exemple: 'un serveur dans le placard du club de foot',
    reponses: tout('toi'),
    notes: { batiment: 'Le placard, la prise et la climatisation sont aussi à ta charge.' },
  },
  {
    cle: 'iaas', nom: 'IaaS', exemple: 'louer une machine virtuelle',
    reponses: { ...tout('fournisseur'), donnees: 'toi', appli: 'toi', execution: 'toi', systeme: 'toi' },
    notes: {
      systeme: 'Tu choisis le système, tu l’installes et tu fais ses mises à jour : c’est toi qui le contrôles, selon la définition du NIST.',
      reseau: 'Tu règles parfois un peu de réseau (un pare-feu de ta machine), mais pas le réseau du centre.',
    },
  },
  {
    cle: 'paas', nom: 'PaaS', exemple: 'déposer ton code sur une plateforme qui le fait tourner',
    reponses: { ...tout('fournisseur'), donnees: 'toi', appli: 'toi' },
    notes: {
      execution: 'Tu choisis parmi les langages et bibliothèques que le fournisseur propose ; il les installe et les tient à jour.',
      systeme: 'Tu ne vois plus le système : la plateforme s’en occupe.',
    },
  },
  {
    cle: 'saas', nom: 'SaaS', exemple: 'une messagerie en ligne, un traitement de texte dans le navigateur',
    reponses: { ...tout('fournisseur'), donnees: 'toi' },
    notes: {
      donnees: 'Même en SaaS, c’est toi qui décides quoi y mettre et avec qui le partager. Le fournisseur garde les disques, et souvent les clés.',
      appli: 'Tu règles quelques préférences, mais l’application est celle du fournisseur : il décide de ses fonctions et de ses mises à jour.',
    },
  },
];

/** Corrige une grille de réponses (absent = pas répondu). */
export function corriger(modele: Modele, reponses: Partial<Record<string, Qui>>) {
  return COUCHES.map((c) => ({
    cle: c.cle,
    attendu: modele.reponses[c.cle],
    donne: reponses[c.cle],
    juste: reponses[c.cle] === modele.reponses[c.cle],
  }));
}

// ---------------------------------------------------------------------------
// Étape 3 : élasticité (animation Elasticite)
//
// Un site de billetterie (fictif) sur une journée, heure par heure. La charge
// est en milliers de visiteur·ses simultané·es ; un serveur en sert 1 000.
// L'ouverture des ventes d'un concert, à 10 h, fait un pic soudain.

export const CHARGE = [0.4, 0.3, 0.2, 0.2, 0.2, 0.3, 0.6, 1, 1.8, 2.2, 9.5, 7, 3.5, 2.6, 2.4, 2.3, 2.5, 3, 3.6, 4, 3.4, 2.4, 1.4, 0.8];
export const CAPACITE = 1;
/** Marge que garde la mise à l'échelle automatique (20 %). */
export const MARGE_AUTO = 0.2;
export const HEURE_PIC = 10;

export type Strategie = 'fixe' | 'auto' | 'prevu';

/** Serveurs allumés à chaque heure. */
export function serveurs(strategie: Strategie, fixes = 4): number[] {
  if (strategie === 'fixe') return CHARGE.map(() => fixes);
  const besoin = (c: number) => Math.max(1, Math.ceil((c * (1 + MARGE_AUTO)) / CAPACITE));
  // La mise à l'échelle automatique réagit à ce qu'elle a mesuré l'heure d'avant :
  // allumer un serveur prend quelques minutes, un pic soudain la prend de court.
  const auto = CHARGE.map((_, h) => besoin(CHARGE[(h + CHARGE.length - 1) % CHARGE.length]));
  if (strategie === 'prevu') auto[HEURE_PIC] = Math.max(auto[HEURE_PIC], besoin(CHARGE[HEURE_PIC]));
  return auto;
}

export interface Bilan { serveursHeures: number; heuresSaturees: number; nonServis: number; partNonServie: number; maxServeurs: number }

export function bilan(n: number[]): Bilan {
  let nonServis = 0, heuresSaturees = 0;
  CHARGE.forEach((c, h) => {
    const manque = Math.max(0, c - n[h] * CAPACITE);
    if (manque > 1e-9) { heuresSaturees++; nonServis += manque; }
  });
  const total = CHARGE.reduce((a, b) => a + b, 0);
  return {
    serveursHeures: n.reduce((a, b) => a + b, 0),
    heuresSaturees,
    nonServis,
    partNonServie: nonServis / total,
    maxServeurs: Math.max(...n),
  };
}
