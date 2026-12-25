// Données et calculs du module « Les couches du réseau : OSI et TCP/IP ».
// - Les sept couches du modèle OSI (Rec. UIT-T X.200 | ISO/IEC 7498-1, § 6.1.2
//   et article 7) et leur correspondance avec les quatre couches d'internet
//   (RFC 1122, § 1.1.3).
// - Le voyage d'une requête, couche par couche : encapsulation chez le client,
//   commutateur (couche 2), routeur (couche 3 : TTL diminué de 1, RFC 1812
//   § 5.3.1, et nouvel en-tête de liaison), décapsulation chez le serveur.
//   Adresses IP de documentation (RFC 5737), adresses MAC de documentation
//   (RFC 9542, § 2.1.4), nom de domaine d'exemple (RFC 2606). TTL initial de 64
//   (valeur par défaut de Linux). Type Ethernet 0x0800 pour IPv4 (RFC 894).
// - L'exercice « Range dans la bonne couche », avec ses réponses acceptées.
// Testé par tests/unit/couches.test.ts. Sources : docs/sources/couches.md.
//
// Bilingue : les fonctions prennent une langue (français par défaut) ; les
// textes anglais sont rangés à côté des français. Seul ./navigateur est importé
// de src/i18n (voir docs/TRADUCTION.md).
import { traduire, type Langue } from '../i18n/navigateur';

export interface CoucheOsi {
  n: number;
  nom: string;
  /** Ce que fait la couche, en une phrase (d'après X.200, article 7). */
  role: string;
  /** Couche du modèle d'internet (RFC 1122) qui fait ce travail. */
  tcpip: string;
  /** Exemples d'aujourd'hui. */
  exemples: string;
}

export const COUCHES_OSI: CoucheOsi[] = [
  { n: 7, nom: 'Application', role: 'Le service que veut l’utilisateur ou le programme : demander une page, envoyer un message.', tcpip: 'Application', exemples: 'HTTP, DNS, SMTP, SSH' },
  { n: 6, nom: 'Présentation', role: 'Une façon commune d’écrire les données, pour que les deux côtés se comprennent.', tcpip: 'Application', exemples: 'pas de couche à part : encodage (UTF-8), compression, chiffrement' },
  { n: 5, nom: 'Session', role: 'Organiser et synchroniser le dialogue : ouvrir, reprendre, fermer.', tcpip: 'aucune couche à part', exemples: 'pas d’équivalent net : réparti entre TCP, TLS et les applications' },
  { n: 4, nom: 'Transport', role: 'Le transfert de bout en bout, entre deux programmes, fiable si besoin.', tcpip: 'Transport', exemples: 'TCP, UDP, QUIC ; les ports' },
  { n: 3, nom: 'Réseau', role: 'Acheminer d’un réseau à l’autre, de routeur en routeur.', tcpip: 'Internet', exemples: 'IP (IPv4, IPv6), ICMP ; les adresses IP' },
  { n: 2, nom: 'Liaison de données', role: 'Passer d’une machine à sa voisine sur le même réseau, en détectant les erreurs.', tcpip: 'Liaison', exemples: 'Ethernet, Wi-Fi ; les adresses MAC' },
  { n: 1, nom: 'Physique', role: 'Transmettre des bits : signaux électriques, lumière, ondes radio.', tcpip: 'Liaison (la RFC 1122 ne décrit pas le support)', exemples: 'câble, fibre optique, ondes Wi-Fi ou 4G' },
];

