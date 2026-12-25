// Carte « chaque couche sur le site » du module « Les couches du réseau » :
// pour chaque couche du modèle OSI, les modules (et leurs étapes) qui la
// traitent. tests/unit/couches.test.ts vérifie que chaque module et chaque
// ancre existent.
//
// TODO intégration : le module « Les ondes : Wi-Fi, 4G, 5G » (slug `ondes`) est
// écrit en parallèle. Tant que src/pages/modules/ondes.astro n'existe pas, la
// page affiche son titre sans lien (voir A_VENIR) ; à l'intégration, ajouter
// l'ancre de l'étape la plus pertinente et retirer `ondes` de A_VENIR.

export interface Renvoi {
  slug: string;
  ancre?: string;
  titre: string;
  /** Ce qu'on y trouve sur cette couche. */
  quoi: string;
}

export interface LigneCarte {
  couche: number;
  nom: string;
  renvois: Renvoi[];
  /** Quand aucun module ne traite la couche : pourquoi. */
  note?: string;
}

/** Modules annoncés mais pas encore dans ce dépôt : affichés sans lien. */
export const A_VENIR = ['ondes'];

export const CARTE: LigneCarte[] = [
  {
    couche: 7, nom: 'Application',
    renvois: [
      { slug: 'client-serveur', ancre: 'http', titre: 'Client et serveur', quoi: 'une conversation HTTP, ligne par ligne' },
      { slug: 'client-serveur', ancre: 'transferts', titre: 'Client et serveur', quoi: 'FTP, FTPS et SFTP' },
      { slug: 'entree-a-la-page', ancre: 'nom', titre: 'De l’Entrée à la page', quoi: 'le DNS, qui traduit un nom en adresse' },
      { slug: 'courriel', ancre: 'envoyer', titre: 'Le voyage d’un e-mail', quoi: 'SMTP, puis IMAP et POP' },
      { slug: 'linux', ancre: 'ssh', titre: 'Linux', quoi: 'SSH, pour se connecter à distance' },
    ],
  },
  {
    couche: 6, nom: 'Présentation',
    renvois: [
      { slug: 'compression', ancre: 'quotidien', titre: 'La compression', quoi: 'gzip et Brotli, négociés par HTTP' },
      { slug: 'ordinateur', ancre: 'binaire', titre: 'Comment marche un ordinateur', quoi: 'le texte codé en UTF-8' },
      { slug: 'entree-a-la-page', ancre: 'cadenas', titre: 'De l’Entrée à la page', quoi: 'TLS, le chiffrement de HTTPS (à cheval sur plusieurs couches)' },
      { slug: 'se-proteger', ancre: 'cle-publique', titre: 'Se protéger', quoi: 'la cryptographie à clé publique' },
    ],
    note: 'Sur internet, pas de couche à part : chaque application choisit son encodage, sa compression et son chiffrement.',
  },
  {
    couche: 5, nom: 'Session',
    renvois: [],
    note: 'Aucun module : internet n’a pas de couche session distincte. Ouvrir, reprendre et fermer un dialogue se fait dans TCP, dans TLS ou dans l’application.',
  },
  {
    couche: 4, nom: 'Transport',
    renvois: [
      { slug: 'entree-a-la-page', ancre: 'liaison', titre: 'De l’Entrée à la page', quoi: 'TCP, sa poignée de main, et QUIC' },
      { slug: 'client-serveur', ancre: 'ports', titre: 'Client et serveur', quoi: 'les ports : une adresse, plusieurs portes' },
    ],
  },
  {
    couche: 3, nom: 'Réseau',
    renvois: [
      { slug: 'adresses-ip', ancre: 'ipv4', titre: 'Adresses IP et masques', quoi: 'IPv4, IPv6 et les masques' },
      { slug: 'sous-reseaux', ancre: 'parts-egales', titre: 'Découper en sous-réseaux', quoi: 'plans d’adressage' },
      { slug: 'entree-a-la-page', ancre: 'voyage', titre: 'De l’Entrée à la page', quoi: 'le routage, le TTL et BGP' },
      { slug: 'entree-a-la-page', ancre: 'box', titre: 'De l’Entrée à la page', quoi: 'la box et le NAT' },
      { slug: 'gouvernance-technique', ancre: 'adresses', titre: 'Gouvernance technique', quoi: 'qui distribue les adresses IP' },
    ],
  },
  {
    couche: 2, nom: 'Liaison de données',
    renvois: [
      { slug: 'entree-a-la-page', ancre: 'box', titre: 'De l’Entrée à la page', quoi: 'Ethernet, Wi-Fi et ARP chez toi' },
      { slug: 'ondes', titre: 'Les ondes : Wi-Fi, 4G, 5G', quoi: 'comment le Wi-Fi et la 4G partagent les ondes' },
    ],
  },
  {
    couche: 1, nom: 'Physique',
    renvois: [
      { slug: 'materialite', ancre: 'cables', titre: 'La matérialité du numérique', quoi: 'fibres et câbles sous-marins' },
      { slug: 'ondes', titre: 'Les ondes : Wi-Fi, 4G, 5G', quoi: 'les ondes radio' },
      { slug: 'bases', ancre: 'paquets', titre: 'Binaire, octal, hexadécimal', quoi: 'les bits, qu’on transmet' },
      { slug: 'ordinateur', ancre: 'transistor', titre: 'Comment marche un ordinateur', quoi: 'les bits dans la machine' },
    ],
  },
];
