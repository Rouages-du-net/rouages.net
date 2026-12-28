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
    definition:
      'The French telecommunications regulator. In particular, it oversees net neutrality and assigns mobile frequencies to operators; it does not block sites.',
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
  // Modules « Les couches du réseau » et « Les ondes ».
  'modele-osi': {
    terme: 'OSI model',
    definition:
      'A reference model that splits communication between machines into seven layers, from the physical layer (the bits) to the application layer. Standardised in 1984, revised in 1994 (ISO/IEC 7498-1, ITU-T X.200). The internet follows a simpler, four-layer model (TCP/IP).',
    voirAussi: ['encapsulation', 'tcp'],
  },
  encapsulation: {
    terme: 'Encapsulation',
    definition:
      'Each network layer wraps the data from the layer above by adding its own header, like a letter slipped into one envelope after another. On arrival, each layer removes its own.',
    voirAussi: ['modele-osi', 'trame', 'paquet'],
  },
  'adresse-mac': {
    terme: 'MAC address',
    definition:
      'The 48-bit address of a network card (Ethernet, Wi-Fi), written in hexadecimal (e.g. 00:00:5e:00:53:01). It is used to get from one machine to its neighbour on the same local network; it does not cross routers.',
    voirAussi: ['adresse-ip', 'arp', 'trame'],
  },
  trame: {
    terme: 'Frame',
    definition:
      'The unit of data of the link layer (layer 2): a packet wrapped with the source and destination MAC addresses on the local network and an error-checking code. Every router builds a new one.',
    voirAussi: ['ethernet', 'adresse-mac', 'encapsulation'],
  },
  ethernet: {
    terme: 'Ethernet',
    definition:
      'A family of standards (IEEE 802.3) for wired local networks: the cables and signals (layer 1) and the format of frames with their MAC addresses (layer 2).',
    voirAussi: ['trame', 'adresse-mac', 'commutateur'],
  },
  arp: {
    terme: 'ARP',
    definition:
      'Address Resolution Protocol (RFC 826, 1982): a machine asks the whole local network “who has IP address 192.0.2.1?”, and the machine concerned answers with its MAC address. In IPv6, NDP plays this role.',
    voirAussi: ['adresse-mac', 'adresse-ip'],
  },
  // Modules « Adresses IP et masques » et « Client et serveur ».
  hexadecimal: {
    terme: 'Hexadecimal',
    definition:
      'Writing numbers in base 16, with the digits 0 to 9 then A to F (A is 10, F is 15). One hexadecimal digit stands for exactly 4 bits: a byte is written with two digits, from 00 to FF.',
    voirAussi: ['octet'],
  },
  'masque-reseau': {
    terme: 'Subnet mask',
    definition:
      'A string of 32 bits (in IPv4) whose 1s, all on the left, mark the “network” part of an IP address; the 0s number the machines. Example: 255.255.255.0, that is /24.',
    voirAussi: ['adresse-ip'],
  },
  client: {
    terme: 'Client',
    definition:
      'The program that asks: a browser, an app, a file transfer program. It opens the connection and sends a request; the server answers.',
    voirAussi: ['serveur', 'port'],
  },
  url: {
    terme: 'URL',
    definition:
      'The address of a resource, such as https://course.example/network/ports.html: the protocol (https), the server (course.example), sometimes the port, then the path of the resource on that server.',
    voirAussi: ['nom-de-domaine', 'port'],
  },
  port: {
    terme: 'Port',
    definition:
      'A number that says which program on a machine a packet is meant for, like the flat number after the building’s address. The encrypted web uses port 443.',
  },
  'onde-radio': {
    terme: 'Radio wave',
    definition:
      'An electric and magnetic field that oscillates and travels at the speed of light, with no material medium. Wi-Fi, 4G, 5G, Bluetooth and FM radio use them, each on its own frequencies.',
    voirAussi: ['frequence', 'modulation'],
  },
  frequence: {
    terme: 'Frequency',
    definition:
      'The number of oscillations of a wave per second, in hertz (Hz). Wi-Fi at 2.4 GHz oscillates 2.4 billion times per second. The higher the frequency, the shorter the wavelength.',
    voirAussi: ['onde-radio', 'anfr'],
  },
  modulation: {
    terme: 'Modulation',
    definition:
      'A way of writing data onto a wave by changing its amplitude, frequency or phase. QAM, used by Wi-Fi and 4G, sets both amplitude and phase to carry several bits per symbol.',
    voirAussi: ['onde-radio', 'bit'],
  },
  wifi: {
    terme: 'Wi-Fi',
    definition:
      'The Wi-Fi Alliance’s trademark for wireless local networks that comply with the IEEE 802.11 standards. In France, Wi-Fi transmits in licence-exempt bands around 2.4, 5 and 6 GHz.',
    voirAussi: ['csma-ca', 'box'],
  },
  'csma-ca': {
    terme: 'CSMA/CA',
    definition:
      '“Carrier sense multiple access with collision avoidance”: Wi-Fi’s access rule. A device checks that nobody is talking, waits a random delay, then transmits; with no acknowledgement, it tries again with a longer delay.',
    voirAussi: ['wifi', 'paquet'],
  },
  'antenne-relais': {
    terme: 'Cell tower',
    definition:
      'A mobile network base station: it connects the phones in an area, the cell, by radio to the rest of the operator’s network. In France, those above 5 watts are authorised by the ANFR and shown on Cartoradio.',
    voirAussi: ['anfr', 'frequence'],
  },
  anfr: {
    terme: 'ANFR',
    definition:
      'Agence nationale des fréquences, the French national frequency agency: a public body that shares out frequency bands between their users in France, authorises antennas, checks public exposure to radio waves and deals with interference.',
    voirAussi: ['arcep', 'frequence'],
  },
  sftp: {
    terme: 'SFTP',
    definition:
      'A file transfer protocol that works inside an encrypted SSH connection (port 22). Despite its name, it is not a version of FTP; FTP encrypted by TLS is called FTPS.',
  },
  https: {
    terme: 'HTTPS',
    definition:
      'HTTP protected by TLS: the conversation between your browser and the server is encrypted. That is what the padlock shows, but it does not guarantee that the site is honest.',
  },
  requete: {
    terme: 'Request',
    definition:
      'A demand sent by the browser to a server, for example “give me the home page”. A single web page often triggers dozens of them (images, styles, scripts…).',
  },
  chiffrement: {
    terme: 'Encryption',
    definition:
      'Transforming a message, using a key, so that it cannot be read by anyone who does not have the key.',
  },
  // Module « Le voyage d’un e-mail ».
  smtp: {
    terme: 'SMTP',
    definition:
      'Simple Mail Transfer Protocol: the protocol that carries emails, from your email program to your outgoing server (port 587), then from server to server (port 25). It is not used to collect your mail: that is the job of IMAP or POP.',
    voirAussi: ['mx', 'imap'],
  },
  mx: {
    terme: 'MX record',
    definition:
      'An entry in the DNS that says which servers receive mail for a domain, each with a preference number: the lowest is tried first, the others are backups.',
    voirAussi: ['dns', 'smtp'],
  },
  starttls: {
    terme: 'STARTTLS',
    definition:
      'A command that switches a connection already open (SMTP, IMAP…) to TLS encryption. Between mail servers, it is often “opportunistic”: if the other side can’t do it, or if an attacker deletes the offer, the message goes in the clear.',
    voirAussi: ['tls', 'smtp'],
  },
  spf: {
    terme: 'SPF',
    definition:
      'Sender Policy Framework: a domain publishes in the DNS the list of machines allowed to send mail in its name. The check applies to the address on the envelope, not to the sender shown.',
    voirAussi: ['dkim', 'dmarc'],
  },
  dkim: {
    terme: 'DKIM',
    definition:
      'DomainKeys Identified Mail: the outgoing server signs each email with a secret key; the recipient checks the signature with the public key published in the DNS of the signing domain.',
    voirAussi: ['spf', 'dmarc'],
  },
  dmarc: {
    terme: 'DMARC',
    definition:
      'A rule published in the DNS by the domain of the sender shown: an email is only accepted as authentic if SPF or DKIM succeeds for that same domain. The domain also says what to do on failure (nothing, quarantine or reject).',
    voirAussi: ['spf', 'dkim'],
  },
  imap: {
    terme: 'IMAP and POP',
    definition:
      'Protocols for collecting your mail from the server. IMAP leaves messages on the server and keeps all your devices in sync; POP, which is older, downloads them, often deleting them from the server.',
    voirAussi: ['smtp'],
  },
  spam: {
    terme: 'Spam',
    definition:
      'An unsolicited message sent in bulk: advertising, scam, malware. Nearly half of the emails sent worldwide in 2025, according to the security company Kaspersky.',
    voirAussi: ['hameconnage', 'faux-positif'],
  },
  'faux-positif': {
    terme: 'False positive, false negative',
    definition:
      'The two errors of a yes/no classification. False positive: the system wrongly says “yes” (a real email filed as spam). False negative: it wrongly says “no” (spam that gets through). Reducing one often increases the other.',
  },
  'chiffrement-bout-en-bout': {
    terme: 'End-to-end encryption',
    definition:
      'Only the sender and the recipient have the keys: the service that carries the messages cannot read them. It does, however, see metadata (who, when).',
    voirAussi: ['chiffrement'],
  },
  // Module « Gouvernance technique ».
  iana: {
    terme: 'IANA',
    definition:
      'Internet Assigned Numbers Authority: the function that keeps the internet’s global lists (the DNS root, large blocks of IP addresses, protocol numbers). It grew out of Jon Postel’s notebook in the 1970s, and is performed today by PTI, a subsidiary of ICANN.',
    voirAussi: ['icann', 'rir'],
  },
  rir: {
    terme: 'Regional internet registry (RIR)',
    definition:
      'An organisation that assigns IP addresses in one region of the world: RIPE NCC (Europe, Middle East), APNIC (Asia-Pacific), ARIN (North America), LACNIC (Latin America and the Caribbean), AFRINIC (Africa). The rules there are written by the community, by consensus.',
    voirAussi: ['adresse-ip', 'iana'],
  },
  w3c: {
    terme: 'W3C',
    definition:
      'World Wide Web Consortium: an organisation founded in 1994 by Tim Berners-Lee, which publishes web standards (CSS, WCAG accessibility…). Unlike the IETF, it has members, mostly companies and universities.',
  },
  multipartite: {
    terme: 'Multistakeholder model',
    definition:
      'A way of governing the internet in which companies, the technical community, civil society and governments discuss together, instead of governments deciding alone among themselves (the intergovernmental model, as at the UN).',
  },
  anycast: {
    terme: 'Anycast',
    definition:
      'A technique where the same IP address is announced from many places: your request reaches the nearest server. The DNS root servers use it.',
    voirAussi: ['serveur-racine', 'bgp'],
  },
};

/** Entrée anglaise d'un terme ; un terme non traduit fait échouer la construction. */
export function entreeEn(id: string): Entree {
  const e = GLOSSAIRE_EN[id];
  if (!e) throw new Error(`Terme de glossaire sans traduction anglaise : ${id} (ajouter l'entrée dans src/data/en/glossaire.ts)`);
  return e;
}
