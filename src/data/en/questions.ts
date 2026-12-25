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
};
