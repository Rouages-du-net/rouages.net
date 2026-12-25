// Mini-processeur pédagogique (module « Comment marche un ordinateur »).
//
// Mémoire : 16 cases de 8 bits (adresses 0 à 15, sur 4 bits).
// Une instruction tient dans une case : 4 bits de code d'opération (poids
// fort) et 4 bits d'adresse (poids faible). Un seul registre de calcul,
// l'accumulateur (ACC, 8 bits), un compteur de programme (CP) et un
// registre d'instruction (RI).
//
// Le cycle est découpé en trois phases, comme dans un vrai processeur :
// chercher (lire la case pointée par CP), décoder (comprendre le code),
// exécuter (faire l'action).
//
// Bilingue : les textes (noms d'instructions, journal, programmes) existent en
// français et en anglais ; le paramètre `langue` (français par défaut) choisit.
// Seul ./navigateur est importé de src/i18n (voir docs/TRADUCTION.md).
import { traduire, type Langue } from '../i18n/navigateur';

export const OPS = [
  { code: 0, nom: 'STOP', aide: "arrête le programme", nomEn: 'STOP', aideEn: 'stops the program' },
  { code: 1, nom: 'CHARGE', aide: "copie la case dans l'accumulateur", nomEn: 'LOAD', aideEn: 'copies the cell into the accumulator' },
  { code: 2, nom: 'AJOUTE', aide: "ajoute la case à l'accumulateur", nomEn: 'ADD', aideEn: 'adds the cell to the accumulator' },
  { code: 3, nom: 'RETIRE', aide: "retire la case de l'accumulateur", nomEn: 'SUB', aideEn: 'subtracts the cell from the accumulator' },
  { code: 4, nom: 'RANGE', aide: "copie l'accumulateur dans la case", nomEn: 'STORE', aideEn: 'copies the accumulator into the cell' },
  { code: 5, nom: 'SAUTE', aide: "continue à l'adresse indiquée", nomEn: 'JUMP', aideEn: 'carries on at the given address' },
  { code: 6, nom: 'SAUTE SI ZÉRO', aide: "saute seulement si l'accumulateur vaut 0", nomEn: 'JUMP IF ZERO', aideEn: 'jumps only if the accumulator is 0' },
] as const;

export type Phase = 'chercher' | 'decoder' | 'executer';

export interface Etat {
  memoire: number[]; // 16 cases, valeurs 0 à 255
  acc: number;
  cp: number;
  ri: number;
  phase: Phase;
  arrete: boolean;
  cycles: number;
  /** Description de la dernière action, pour la légende. */
  journal: string;
  /** Cases lues ou écrites par la dernière action (surlignage). */
  lues: number[];
  ecrites: number[];
}

export const decoder = (mot: number) => ({ code: mot >> 4, adresse: mot & 0xf });
export const nomOp = (code: number, langue: Langue = 'fr') => {
  const op = OPS.find((o) => o.code === code);
  return op ? traduire(langue)<string>(op.nom, op.nomEn) : '???';
};
export const assembler = (code: number, adresse = 0) => ((code & 0xf) << 4) | (adresse & 0xf);
export const binaire = (n: number, bits = 8) => n.toString(2).padStart(bits, '0');

/** Écrit une case de mémoire en clair : « CHARGE 14 » ou « (donnée 3) ». */
export function desassembler(mot: number, langue: Langue = 'fr'): string {
  const { code, adresse } = decoder(mot);
  const donnee = traduire(langue)(`(donnée ${mot})`, `(data ${mot})`);
  if (code === 0) return mot === 0 ? 'STOP' : donnee;
  if (code > 6) return donnee;
  return `${nomOp(code, langue)} ${adresse}`;
}

export function etatInitial(memoire: number[], langue: Langue = 'fr'): Etat {
  return {
    memoire: [...memoire],
    acc: 0,
    cp: 0,
    ri: 0,
    phase: 'chercher',
    arrete: false,
    cycles: 0,
    journal: traduire(langue)('Prêt. Le compteur de programme pointe sur la case 0.', 'Ready. The program counter points to cell 0.'),
    lues: [],
    ecrites: [],
  };
}

