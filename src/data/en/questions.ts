// « Test yourself » : questions de sortie des modules traduits en anglais
// (composant TesteToi sur une page /en/). Mêmes questions, mêmes étapes et
// mêmes réponses que la fiche française (src/data/profs.ts), traduites.
// tests/unit/traductions.test.ts vérifie la correspondance avec le français.
import type { Question } from '../profs';

export interface QuestionsTraduites {
  questions: Question[];
  /** Titre (anglais) de chaque étape citée par une question. */
  titresEtapes: Record<string, string>;
}

export const QUESTIONS_EN: Record<string, QuestionsTraduites> = {
  'entree-a-la-page': {
    questions: [
      {
        q: 'Why does the browser have to ask the DNS before sending its request?',
        etape: 'nom',
        r: 'Because the computer only understands numbers, IP addresses, not a name like “rouages.net”. The DNS, a directory spread across many servers, translates the name into an address.',
      },
      {
        q: 'What does TCP do so that the page arrives complete and in the right order?',
        etape: 'liaison',
        r: 'After a three-way handshake (SYN, SYN-ACK, ACK), TCP numbers each packet, acknowledges receipt, puts packets that arrive out of order back in order and has lost ones sent again.',
      },
      {
        q: 'How do the browser and the server make a secret key without sending it over the network, and what is the certificate for?',
        etape: 'cadenas',
        r: 'Each keeps a secret and only sends a mixture; by combining its own secret with the other’s mixture, each gets the same key, which the eavesdropper cannot work out (Diffie-Hellman). The certificate proves the server is entitled to speak for the site, not that its owner is honest.',
      },
    ],
    titresEtapes: {
      nom: 'The name becomes an address',
      liaison: 'Opening the connection',
      cadenas: 'The padlock',
    },
  },
  ordinateur: {
    questions: [
      {
        q: 'How many different values can a byte take?',
        etape: 'binaire',
        r: '256 values, from 0 to 255: a byte groups 8 bits, and each bit can be 0 or 1.',
      },
      {
        q: 'When is the output of an XOR (exclusive OR) gate on, and what will it be used for?',
        etape: 'portes',
        r: 'The output of the XOR gate is on when only one of the two inputs is on (not both). We will use it to add.',
      },
      {
        q: 'What does the processor do over and over, and what is the program counter for?',
        etape: 'processeur',
        r: 'It repeats the same loop endlessly: fetch an instruction from memory, decode it, execute it, then move on to the next one, billions of times a second. The program counter says which memory cell holds the next instruction to read.',
      },
    ],
    titresEtapes: {
      binaire: 'Everything is a number',
      portes: 'Logic gates',
      processeur: 'The processor: fetch, decode, execute',
    },
  },
  couches: {
    questions: [
      {
        q: 'Why is the network split into layers?',
        etape: 'pourquoi',
        r: 'So that each layer does a single job and serves the layer above, without knowing about the others. You can then change one layer, for example switch from a cable to Wi-Fi, without touching the others: the browser sees no difference.',
      },
      {
        q: 'When your request goes through a router, what changes in its headers, and what doesn’t?',
        etape: 'encapsulation',
        r: 'The router throws away the Ethernet header and builds a new one, with new source and destination MAC addresses, and it lowers the TTL by 1. The IP addresses, the TCP ports and the HTTP request do not change (except for address translation by a home router).',
      },
      {
        q: 'Does the internet follow the seven-layer OSI model?',
        etape: 'tcp-ip',
        r: 'No: the internet follows the TCP/IP model, with four layers (link, internet, transport, application). OSI layers 5 and 6 have no box of their own in it: applications do that work. OSI’s numbers are kept as a shared vocabulary.',
      },
    ],
    titresEtapes: {
      pourquoi: 'Why layers?',
      encapsulation: 'Envelope inside envelope',
      'tcp-ip': 'The internet model: TCP/IP',
    },
  },
  ondes: {
    questions: [
      {
        q: 'Why does your Wi-Fi slow down when lots of devices use it at the same time?',
        etape: 'ecouter',
        r: 'On a given channel, only one radio can talk at a time. Each device listens before transmitting and picks a random waiting time; if there is a collision, it tries again with a longer wait. Talking time is shared: with ten active devices, each gets only about a tenth of it, and collisions waste a little more.',
      },
      {
        q: 'Why does 64-QAM give more throughput than 4-QAM, and why isn’t it used all the time?',
        etape: 'modulation',
        r: 'With 64 points, each symbol carries 6 bits instead of 2. But the points are closer together: the noise that blurs the signal more easily pushes a received point towards its neighbour, and the receiver gets it wrong. Dense grids are therefore only used when the signal is good, for example close to the home router.',
      },
      {
        q: 'Your GPS is switched off. Does your mobile operator still know where you are?',
        etape: 'position',
        r: 'Yes, roughly: to route calls and messages to you, the network knows which antenna your phone is connected to. Accuracy ranges from a few hundred metres in town to several kilometres in the countryside. The law limits the use of this data to routing, except with consent, for emergency calls or retention duties. Aeroplane mode cuts this connection.',
      },
    ],
    titresEtapes: {
      ecouter: 'Listen before you talk',
      modulation: 'Putting bits on a wave',
      position: 'What the network knows about your location',
    },
  },
  'adresses-ip': {
    questions: [
      {
        q: 'How many bits does an IPv4 address have, and why is each of its four numbers between 0 and 255?',
        etape: 'ipv4',
        r: '32 bits, cut into four bytes of 8 bits. With 8 bits, you can write 256 values, from 0 to 255: so each number is a piece of one single big number, cut into four to make it readable.',
      },
      {
        q: 'How do you shorten 2001:0db8:0000:0000:0000:0000:0000:0001, and what are the two shortcut rules?',
        etape: 'ipv6',
        r: 'You write 2001:db8::1. First rule: remove the zeros at the start of each group. Second rule: replace a single run of all-zero groups with “::”, never two, otherwise nobody could tell how many groups each one stands for.',
      },
      {
        q: 'With a /n prefix, how many machines can an IPv4 network hold, and why do you take away two addresses?',
        etape: 'masque',
        r: 'A /n network has 2 to the power (32 − n) addresses, but only 2 to the power (32 − n), minus 2, machines: the first address (machine bits all at 0) identifies the network, the last (all at 1) is used for broadcast. Exceptions: /31 and /32.',
      },
    ],
    titresEtapes: {
      ipv4: 'An IPv4 address, four bytes',
      ipv6: 'IPv6: eight groups in hexadecimal',
      masque: 'The mask: where the network ends',
    },
  },
  'client-serveur': {
    questions: [
      {
        q: 'What makes a program the “client” in a conversation?',
        etape: 'qui-demande',
        r: 'It is the one that opens the conversation: the client asks, the server answers. The browser on your phone is a client; the server is a program waiting to be asked for something.',
      },
      {
        q: 'What does the port identify, compared with the IP address, and which port does HTTPS use by default?',
        etape: 'ports',
        r: 'The IP address identifies the machine, like the address of a block of flats; the port identifies the program you are talking to, like the flat number. HTTPS uses port 443.',
      },
      {
        q: 'What do the code families 2xx, 3xx, 4xx and 5xx mean, and what is the Host line of a request for?',
        etape: 'http',
        r: '2xx: all is well (200); 3xx: redirection, it’s somewhere else (301); 4xx: client error (404); 5xx: server problem (500). The Host line says which site you want: that way, a single server, at a single IP address, can host many sites.',
      },
    ],
    titresEtapes: {
      'qui-demande': 'Who asks, who answers',
      ports: 'One address, several doors: ports',
      http: 'An HTTP conversation',
    },
  },
  materialite: {
    questions: [
      {
        q: 'Which way does a message sent from Paris to Lagos travel?',
        etape: 'cables',
        r: 'Not through space: it rushes through optical fibres, under the roads, then through cables laid on the seabed. Satellites carry only a tiny share of the capacity (0.37% of the international capacity of the United States).',
      },
      {
        q: 'According to ADEME, what share of a smartphone’s carbon footprint comes from making it?',
        etape: 'telephone',
        r: '99% according to ADEME: almost all of a smartphone’s carbon footprint comes from making it (mining the metals, etching the chips, assembling, transporting), before it is even switched on.',
      },
      {
        q: 'Why do published figures for the cost of a request vary from 1 to more than 100?',
        etape: 'combien',
        r: 'Because they do not all count the same thing. Figures change with the scope (server alone, or also network, screen, manufacturing), the year, the electricity used, the task and who publishes. Before believing a figure, ask: who publishes it, in which year, and what is counted?',
      },
    ],
    titresEtapes: {
      cables: 'Where does your message go?',
      telephone: 'What a phone weighs before it is switched on',
      combien: 'One request: how much?',
    },
  },
  'histoire-internet': {
    questions: [
      {
        q: 'In Louis Pouzin’s CYCLADES network, who checks that everything has arrived?',
        etape: 'reseau',
        r: 'The computers at both ends. The network simply carried independent packets, “datagrams”; an idea taken up by TCP/IP, where TCP numbers the packets, asks again for the missing ones and puts them back in order.',
      },
      {
        q: 'Why was the DNS invented in 1983?',
        etape: 'noms',
        r: 'Because the directory of computer names, a single file kept by hand (HOSTS.TXT), was getting too big to manage. The DNS shares out this directory: each domain manages its own names.',
      },
      {
        q: 'What is the difference between the web and the internet?',
        etape: 'web',
        r: 'The web is made up of pages connected by links. The internet is the network that carries them, along with many other services: emails, video calls, games, apps. The web was born at CERN on an internet that already existed.',
      },
    ],
    titresEtapes: {
      reseau: 'A network of networks',
      noms: 'Names rather than numbers',
      web: 'The web is not the internet',
    },
  },
  courriel: {
    questions: [
      {
        q: 'How does the outgoing server know which server to deliver a message addressed to sam@example.net to?',
        etape: 'mx',
        r: 'It reads the domain after the @, example.net, and asks the DNS for its MX records: the list of receiving servers, each with a preference. It first tries the one with the lowest number; if none of them answers, it keeps the message and tries again for several days.',
      },
      {
        q: 'Why can a spoofed message pass the SPF and DKIM checks, and what does DMARC check on top of that?',
        etape: 'preuves',
        r: 'Because the scammer can send from their own domain, authorised by SPF and signed by DKIM, while showing a bank’s address in the From:. DMARC requires at least one of the two proofs to be about the domain shown in the From:; otherwise the message fails, and the bank can ask for it to be rejected.',
      },
      {
        q: 'Why can your email provider read your emails, even if the connection is encrypted?',
        etape: 'qui-lit',
        r: 'TLS only protects each leg between two machines: at each server, the message is decrypted, then stored. Only end-to-end encryption, done on the sender’s and the recipient’s devices (PGP, S/MIME), hides it from the servers, and it is still rare because it is hard to use.',
      },
    ],
    titresEtapes: {
      mx: 'Finding the recipient’s server',
      preuves: 'Proving who sends: SPF, DKIM, DMARC',
      'qui-lit': 'Who can read your emails?',
    },
  },
  'gouvernance-technique': {
    questions: [
      {
        q: 'Why does everyone follow the internet’s technical rules, when almost all of them are voluntary?',
        etape: 'couches',
        r: 'Because a device that doesn’t speak like the others can’t talk to anyone. No organisation has the power to impose these rules on its own: they are respected because it is in everyone’s interest to be understood.',
      },
      {
        q: 'How does the IETF make its decisions, since there is no voting?',
        etape: 'consensus',
        r: 'By “rough consensus”: not everyone has to agree, but no serious objection may be left unanswered. To get a sense of the room, people sometimes hum instead of raising their hands.',
      },
      {
        q: 'Why do the DNS root servers have 13 letters, and how is each letter copied today?',
        etape: 'racine',
        r: 'At the start, a DNS answer had to fit in 512 bytes: there was only room for 13 server names. Today, each letter is copied hundreds of times thanks to anycast, which makes about 2,000 copies around the world.',
      },
    ],
    titresEtapes: {
      couches: 'Who runs the internet?',
      consensus: 'No kings, no presidents, no votes',
      racine: 'Names and the root',
    },
  },
};