/** Textes anglais des sept couches (page /en/modules/couches/). */
const COUCHES_OSI_EN: Record<number, Omit<CoucheOsi, 'n'>> = {
  7: { nom: 'Application', role: 'The service the user or the program wants: asking for a page, sending a message.', tcpip: 'Application', exemples: 'HTTP, DNS, SMTP, SSH' },
  6: { nom: 'Presentation', role: 'A shared way of writing the data, so that both sides understand each other.', tcpip: 'Application', exemples: 'no separate layer: encoding (UTF-8), compression, encryption' },
  5: { nom: 'Session', role: 'Organising and synchronising the dialogue: opening, resuming, closing.', tcpip: 'no separate layer', exemples: 'no clear equivalent: shared between TCP, TLS and applications' },
  4: { nom: 'Transport', role: 'End-to-end transfer, between two programs, reliable if needed.', tcpip: 'Transport', exemples: 'TCP, UDP, QUIC; ports' },
  3: { nom: 'Network', role: 'Carrying data from one network to another, from router to router.', tcpip: 'Internet', exemples: 'IP (IPv4, IPv6), ICMP; IP addresses' },
  2: { nom: 'Data link', role: 'Getting from one machine to its neighbour on the same network, detecting errors.', tcpip: 'Link', exemples: 'Ethernet, Wi-Fi; MAC addresses' },
  1: { nom: 'Physical', role: 'Sending bits: electrical signals, light, radio waves.', tcpip: 'Link (RFC 1122 does not describe the medium)', exemples: 'cable, optical fibre, Wi-Fi or 4G radio waves' },
};

/** Les sept couches dans la langue demandée. */
export const couchesOsi = (langue: Langue = 'fr'): CoucheOsi[] =>
  langue === 'en' ? COUCHES_OSI.map((c) => ({ n: c.n, ...COUCHES_OSI_EN[c.n] })) : COUCHES_OSI;

// --- Le voyage d'une requête -------------------------------------------------

export const ADRESSES = {
  client: { ip: '192.0.2.10', mac: '00:00:5e:00:53:0a' },
  routeurCoteClient: { ip: '192.0.2.1', mac: '00:00:5e:00:53:01' },
  routeurCoteServeur: { ip: '198.51.100.1', mac: '00:00:5e:00:53:02' },
  serveur: { ip: '198.51.100.80', mac: '00:00:5e:00:53:50' },
  portClient: 52100,
  portServeur: 80,
  ttlInitial: 64,
};

export const LIEUX = ['💻 Ton ordinateur', '🔀 Commutateur', '🧭 Routeur', '🗄️ Serveur'];
const LIEUX_EN = ['💻 Your computer', '🔀 Switch', '🧭 Router', '🗄️ Server'];
/** Les quatre lieux du voyage dans la langue demandée. */
export const lieux = (langue: Langue = 'fr') => (langue === 'en' ? LIEUX_EN : LIEUX);

export type Cle = 'http' | 'tcp' | 'ip' | 'eth';

export interface Champ { nom: string; valeur: string; change?: boolean }
export interface EnTete { cle: Cle; couche: number; titre: string; champs: Champ[]; nouveau?: boolean }
export interface EtatVoyage {
  lieu: number;
  /** Couche OSI au travail à cette étape. */
  couche: number;
  /** En-têtes présents, du plus extérieur au plus intérieur. */
  enTetes: EnTete[];
  /** Bits sur le fil (couche 1), quand il y en a. */
  bits?: string;
  texte: string;
}

type Tr = <T>(fr: T, en: T) => T;

const enBinaire = (mac: string, octets: number) =>
  mac.split(':').slice(0, octets).map((h) => parseInt(h, 16).toString(2).padStart(8, '0')).join(' ');

function http(t: Tr): EnTete {
  return { cle: 'http', couche: 7, titre: 'HTTP', champs: [{ nom: t('Requête', 'Request'), valeur: 'GET / HTTP/1.1' }, { nom: t('Hôte', 'Host'), valeur: 'Host: example.org' }] };
}
function tcp(t: Tr): EnTete {
  return {
    cle: 'tcp', couche: 4, titre: 'TCP',
    champs: [{ nom: t('Port source', 'Source port'), valeur: String(ADRESSES.portClient) }, { nom: t('Port destination', 'Destination port'), valeur: String(ADRESSES.portServeur) }],
  };
}
function ip(t: Tr, ttl: number, ttlChange = false): EnTete {
  return {
    cle: 'ip', couche: 3, titre: 'IPv4',
    champs: [
      { nom: 'Source', valeur: ADRESSES.client.ip },
      { nom: 'Destination', valeur: ADRESSES.serveur.ip },
      { nom: 'TTL', valeur: String(ttl), change: ttlChange },
      { nom: t('Protocole', 'Protocol'), valeur: '6 (TCP)' },
    ],
  };
}
function eth(t: Tr, src: string, dst: string, change = false): EnTete {
  return {
    cle: 'eth', couche: 2, titre: 'Ethernet',
    champs: [
      { nom: t('MAC destination', 'Destination MAC'), valeur: dst, change },
      { nom: t('MAC source', 'Source MAC'), valeur: src, change },
      { nom: 'Type', valeur: '0x0800 (IPv4)' },
      { nom: t('Contrôle (FCS, à la fin)', 'Check (FCS, at the end)'), valeur: t('CRC sur 32 bits', '32-bit CRC'), change },
    ],
  };
}
const neuf = (e: EnTete): EnTete => ({ ...e, nouveau: true });

