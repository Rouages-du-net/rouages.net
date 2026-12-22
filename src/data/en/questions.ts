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
};
