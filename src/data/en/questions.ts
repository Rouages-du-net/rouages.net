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
};