/** Les étapes du voyage, de la requête écrite par le navigateur à sa lecture par le serveur. */
export function voyage(langue: Langue = 'fr'): EtatVoyage[] {
  const t: Tr = traduire(langue);
  const { client: c, routeurCoteClient: r1, routeurCoteServeur: r2, serveur: s, ttlInitial: ttl } = ADRESSES;
  const pile1 = [eth(t, c.mac, r1.mac), ip(t, ttl), tcp(t), http(t)];
  const pile2 = [eth(t, r2.mac, s.mac, true), ip(t, ttl - 1), tcp(t), http(t)];
  return [
    {
      lieu: 0, couche: 7, enTetes: [neuf(http(t))],
      texte: t(
        'Couche 7, application : ton navigateur écrit sa demande en HTTP, « donne-moi la page / du site example.org ». Il ne s’occupe pas du trajet : il confie ce texte à la couche du dessous.',
        'Layer 7, application: your browser writes its request in HTTP, “give me the page / of the site example.org”. It does not deal with the route: it hands this text to the layer below.',
      ),
    },
    {
      lieu: 0, couche: 4, enTetes: [neuf(tcp(t)), http(t)],
      texte: t(
        `Couche 4, transport : TCP ajoute son en-tête. Le port de destination, ${ADRESSES.portServeur}, désigne le programme serveur web ; le port source, ${ADRESSES.portClient}, choisi au hasard, permettra de rendre la réponse au bon onglet. (La poignée de main TCP a déjà eu lieu.)`,
        `Layer 4, transport: TCP adds its header. The destination port, ${ADRESSES.portServeur}, points to the web server program; the source port, ${ADRESSES.portClient}, picked at random, will let the answer come back to the right tab. (The TCP handshake has already taken place.)`,
      ),
    },
    {
      lieu: 0, couche: 3, enTetes: [neuf(ip(t, ttl)), tcp(t), http(t)],
      texte: t(
        `Couche 3, réseau : IP ajoute les adresses de départ et d’arrivée, qui ne changeront plus jusqu’au serveur, et un TTL de ${ttl} : le nombre de routeurs que le paquet pourra encore traverser.`,
        `Layer 3, network: IP adds the source and destination addresses, which will not change again all the way to the server, and a TTL of ${ttl}: the number of routers the packet may still cross.`,
      ),
    },
    {
      lieu: 0, couche: 2, enTetes: [neuf(eth(t, c.mac, r1.mac)), ip(t, ttl), tcp(t), http(t)],
      texte: t(
        `Couche 2, liaison : Ethernet emballe le tout dans une trame, avec un contrôle d’erreur à la fin. Surprise : l’adresse MAC de destination n’est pas celle du serveur, mais celle du routeur (${r1.mac}), la seule machine voisine qui sait sortir du réseau local. Ton ordinateur l’a trouvée avec ARP.`,
        `Layer 2, link: Ethernet wraps the lot in a frame, with an error check at the end. Surprise: the destination MAC address is not the server’s, but the router’s (${r1.mac}), the only neighbouring machine that knows the way out of the local network. Your computer found it with ARP.`,
      ),
    },
    {
      lieu: 0, couche: 1, enTetes: pile1, bits: enBinaire(r1.mac, 3) + ' …',
      texte: t(
        'Couche 1, physique : la trame devient une suite de bits, ici le début de l’adresse de destination écrit en binaire. Elle part en signaux électriques dans le câble (ce serait de la lumière dans une fibre, des ondes en Wi-Fi).',
        'Layer 1, physical: the frame becomes a string of bits, here the start of the destination address written in binary. It leaves as electrical signals in the cable (it would be light in a fibre, radio waves over Wi-Fi).',
      ),
    },
    {
      lieu: 1, couche: 2, enTetes: pile1,
      texte: t(
        'Le commutateur ne lit que l’en-tête Ethernet : l’adresse MAC de destination. Sa table lui dit sur quelle prise se trouve le routeur, et il y renvoie la trame telle quelle. Il n’ouvre pas le paquet IP : rien n’a changé.',
        'The switch reads only the Ethernet header: the destination MAC address. Its table tells it which port the router is on, and it sends the frame there unchanged. It does not open the IP packet: nothing has changed.',
      ),
    },
    {
      lieu: 2, couche: 3, enTetes: [ip(t, ttl - 1, true), tcp(t), http(t)],
      texte: t(
        `Le routeur reconnaît son adresse MAC, vérifie la trame puis la jette : l’en-tête Ethernet n’a servi que pour ce saut. Il lit l’adresse IP de destination, cherche dans sa table de routage par où l’envoyer, et diminue le TTL de 1 : ${ttl} devient ${ttl - 1}. Il recalcule au passage la somme de contrôle de l’en-tête IP.`,
        `The router recognises its MAC address, checks the frame, then throws it away: the Ethernet header was only for this hop. It reads the destination IP address, looks up in its routing table where to send it, and lowers the TTL by 1: ${ttl} becomes ${ttl - 1}. Along the way, it recalculates the IP header checksum.`,
      ),
    },
    {
      lieu: 2, couche: 2, enTetes: pile2,
      texte: t(
        `De l’autre côté, le routeur fabrique une trame neuve : adresse MAC source, la sienne sur ce réseau (${r2.mac}) ; destination, celle du serveur (${s.mac}), trouvée elle aussi avec ARP. Les adresses IP, les ports et la requête n’ont pas bougé.`,
        `On the other side, the router builds a brand-new frame: source MAC address, its own on this network (${r2.mac}); destination, the server’s (${s.mac}), also found with ARP. The IP addresses, the ports and the request have not moved.`,
      ),
    },
    {
      lieu: 3, couche: 2, enTetes: pile2,
      texte: t(
        'Chez le serveur, la remontée commence. Couche 2 : l’adresse MAC de destination est bien la sienne et le contrôle d’erreur est bon. Il retire la trame et passe le paquet IP à la couche du dessus.',
        'At the server, the climb back up begins. Layer 2: the destination MAC address is indeed its own and the error check is fine. It removes the frame and passes the IP packet to the layer above.',
      ),
    },
    {
      lieu: 3, couche: 3, enTetes: [ip(t, ttl - 1), tcp(t), http(t)],
      texte: t(
        'Couche 3 : l’adresse IP de destination est la sienne. Le champ « Protocole » vaut 6, donc le contenu est pour TCP. Il retire l’en-tête IP.',
        'Layer 3: the destination IP address is its own. The “Protocol” field is 6, so the contents are for TCP. It removes the IP header.',
      ),
    },
    {
      lieu: 3, couche: 4, enTetes: [tcp(t), http(t)],
      texte: t(
        `Couche 4 : le port de destination ${ADRESSES.portServeur} désigne le serveur web. TCP vérifie que rien ne manque, accuse réception, retire son en-tête et remet le texte au programme.`,
        `Layer 4: destination port ${ADRESSES.portServeur} points to the web server. TCP checks that nothing is missing, acknowledges receipt, removes its header and hands the text to the program.`,
      ),
    },
    {
      lieu: 3, couche: 7, enTetes: [http(t)],
      texte: t(
        'Couche 7 : le serveur web lit exactement ce que ton navigateur a écrit, « GET / ». Sa réponse, la page, refera le même voyage dans l’autre sens : on emballe, on traverse, on déballe.',
        'Layer 7: the web server reads exactly what your browser wrote, “GET /”. Its answer, the page, will make the same journey the other way: wrap, cross, unwrap.',
      ),
    },
  ];
}

