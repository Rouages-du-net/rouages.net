// Logique du jeu « Casse le code » (/jeux/casse-le-code/).
//
//   - Vigenère (en fait décrit par Giovan Battista Bellaso en 1553) : une clé
//     de plusieurs lettres, chaque lettre décale une lettre du message ;
//   - indice de coïncidence (William F. Friedman, 1922) : la probabilité que
//     deux lettres tirées au hasard dans un texte soient identiques. Il est
//     élevé pour une langue, bas pour un texte « au hasard », ce qui trahit la
//     longueur de la clé ;
//   - une fois la longueur connue, chaque colonne est un simple César, que
//     l'analyse des fréquences (al-Kindi, IXe siècle) casse ;
//   - AES (FIPS 197) via WebCrypto, pour montrer l'effet d'avalanche.
// César et les fréquences du français viennent de src/lib/securite.ts.

import { ecartAuFrancais, cesar, FREQ_FR, normaliser } from './securite';

const A = 65;
const estLettre = (c: string) => c >= 'A' && c <= 'Z';

/** Chiffre de Vigenère : la clé n'avance que sur les lettres (le reste est inchangé). */
export function vigenere(texte: string, cle: string, sens: 1 | -1 = 1): string {
  const k = normaliser(cle).replace(/[^A-Z]/g, '');
  if (!k) return normaliser(texte);
  let i = 0;
  return [...normaliser(texte)]
    .map((c) => {
      if (!estLettre(c)) return c;
      const d = k.charCodeAt(i++ % k.length) - A;
      return String.fromCharCode(((c.charCodeAt(0) - A + sens * d + 26) % 26) + A);
    })
    .join('');
}

/** Les lettres seules, en majuscules sans accents. */
export const lettres = (texte: string) => normaliser(texte).replace(/[^A-Z]/g, '');

/** Indice de coïncidence d'un texte (lettres seulement). */
export function indiceCoincidence(texte: string): number {
  const l = lettres(texte);
  const n = l.length;
  if (n < 2) return 0;
  const f = new Array(26).fill(0);
  for (const c of l) f[c.charCodeAt(0) - A]++;
  return f.reduce((s, x) => s + x * (x - 1), 0) / (n * (n - 1));
}

/** Indice de coïncidence attendu pour du français (somme des carrés des fréquences). */
export const IC_FRANCAIS = FREQ_FR.reduce((s, p) => s + (p / 100) ** 2, 0);
/** Indice de coïncidence d'un texte où chaque lettre serait tirée au hasard. */
export const IC_HASARD = 1 / 26;

/** Répartit les lettres en `n` colonnes : la 1re, la (n+1)e, la (2n+1)e… dans la colonne 0. */
export function colonnes(texte: string, n: number): string[] {
  const res = Array.from({ length: n }, () => '');
  [...lettres(texte)].forEach((c, i) => (res[i % n] += c));
  return res;
}

/** Indice de coïncidence moyen des colonnes, si la clé avait `n` lettres. */
export function icMoyen(texte: string, n: number): number {
  const cols = colonnes(texte, n);
  return cols.reduce((s, c) => s + indiceCoincidence(c), 0) / n;
}

/**
 * Longueur de clé probable : la plus petite longueur dont l'indice moyen
 * s'approche de celui du français (les multiples de la bonne longueur
 * ressemblent aussi au français : on garde la plus petite).
 */
export function longueurProbable(texte: string, max = 10): number {
  const seuil = (IC_FRANCAIS + IC_HASARD) / 2;
  for (let n = 1; n <= max; n++) if (icMoyen(texte, n) > seuil) return n;
  let meilleure = 1;
  for (let n = 2; n <= max; n++) if (icMoyen(texte, n) > icMoyen(texte, meilleure)) meilleure = n;
  return meilleure;
}

