// Glossaire anglais (page /en/glossary/) : traduction des entrées du glossaire
// français (src/data/glossaire.ts) employées par les pages anglaises. Mêmes
// identifiants, définitions traduites fidèlement. <Terme> sur une page /en/
// lit ce fichier : un terme absent fait échouer la construction du site.
// Les renvois « voir aussi » ne visent que des entrées présentes ici
// (vérifié par tests/unit/traductions.test.ts).
import type { Entree } from '../glossaire';

export const GLOSSAIRE_EN: Record<string, Entree> = {
  'adresse-ip': {
    terme: 'IP address',
    definition:
      'A number that identifies a device on the internet (more precisely, one of its connections to the network), like a postal address. In IPv4: four numbers (e.g. 203.0.113.42); in IPv6: a much longer address.',
    voirAussi: ['ipv6', 'nat'],
  },
  ipv6: {
    terme: 'IPv6',
    definition:
      'The newer version of IP addresses, numerous enough to give every device its own address. It is gradually replacing IPv4, whose stock of free addresses has run out.',
  },
  'nom-de-domaine': {
    terme: 'Domain name',
    definition:
      'The readable name of a site, such as rouages.net. It is rented from a registrar and has to be translated into an IP address by the DNS.',
    voirAussi: ['dns'],
  },
  dns: {
    terme: 'DNS',
    definition: 'Domain Name System: the internet’s decentralised directory, which translates domain names into IP addresses.',
    voirAussi: ['resolveur', 'serveur-racine'],
  },
  resolveur: {
    terme: 'DNS resolver',
    definition:
      'A server (often your internet provider’s) that looks up, on your behalf, the address that goes with a name by asking the other DNS servers.',
  },
  'serveur-racine': {
    terme: 'Root server',
    definition:
      'The starting point of the DNS: it knows which servers handle each extension (.net, .fr…). There are 13 identities (named a to m), run by 12 organisations and copied in more than 2,000 instances around the world.',
  },
  registre: {
    terme: 'Registry',
    definition:
      'The organisation that manages an extension (.net, .fr…) and keeps the list of every domain name ending with it. For example: Verisign for .net, Afnic for .fr.',
  },
  ttl: {
    terme: 'TTL',
    definition:
      'Time To Live. In the DNS: how long an answer may be kept in memory. In an IP packet: how many more routers it may cross.',
  },
  cache: {
    terme: 'Cache',
    definition: 'A memory that keeps a copy of something already obtained (an address, an image…) so it doesn’t have to be requested again.',
  },
  fai: {
    terme: 'Internet service provider (ISP)',
    definition: 'The company or non-profit that connects you to the internet, at home through your box or through the mobile network.',
  },
  box: {
    terme: 'Box (home router)',
    definition:
      'The device supplied by your internet provider that connects the devices in your home to the internet. It plugs into the line (copper or fibre), acts as a router and Wi-Fi access point, and often does NAT.',
  },
  nat: {
    terme: 'NAT',
    definition:
      'Network address translation: the box (or the operator) lets several devices share a single public IP address by rewriting the addresses on packets.',
  },
  paquet: {
    terme: 'Packet',
    definition:
      'A small piece of data with a source and a destination address. Everything that travels over the internet is cut into packets, which travel independently.',
  },
  tcp: {
    terme: 'TCP',
    definition:
      'Transmission Control Protocol: it numbers the data sent, checks that it arrives and resends whatever gets lost, so that data arrives complete and in order.',
  },
  udp: {
    terme: 'UDP',
    definition: 'A simple transport protocol, with no acknowledgements and no reordering. Lighter than TCP; QUIC is built on top of it.',
  },
  quic: {
    terme: 'QUIC',
    definition:
      'A recent, encrypted transport protocol built on UDP. It does the work of TCP and TLS while saving one round trip; it carries HTTP/3.',
  },
  tls: {
    terme: 'TLS',
    definition:
      'Transport Layer Security: the protocol that encrypts the connection and checks the server’s identity. It is the “S” in HTTPS and the browser’s padlock.',
    voirAussi: ['certificat'],
  },
  'diffie-hellman': {
    terme: 'Diffie-Hellman',
    definition: 'A method (1976) that lets two machines make a shared secret key without ever sending it over the network.',
  },
  certificat: {
    terme: 'Certificate',
    definition:
      'A statement signed by a certificate authority, guaranteeing that a server is entitled to speak for a domain name. It does not guarantee that the site is honest.',
  },
  'autorite-certification': {
    terme: 'Certificate authority',
    definition:
      'An organisation that checks that an applicant really controls a domain name, then signs its certificate. Browsers keep a list of the authorities they accept (e.g. Let’s Encrypt).',
  },
  hameconnage: {
    terme: 'Phishing',
    definition:
      'A scam that imitates a trusted site or message (a bank, a government office) to get you to hand over a password or your bank details.',
  },
  routeur: {
    terme: 'Router',
    definition: 'A machine that receives packets and chooses which neighbour to pass them to, to bring them closer to their destination.',
  },
  commutateur: {
    terme: 'Switch',
    definition:
      'A device that directly connects several machines on the same network. Unlike a router, it does not choose a route across the internet.',
  },
  'point-echange': {
    terme: 'Internet exchange point',
    definition:
      'A place (often in a data centre) where many networks connect to exchange their traffic directly. An example in France: France-IX.',
  },
  'cable-sous-marin': {
    terme: 'Submarine cable',
    definition:
      'A fibre-optic cable laid on the sea floor. The vast majority of intercontinental traffic goes through these cables, not via satellite.',
  },
  bgp: {
    terme: 'BGP',
    definition:
      'Border Gateway Protocol: the protocol through which large networks tell one another which addresses they can reach. It “holds” the internet together.',
  },
  serveur: {
    terme: 'Server',
    definition:
      'A program that waits for requests and answers them (web server, mail server…), and by extension the computer that runs it, often in a data centre. Any computer can be a server.',
  },
  datacenter: {
    terme: 'Data centre',
    definition: 'A building full of servers, with what it takes to power them, cool them and connect them to the internet.',
  },
  http: {
    terme: 'HTTP',
    definition:
      'HyperText Transfer Protocol: the language in which the browser asks for a page (essentially “GET /”) and the server answers (“200 OK”).',
  },
  hebergeur: {
    terme: 'Web host',
    definition: 'A company that rents out space on its servers to run websites. A single server can host many sites.',
  },
  'code-http': {
    terme: 'HTTP status code',
    definition:
      'A three-digit number in the server’s answer: 200 (all good), 404 (not found), 500 (server error), 503 (service unavailable)…',
  },
  navigateur: {
    terme: 'Browser',
    definition:
      'The software that displays web pages (Firefox, Chrome, Safari, Edge…). It asks servers for the files, then puts them together to draw the page.',
  },
  script: {
    terme: 'Script',
    definition: 'A small program (in JavaScript) sent along with a web page, which the browser runs to make the page interactive.',
  },
  css: {
    terme: 'CSS',
    definition: 'The language that describes how a page looks: colours, fonts, layout.',
  },
  html: {
    terme: 'HTML',
    definition: 'The language that describes the structure of a web page: headings, paragraphs, links, images.',
  },
  dom: {
    terme: 'DOM',
    definition: 'Document Object Model: the tree of elements the browser builds from the HTML, which scripts can change.',
  },
  cookie: {
    terme: 'Cookie',
    definition:
      'A small piece of information a site stores in your browser to remember you (login, basket, preferences). “Third-party” cookies, set by other domains, are often used for tracking.',
  },
  rgpd: {
    terme: 'GDPR',
    definition:
      'General Data Protection Regulation (RGPD in French): the 2016 European law, applied since 2018, that governs the use of personal data and gives everyone rights (access, erasure, portability…).',
  },
  ietf: {
    terme: 'IETF',
    definition:
      'Internet Engineering Task Force: an open community, with no members and no legal status of its own, where engineers write internet standards by “rough consensus”, published as RFCs.',
  },
  rfc: {
    terme: 'RFC',
    definition:
      'Request for Comments: numbered documents published by the RFC Editor, most of them from the IETF. Some are standards (TCP, HTTP…), others are informational or experimental.',
  },
  icann: {
    terme: 'ICANN',
    definition:
      'A non-profit organisation that coordinates domain names and IP addresses worldwide; its subsidiary PTI performs the IANA functions.',
  },
  arcom: {
    terme: 'Arcom',
    definition:
      'The French regulator for broadcasting and digital communication. Among other things, it takes part in some site blocking (piracy, pornography without age verification).',
  },
  arcep: {
    terme: 'Arcep',
    definition: 'The French telecommunications regulator. In particular, it oversees net neutrality; it does not block sites.',
  },
  // Module « Comment marche un ordinateur ».
  bit: {
    terme: 'Bit',
    definition:
      'The smallest possible piece of information: 0 or 1. In a computer, it is a low or high voltage on a wire. Eight bits make a byte.',
    voirAussi: ['octet'],
  },
  octet: {
    terme: 'Byte',
    definition: 'The basic unit of data: 8 bits, so a number between 0 and 255. A simple letter fits in one byte.',
  },
  transistor: {
    terme: 'Transistor',
    definition:
      'A tiny switch controlled by electricity, with no moving parts. A recent chip holds tens of billions of them; combined, they form logic gates.',
    voirAussi: ['porte-logique'],
  },
  'porte-logique': {
    terme: 'Logic gate',
    definition:
      'A small circuit of a few transistors that combines bits according to a simple rule: AND, OR, NOT… All the electronics that do calculations are made of gates.',
    voirAussi: ['transistor', 'bit'],
  },
  processeur: {
    terme: 'Processor',
    definition:
      'The chip that runs programs: it fetches an instruction from memory, decodes it, executes it, then moves on to the next one, billions of times a second.',
    voirAussi: ['registre-processeur', 'horloge'],
  },
  'registre-processeur': {
    terme: 'Register (processor)',
    definition:
      'A small, very fast memory cell inside the processor itself, where it keeps the numbers it is working on. Not to be confused with a domain name registry.',
    voirAussi: ['processeur'],
  },
  horloge: {
    terme: 'Clock (frequency)',
    definition:
      'The signal that beats time for the processor: at every tick, its circuits move one step forward. It is measured in hertz; 3 GHz means 3 billion ticks per second.',
    voirAussi: ['processeur'],
  },
  'memoire-vive': {
    terme: 'RAM (random-access memory)',
    definition:
      'The computer’s working memory, made of numbered cells (the addresses). Fast, but wiped when the power goes off, unlike storage (a disk, flash memory).',
  },
  compilateur: {
    terme: 'Compiler',
    definition:
      'A program that translates, before the program runs, a text written in a readable language (C, Rust…) into instructions for a specific processor.',
    voirAussi: ['processeur'],
  },
};

/** Entrée anglaise d'un terme ; un terme non traduit fait échouer la construction. */
export function entreeEn(id: string): Entree {
  const e = GLOSSAIRE_EN[id];
  if (!e) throw new Error(`Terme de glossaire sans traduction anglaise : ${id} (ajouter l'entrée dans src/data/en/glossaire.ts)`);
  return e;
}
