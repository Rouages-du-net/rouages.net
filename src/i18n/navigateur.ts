// Langue côté navigateur, pour les scripts des animations pas à pas.
//
// Ce module ne contient que le strict nécessaire (pas le dictionnaire
// INTERFACE de ./index.ts) et n'est importé que par src/lib/pasapas.ts et par
// des animations qui importent déjà pasapas : le bundler le range dans le même
// fichier que pasapas, sans requête de plus sur les pages françaises. Un script
// qui n'utilise pas pasapas (recherche, clins d'œil, QuestionDns…) choisit sa
// langue lui-même en une ligne, sans import (voir docs/TRADUCTION.md).

export type Langue = 'fr' | 'en';

/** Langue de la page affichée, d'après <html lang>. */
export function langueDocument(): Langue {
  return document.documentElement.lang === 'en' ? 'en' : 'fr';
}

/** Choisit entre un texte français et sa traduction : `const t = traduire(l); t('Bonjour', 'Hello')`. */
export function traduire(langue: Langue) {
  return <T>(fr: T, en: T): T => (langue === 'en' ? en : fr);
}

/** Préfixe des légendes pas à pas : « Étape 2 sur 5 : » / « Step 2 of 5: ». Repris par INTERFACE. */
export const ETAPE_SUR: Record<Langue, (n: number | string, total: number | string) => string> = {
  fr: (n, total) => `Étape ${n} sur ${total}\u00a0: `,
  en: (n, total) => `Step ${n} of ${total}: `,
};