/** Décalage qui rend une colonne la plus « française » (analyse des fréquences). */
export function decalageProbable(colonne: string): number {
  let meilleur = 0;
  let score = Infinity;
  for (let k = 0; k < 26; k++) {
    const s = ecartAuFrancais(cesar(colonne, -k));
    if (s < score) {
      score = s;
      meilleur = k;
    }
  }
  return meilleur;
}

/** Retrouve la clé d'un message chiffré par Vigenère, sans la connaître. */
export function casserVigenere(chiffre: string, max = 10): string {
  const n = longueurProbable(chiffre, max);
  return colonnes(chiffre, n)
    .map((c) => String.fromCharCode(decalageProbable(c) + A))
    .join('');
}

// ——— Chiffrement moderne ———

/** 16 octets (un bloc AES) à partir d'un texte : UTF-8, tronqué ou complété par des espaces. */
export function bloc16(texte: string): Uint8Array {
  const b = new Uint8Array(16).fill(0x20);
  b.set(new TextEncoder().encode(texte).slice(0, 16));
  return b;
}

export const hex = (o: Uint8Array) => [...o].map((x) => x.toString(16).padStart(2, '0')).join('');
export const depuisHex = (h: string) => new Uint8Array((h.match(/../g) ?? []).map((x) => parseInt(x, 16)));

/** Nombre de bits qui diffèrent entre deux suites d'octets de même longueur. */
export function bitsDifferents(a: Uint8Array, b: Uint8Array): number {
  let n = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    let x = a[i] ^ b[i];
    while (x) {
      n += x & 1;
      x >>= 1;
    }
  }
  return n;
}

/**
 * Chiffre un seul bloc de 16 octets avec AES (la fonction de base de la
 * norme FIPS 197), via l'API WebCrypto du navigateur. WebCrypto n'offre pas
 * le bloc nu : on utilise le mode CBC avec un vecteur d'initialisation nul,
 * dont le premier bloc de sortie est exactement AES(clé, bloc). À ne jamais
 * faire pour de vrai (un IV fixe trahit les messages identiques) : ici, c'est
 * seulement pour observer la fonction AES elle-même.
 */
export async function blocAES(cle: Uint8Array, bloc: Uint8Array, sc: SubtleCrypto = crypto.subtle): Promise<Uint8Array> {
  const k = await sc.importKey('raw', cle, { name: 'AES-CBC' }, false, ['encrypt']);
  const sortie = await sc.encrypt({ name: 'AES-CBC', iv: new Uint8Array(16) }, k, bloc);
  return new Uint8Array(sortie).slice(0, 16);
}

// ——— Les messages du jeu ———

/** Niveau 1 : message chiffré par César, clé 11. */
export const CLAIR_CESAR =
  'Rendez-vous demain soir sous le vieux pont de la riviere. Apporte la carte du reseau et ne parle a personne de ce message, les murs ont des oreilles et les routeurs aussi.';
export const CLE_CESAR = 11;

/** Niveau 2 : message chiffré par Vigenère (Bellaso), clé « BELLASO » (7 lettres). */
export const CLAIR_VIGENERE =
  'Pendant trois siecles, personne n a publie de methode pour casser ce chiffre. Beaucoup le croyaient sur. ' +
  'Son secret tient en une idee simple : chaque lettre du message est decalee d un nombre different, donne par une lettre de la cle. ' +
  'La meme lettre du message ne devient donc pas toujours la meme lettre chiffree, et les frequences se melangent. ' +
  'Mais la cle se repete. Si on devine sa longueur, on peut ranger les lettres en colonnes, et chaque colonne redevient un simple chiffre de Cesar. ' +
  'Il suffit alors de compter les lettres de chaque colonne, comme le decrivait deja al-Kindi il y a plus de mille ans. ' +
  'Bravo : tu viens de refaire en quelques minutes le travail des cryptanalystes du dix-neuvieme siecle.';
export const CLE_VIGENERE = 'BELLASO';
