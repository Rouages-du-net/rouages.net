// Carte « chaque couche sur le site » du module « Les couches du réseau » :
// pour chaque couche du modèle OSI, les modules (et leurs étapes) qui la
// traitent. tests/unit/couches.test.ts vérifie que chaque module et chaque
// ancre existent.
//
// Textes anglais (page /en/modules/couches/) à côté des français : `titreEn`
// sert quand le module visé a une version anglaise (src/i18n/traductions.ts),
// sinon la page anglaise garde le titre français, signalé « (in French) ».

export interface Renvoi {
  slug: string;
  ancre?: string;
  titre: string;
  /** Titre anglais du module, affiché quand il est traduit. */
  titreEn: string;
  /** Ce qu'on y trouve sur cette couche. */
  quoi: string;
  quoiEn: string;
}

export interface LigneCarte {
  couche: number;
  nom: string;
  nomEn: string;
  renvois: Renvoi[];
  /** Quand aucun module ne traite la couche : pourquoi. */
  note?: string;
  noteEn?: string;
}

/** Modules annoncés mais pas encore dans ce dépôt : affichés sans lien. */
export const A_VENIR: string[] = [];

export const CARTE: LigneCarte[] = [
  {
    couche: 7, nom: 'Application', nomEn: 'Application',
    renvois: [
      { slug: 'client-serveur', ancre: 'http', titre: 'Client et serveur', titreEn: 'Client and server', quoi: 'une conversation HTTP, ligne par ligne', quoiEn: 'an HTTP conversation, line by line' },
      { slug: 'client-serveur', ancre: 'transferts', titre: 'Client et serveur', titreEn: 'Client and server', quoi: 'FTP, FTPS et SFTP', quoiEn: 'FTP, FTPS and SFTP' },
      { slug: 'entree-a-la-page', ancre: 'nom', titre: 'De l’Entrée à la page', titreEn: 'From Enter to the page', quoi: 'le DNS, qui traduit un nom en adresse', quoiEn: 'the DNS, which translates a name into an address' },
      { slug: 'courriel', ancre: 'envoyer', titre: 'Le voyage d’un e-mail', titreEn: 'The journey of an email', quoi: 'SMTP, puis IMAP et POP', quoiEn: 'SMTP, then IMAP and POP' },
      { slug: 'linux', ancre: 'ssh', titre: 'Linux', titreEn: 'Linux', quoi: 'SSH, pour se connecter à distance', quoiEn: 'SSH, to log in remotely' },
    ],
  },
  {
    couche: 6, nom: 'Présentation', nomEn: 'Presentation',
    renvois: [
      { slug: 'compression', ancre: 'quotidien', titre: 'La compression', titreEn: 'Compression', quoi: 'gzip et Brotli, négociés par HTTP', quoiEn: 'gzip and Brotli, negotiated by HTTP' },
      { slug: 'ordinateur', ancre: 'binaire', titre: 'Comment marche un ordinateur', titreEn: 'How a computer works', quoi: 'le texte codé en UTF-8', quoiEn: 'text encoded in UTF-8' },
      { slug: 'entree-a-la-page', ancre: 'cadenas', titre: 'De l’Entrée à la page', titreEn: 'From Enter to the page', quoi: 'TLS, le chiffrement de HTTPS (à cheval sur plusieurs couches)', quoiEn: 'TLS, the encryption behind HTTPS (straddling several layers)' },
      { slug: 'se-proteger', ancre: 'cle-publique', titre: 'Se protéger', titreEn: 'Protecting yourself', quoi: 'la cryptographie à clé publique', quoiEn: 'public-key cryptography' },
    ],
    note: 'Sur internet, pas de couche à part : chaque application choisit son encodage, sa compression et son chiffrement.',
    noteEn: 'On the internet, there is no separate layer: each application chooses its own encoding, compression and encryption.',
  },
  {
    couche: 5, nom: 'Session', nomEn: 'Session',
    renvois: [],
    note: 'Aucun module : internet n’a pas de couche session distincte. Ouvrir, reprendre et fermer un dialogue se fait dans TCP, dans TLS ou dans l’application.',
    noteEn: 'No module: the internet has no separate session layer. Opening, resuming and closing a dialogue happens in TCP, in TLS or in the application.',
  },
  {
    couche: 4, nom: 'Transport', nomEn: 'Transport',
    renvois: [
      { slug: 'entree-a-la-page', ancre: 'liaison', titre: 'De l’Entrée à la page', titreEn: 'From Enter to the page', quoi: 'TCP, sa poignée de main, et QUIC', quoiEn: 'TCP, its handshake, and QUIC' },
      { slug: 'client-serveur', ancre: 'ports', titre: 'Client et serveur', titreEn: 'Client and server', quoi: 'les ports : une adresse, plusieurs portes', quoiEn: 'ports: one address, several doors' },
    ],
  },
  {
    couche: 3, nom: 'Réseau', nomEn: 'Network',
    renvois: [
      { slug: 'adresses-ip', ancre: 'ipv4', titre: 'Adresses IP et masques', titreEn: 'IP addresses and masks', quoi: 'IPv4, IPv6 et les masques', quoiEn: 'IPv4, IPv6 and masks' },
      { slug: 'sous-reseaux', ancre: 'parts-egales', titre: 'Découper en sous-réseaux', titreEn: 'Splitting into subnets', quoi: 'plans d’adressage', quoiEn: 'addressing plans' },
      { slug: 'entree-a-la-page', ancre: 'voyage', titre: 'De l’Entrée à la page', titreEn: 'From Enter to the page', quoi: 'le routage, le TTL et BGP', quoiEn: 'routing, the TTL and BGP' },
      { slug: 'entree-a-la-page', ancre: 'box', titre: 'De l’Entrée à la page', titreEn: 'From Enter to the page', quoi: 'la box et le NAT', quoiEn: 'the home router (“box”) and NAT' },
      { slug: 'gouvernance-technique', ancre: 'adresses', titre: 'Gouvernance technique', titreEn: 'Technical governance', quoi: 'qui distribue les adresses IP', quoiEn: 'who hands out IP addresses' },
    ],
  },
  {
    couche: 2, nom: 'Liaison de données', nomEn: 'Data link',
    renvois: [
      { slug: 'entree-a-la-page', ancre: 'box', titre: 'De l’Entrée à la page', titreEn: 'From Enter to the page', quoi: 'Ethernet, Wi-Fi et ARP chez toi', quoiEn: 'Ethernet, Wi-Fi and ARP at home' },
      { slug: 'ondes', ancre: 'ecouter', titre: 'Les ondes : Wi-Fi, 4G, 5G', titreEn: 'Radio waves: Wi-Fi, 4G, 5G', quoi: 'comment le Wi-Fi partage le canal (CSMA/CA)', quoiEn: 'how Wi-Fi shares the channel (CSMA/CA)' },
    ],
  },
  {
    couche: 1, nom: 'Physique', nomEn: 'Physical',
    renvois: [
      { slug: 'materialite', ancre: 'cables', titre: 'La matérialité du numérique', titreEn: 'The material side of digital technology', quoi: 'fibres et câbles sous-marins', quoiEn: 'fibres and submarine cables' },
      { slug: 'ondes', ancre: 'modulation', titre: 'Les ondes : Wi-Fi, 4G, 5G', titreEn: 'Radio waves: Wi-Fi, 4G, 5G', quoi: 'mettre des bits sur une onde radio', quoiEn: 'putting bits on a radio wave' },
      { slug: 'bases', ancre: 'paquets', titre: 'Binaire, octal, hexadécimal', titreEn: 'Binary, octal, hexadecimal', quoi: 'les bits, qu’on transmet', quoiEn: 'bits, which are what gets sent' },
      { slug: 'ordinateur', ancre: 'transistor', titre: 'Comment marche un ordinateur', titreEn: 'How a computer works', quoi: 'les bits dans la machine', quoiEn: 'bits inside the machine' },
    ],
  },
];
