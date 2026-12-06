// « Pose ta question » (/question/) : sans IA générative. On réduit la question
// à ses mots importants, on cherche les termes du glossaire qu'elle contient,
// puis l'index du site (Pagefind) retrouve les passages qui en parlent. La page
// cite ces passages tels quels, avec leur lien : elle ne rédige pas de réponse.

/** Mots trop courants pour aider la recherche (articles, pronoms, mots interrogatifs…). */
const VIDES = new Set(
  `a à ai aie as au aux avec avoir c ça ca ce ceci cela celle celles celui ces cet cette chez combien comme comment
  d dans de des donc dont du elle elles en encore entre es est et été être eu fait faire faut font hors il ils j je
  l la le les leur leurs lui m ma mais me même mes moi moins mon n ne ni nos notre nous on ont ou où par pas peu peut
  peuvent peux plus pour pourquoi qu quand que quel quelle quelles quels qui quoi s sa sans se ses si sois son sont
  sur suis t ta te tes toi ton tous tout toute toutes très tu un une va vais vas vers veut veux vont vos votre vous vrai
  vraiment y est-ce qu-est-ce quest-ce chose choses truc trucs exactement donc alors aussi bien déjà toujours jamais
  souvent explique expliquer expliquez dire dis savoir sait sais signifie veut-dire sous depuis avant après
  pendant contre selon parmi via tel telle tels telles autre autres`.split(/\s+/),
);

/** Minuscules, sans accents, pour comparer des mots. */
export function normaliser(texte: string): string {
  return texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Les mots importants d'une question, dans l'ordre, sans doublon.
 * « Pourquoi mon adresse IP change-t-elle ? » → ['adresse', 'ip', 'change']
 */
export function motsCles(question: string): string[] {
  const mots = question
    .toLowerCase()
    .replace(/[’']/g, ' ') // l'adresse → l adresse
    .replace(/-t-(il|elle|on|ils|elles)\b/g, ' ') // change-t-elle → change
    .replace(/-(je|tu|il|elle|on|nous|vous|ils|elles|ce)\b/g, ' ') // est-ce, peut-on
    .split(/[^\p{L}\p{N}.+#-]+/u)
    .map((m) => m.replace(/^[.-]+|[.-]+$/g, ''))
    .filter((m) => m.length >= 2 && !VIDES.has(m) && !VIDES.has(normaliser(m)));
  return [...new Set(mots)];
}

export interface TermeGlossaire {
  id: string;
  terme: string;
  definition: string;
}

/**
 * Les termes du glossaire présents dans la question (« adresse IP », « DNS »…),
 * les plus longs d'abord, trois au plus.
 */
export function termesCites(question: string, glossaire: TermeGlossaire[], max = 3): TermeGlossaire[] {
  const q = ` ${normaliser(question).replace(/[^\p{L}\p{N}]+/gu, ' ')} `;
  return glossaire
    .map((t) => ({ t, cle: normaliser(t.terme).replace(/\([^)]*\)/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() }))
    .filter(({ cle }) => cle.length >= 2 && q.includes(` ${cle} `))
    .sort((a, b) => b.cle.length - a.cle.length)
    .slice(0, max)
    .map(({ t }) => t);
}

export interface Passage {
  url: string;
  titre: string;
  page: string;
  extrait: string;
}

/**
 * Classe les passages trouvés par plusieurs recherches (la question entière,
 * puis chaque mot-clé) : un passage trouvé par plusieurs recherches, et haut
 * placé, passe devant. `rang` commence à 0.
 */
export function classer(trouvailles: { passage: Passage; rang: number; poids: number }[], max = 6): Passage[] {
  const scores = new Map<string, { passage: Passage; score: number }>();
  for (const { passage, rang, poids } of trouvailles) {
    const s = scores.get(passage.url) ?? { passage, score: 0 };
    s.score += poids / (rang + 1);
    scores.set(passage.url, s);
  }
  return [...scores.values()].sort((a, b) => b.score - a.score).slice(0, max).map((s) => s.passage);
}