// --- Exercice : ranger dans la bonne couche ----------------------------------

export interface Element {
  id: string;
  nom: string;
  /** Couches OSI acceptées (plusieurs quand il n'y a pas de case nette). */
  accepte: number[];
  explication: string;
}

export const ELEMENTS: Element[] = [
  { id: 'fibre', nom: 'Un câble à fibre optique', accepte: [1], explication: 'Couche 1, physique : la fibre transporte des bits sous forme d’impulsions de lumière. Elle ne connaît aucune adresse.' },
  { id: 'mac', nom: 'Une adresse MAC', accepte: [2], explication: 'Couche 2, liaison : c’est l’adresse de la carte réseau sur le réseau local, 48 bits. Elle ne sert que pour un saut : chaque routeur réécrit l’en-tête de liaison.' },
  { id: 'commutateur', nom: 'Un commutateur (switch)', accepte: [2], explication: 'Couche 2 : il lit l’adresse MAC de destination et renvoie la trame sur la bonne prise, sans ouvrir le paquet IP.' },
  { id: 'wifi', nom: 'Le Wi-Fi', accepte: [1, 2], explication: 'Couches 1 et 2 : la norme IEEE 802.11 décrit à la fois les ondes radio (couche 1) et la façon de se partager l’antenne et d’adresser les trames (couche 2). Les deux réponses sont justes.' },
  { id: 'ip', nom: 'Une adresse IP', accepte: [3], explication: 'Couche 3, réseau : elle désigne la machine de destination pour tout le trajet, de routeur en routeur, et ne change pas en route (sauf traduction d’adresse, le NAT).' },
  { id: 'routeur', nom: 'Un routeur', accepte: [3], explication: 'Couche 3 : il lit l’adresse IP de destination, choisit le saut suivant, diminue le TTL et refait l’en-tête de liaison.' },
  { id: 'port', nom: 'Un numéro de port (443)', accepte: [4], explication: 'Couche 4, transport : le port est dans l’en-tête TCP ou UDP. Il désigne le programme visé sur la machine, ici un serveur web en HTTPS.' },
  { id: 'tcp', nom: 'TCP', accepte: [4], explication: 'Couche 4 : TCP relie deux programmes de bout en bout, numérote les données et fait renvoyer ce qui se perd.' },
  { id: 'arp', nom: 'ARP', accepte: [2, 3], explication: 'À cheval sur 2 et 3 : ARP trouve l’adresse MAC qui va avec une adresse IP. Il voyage directement dans une trame Ethernet, sans en-tête IP, mais il sert la couche 3. La RFC 1122 le range dans la couche liaison. Réponses 2 et 3 acceptées.' },
  { id: 'tls', nom: 'TLS (le cadenas de HTTPS)', accepte: [5, 6, 7], explication: 'Pas de case nette : TLS s’intercale entre TCP (couche 4) et HTTP (couche 7). On le range souvent en 5 ou 6 ; pour le modèle d’internet (RFC 1122), tout ce qui est au-dessus du transport est de l’application. Réponses 5, 6 et 7 acceptées.' },
  { id: 'quic', nom: 'QUIC (HTTP/3)', accepte: [4], explication: 'Couche 4 : QUIC est un transport, comme TCP. Mais il voyage dans UDP (couche 4 lui aussi) et intègre le chiffrement de TLS : il déborde sur plusieurs couches.' },
  { id: 'http', nom: 'HTTP', accepte: [7], explication: 'Couche 7, application : la langue dans laquelle le navigateur demande une page et le serveur la donne.' },
  { id: 'dns', nom: 'Le DNS', accepte: [7], explication: 'Couche 7 : le DNS sert au réseau, mais c’est une application, qui voyage dans UDP ou TCP sur le port 53. La RFC 1122 le classe parmi les protocoles d’application « de soutien ».' },
];