/** Avance d'une phase. Renvoie un nouvel état (l'ancien n'est pas modifié). */
export function pas(e: Etat, langue: Langue = 'fr'): Etat {
  if (e.arrete) return e;
  const t = traduire(langue);
  const s: Etat = { ...e, memoire: [...e.memoire], lues: [], ecrites: [] };
  if (s.phase === 'chercher') {
    s.ri = s.memoire[s.cp];
    s.lues = [s.cp];
    s.journal = t(
      `Chercher : je lis la case ${s.cp} (${binaire(s.ri)}) et je la place dans le registre d'instruction. Le compteur passe à ${(s.cp + 1) % 16}.`,
      `Fetch: I read cell ${s.cp} (${binaire(s.ri)}) and put it in the instruction register. The counter moves to ${(s.cp + 1) % 16}.`,
    );
    s.cp = (s.cp + 1) % 16;
    s.phase = 'decoder';
    return s;
  }
  const { code, adresse } = decoder(s.ri);
  if (s.phase === 'decoder') {
    s.journal =
      code <= 6
        ? t(
            `Décoder : les 4 premiers bits (${binaire(code, 4)}) veulent dire « ${nomOp(code)} », les 4 derniers (${binaire(adresse, 4)}) désignent la case ${adresse}.`,
            `Decode: the first 4 bits (${binaire(code, 4)}) mean “${nomOp(code, 'en')}”, the last 4 (${binaire(adresse, 4)}) point to cell ${adresse}.`,
          )
        : t(
            `Décoder : le code ${binaire(code, 4)} ne correspond à aucune instruction. Le processeur s'arrête.`,
            `Decode: code ${binaire(code, 4)} matches no instruction. The processor stops.`,
          );
    s.phase = 'executer';
    return s;
  }
  // Exécuter
  s.cycles++;
  s.phase = 'chercher';
  switch (code) {
    case 0:
      s.arrete = true;
      s.journal = t('Exécuter : STOP. Le programme est terminé.', 'Execute: STOP. The program has finished.');
      break;
    case 1:
      s.acc = s.memoire[adresse];
      s.lues = [adresse];
      s.journal = t(
        `Exécuter : l'accumulateur reçoit le contenu de la case ${adresse}, soit ${s.acc}.`,
        `Execute: the accumulator receives the contents of cell ${adresse}, which is ${s.acc}.`,
      );
      break;
    case 2: {
      const somme = s.acc + s.memoire[adresse];
      s.lues = [adresse];
      s.journal = t(
        `Exécuter : ${s.acc} + ${s.memoire[adresse]} = ${somme % 256}${somme > 255 ? ' (dépassement : on ne garde que 8 bits)' : ''}.`,
        `Execute: ${s.acc} + ${s.memoire[adresse]} = ${somme % 256}${somme > 255 ? ' (overflow: only 8 bits are kept)' : ''}.`,
      );
      s.acc = somme % 256;
      break;
    }
    case 3: {
      const diff = s.acc - s.memoire[adresse];
      s.lues = [adresse];
      s.journal = t(
        `Exécuter : ${s.acc} − ${s.memoire[adresse]} = ${(diff + 256) % 256}${diff < 0 ? ' (passage sous zéro : on repart de 255)' : ''}.`,
        `Execute: ${s.acc} − ${s.memoire[adresse]} = ${(diff + 256) % 256}${diff < 0 ? ' (below zero: it wraps round to 255)' : ''}.`,
      );
      s.acc = (diff + 256) % 256;
      break;
    }
    case 4:
      s.memoire[adresse] = s.acc;
      s.ecrites = [adresse];
      s.journal = t(
        `Exécuter : la case ${adresse} reçoit la valeur de l'accumulateur, ${s.acc}.`,
        `Execute: cell ${adresse} receives the accumulator’s value, ${s.acc}.`,
      );
      break;
    case 5:
      s.cp = adresse;
      s.journal = t(`Exécuter : saut. Le compteur de programme passe à ${adresse}.`, `Execute: jump. The program counter moves to ${adresse}.`);
      break;
    case 6:
      if (s.acc === 0) {
        s.cp = adresse;
        s.journal = t(`Exécuter : l'accumulateur vaut 0, donc on saute à la case ${adresse}.`, `Execute: the accumulator is 0, so we jump to cell ${adresse}.`);
      } else {
        s.journal = t(`Exécuter : l'accumulateur vaut ${s.acc}, pas 0 : on ne saute pas.`, `Execute: the accumulator is ${s.acc}, not 0: no jump.`);
      }
      break;
    default:
      s.arrete = true;
      s.journal = t('Exécuter : instruction inconnue, arrêt.', 'Execute: unknown instruction, stop.');
  }
  return s;
}

/** Programmes d'exemple. */
export const PROGRAMMES: Record<string, { nom: string; description: string; nomEn: string; descriptionEn: string; memoire: number[] }> = {
  addition: {
    nom: '2 + 3',
    description: 'Charge 2 (case 14), ajoute 3 (case 15), range le résultat dans la case 13, puis s’arrête.',
    nomEn: '2 + 3',
    descriptionEn: 'Loads 2 (cell 14), adds 3 (cell 15), stores the result in cell 13, then stops.',
    memoire: (() => {
      const m = new Array(16).fill(0);
      m[0] = assembler(1, 14); // CHARGE 14
      m[1] = assembler(2, 15); // AJOUTE 15
      m[2] = assembler(4, 13); // RANGE 13
      m[3] = assembler(0); // STOP
      m[14] = 2;
      m[15] = 3;
      return m;
    })(),
  },
  rebours: {
    nom: 'Compte à rebours',
    description: 'Part de 3 (case 15) et retire 1 (case 14) jusqu’à 0 : une boucle, grâce aux sauts.',
    nomEn: 'Countdown',
    descriptionEn: 'Starts from 3 (cell 15) and subtracts 1 (cell 14) until it reaches 0: a loop, thanks to jumps.',
    memoire: (() => {
      const m = new Array(16).fill(0);
      m[0] = assembler(1, 15); // CHARGE 15
      m[1] = assembler(6, 5); // SAUTE SI ZÉRO 5
      m[2] = assembler(3, 14); // RETIRE 14
      m[3] = assembler(4, 15); // RANGE 15
      m[4] = assembler(5, 1); // SAUTE 1
      m[5] = assembler(0); // STOP
      m[14] = 1;
      m[15] = 3;
      return m;
    })(),
  },
};