/** Textes anglais de l'exercice, par identifiant d'élément. */
const ELEMENTS_EN: Record<string, { nom: string; explication: string }> = {
  fibre: { nom: 'An optical fibre cable', explication: 'Layer 1, physical: the fibre carries bits as pulses of light. It knows no addresses.' },
  mac: { nom: 'A MAC address', explication: 'Layer 2, link: it is the address of the network card on the local network, 48 bits. It is only used for one hop: every router rewrites the link header.' },
  commutateur: { nom: 'A switch', explication: 'Layer 2: it reads the destination MAC address and sends the frame out of the right port, without opening the IP packet.' },
  wifi: { nom: 'Wi-Fi', explication: 'Layers 1 and 2: the IEEE 802.11 standard describes both the radio waves (layer 1) and how devices share the antenna and address frames (layer 2). Both answers are right.' },
  ip: { nom: 'An IP address', explication: 'Layer 3, network: it identifies the destination machine for the whole route, from router to router, and does not change on the way (except with address translation, NAT).' },
  routeur: { nom: 'A router', explication: 'Layer 3: it reads the destination IP address, chooses the next hop, lowers the TTL and rebuilds the link header.' },
  port: { nom: 'A port number (443)', explication: 'Layer 4, transport: the port is in the TCP or UDP header. It identifies the program it is meant for on the machine, here a web server using HTTPS.' },
  tcp: { nom: 'TCP', explication: 'Layer 4: TCP connects two programs end to end, numbers the data and has anything lost sent again.' },
  arp: { nom: 'ARP', explication: 'Straddling 2 and 3: ARP finds the MAC address that goes with an IP address. It travels directly in an Ethernet frame, with no IP header, but it serves layer 3. RFC 1122 puts it in the link layer. Answers 2 and 3 accepted.' },
  tls: { nom: 'TLS (the HTTPS padlock)', explication: 'No clear box: TLS sits between TCP (layer 4) and HTTP (layer 7). It is often put in 5 or 6; in the internet model (RFC 1122), everything above transport is application. Answers 5, 6 and 7 accepted.' },
  quic: { nom: 'QUIC (HTTP/3)', explication: 'Layer 4: QUIC is a transport, like TCP. But it travels inside UDP (also layer 4) and includes TLS encryption: it spills over several layers.' },
  http: { nom: 'HTTP', explication: 'Layer 7, application: the language in which the browser asks for a page and the server hands it over.' },
  dns: { nom: 'The DNS', explication: 'Layer 7: the DNS serves the network, but it is an application, travelling in UDP or TCP on port 53. RFC 1122 lists it among the “support” application protocols.' },
};

/** Les éléments de l'exercice dans la langue demandée. */
export const elements = (langue: Langue = 'fr'): Element[] =>
  langue === 'en' ? ELEMENTS.map((e) => ({ ...e, ...ELEMENTS_EN[e.id] })) : ELEMENTS;

export type Verdict = 'juste' | 'faux';

/** Corrige un choix : juste si la couche fait partie des réponses acceptées. */
export function corriger(id: string, couche: number): { verdict: Verdict; explication: string } {
  const e = ELEMENTS.find((x) => x.id === id);
  if (!e) throw new Error(`Élément inconnu : ${id}`);
  return { verdict: e.accepte.includes(couche) ? 'juste' : 'faux', explication: e.explication };
}

/** « couche 4 », « couches 1 ou 2 », « couches 5, 6 ou 7 » (en anglais : « layer 4 », « layers 1 or 2 »). */
export function ecrireAccepte(accepte: number[], langue: Langue = 'fr'): string {
  const t = traduire(langue);
  if (accepte.length === 1) return `${t('couche', 'layer')} ${accepte[0]}`;
  return `${t('couches', 'layers')} ${accepte.slice(0, -1).join(', ')} ${t('ou', 'or')} ${accepte[accepte.length - 1]}`;
}
