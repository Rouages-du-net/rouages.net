// Langues du site : le français (par défaut, sans préfixe d'URL) et l'anglais
// (sous /en/). Voir docs/TRADUCTION.md.
//
// - Côté serveur (composants .astro) : `langueDe(Astro.url)`.
// - Côté navigateur (scripts) : `langueDocument()` et `traduire()` de
//   ./navigateur.ts, qui lit <html lang>. Ce fichier-ci, avec son dictionnaire,
//   n'est pas importé par les scripts : il grossirait chaque page d'une requête.
// - Textes d'interface partagés (layout, composants communs) : `INTERFACE`.
// - Textes propres à une animation : `traduire(langue)('texte fr', 'texte en')`,
//   à côté de leur usage, pour que le français reste lisible dans le code.
//
import { ETAPE_SUR, traduire, type Langue } from './navigateur';
import { versions } from './traductions';

export { traduire, type Langue };
export const LANGUES: Langue[] = ['fr', 'en'];
export const LANGUE_PAR_DEFAUT: Langue = 'fr';

/** Langue d'une page d'après son chemin : /en/… → 'en', tout le reste → 'fr'. */
export function langueDe(url: URL | string): Langue {
  const chemin = typeof url === 'string' ? url : url.pathname;
  return /^\/en(\/|$)/.test(chemin) ? 'en' : 'fr';
}

/**
 * Adresse d'une page du site dans une langue : la version anglaise si la paire
 * existe dans src/i18n/traductions.ts, sinon l'adresse donnée (page restée en
 * français). L'ancre éventuelle est conservée :
 * lienTraduit('/modules/ordinateur/#portes', 'en') → '/en/modules/ordinateur/#portes'.
 * Voir aussi le composant LienTraduit.astro, qui ajoute « (in French) ».
 */
export function lienTraduit(chemin: string, langue: Langue): string {
  const [page, ancre] = chemin.split('#');
  const v = versions(page);
  return v ? v[langue] + (ancre !== undefined ? `#${ancre}` : '') : chemin;
}

/** Code de locale pour les dates et les nombres (anglais britannique : « 14 December 2026 »). */
export const LOCALE: Record<Langue, string> = { fr: 'fr-FR', en: 'en-GB' };

/** Date lisible : « 14 décembre 2026 » ou « 14 December 2026 ». */
export function dateLisible(iso: string, langue: Langue): string {
  return new Date(iso).toLocaleDateString(LOCALE[langue], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Nombre lisible : « 204 000 » ou « 204,000 ». */
export function nombreLisible(n: number, langue: Langue): string {
  return n.toLocaleString(LOCALE[langue]);
}

/** Textes d'interface communs (layout et composants partagés). */
export const INTERFACE = {
  fr: {
    nomSite: 'Les rouages du net',
    descriptionSite: "Internet, l'informatique et l'IA expliqués de manière animée, sans masquer la vraie technologie.",
    ogLocale: 'fr_FR',
    navigation: 'Navigation principale',
    liensNav: [
      { href: '/ia/', texte: "L'IA" },
      { href: '/notions/', texte: 'Notions' },
      { href: '/glossaire/', texte: 'Glossaire' },
      { href: '/jeux/', texte: 'Jeux' },
      { href: '/veille/', texte: 'Veille' },
    ],
    accueil: '/',
    recherche: '/recherche/',
    rechercherLabel: 'Rechercher sur le site',
    rechercherPlaceholder: 'Rechercher…',
    rechercherBouton: 'Lancer la recherche',
    autreLangue: 'English',
    autreLangueTitre: 'Read this page in English',
    etapeN: (n: number) => `Étape ${n} : `,
    etapeSur: ETAPE_SUR.fr,
    ordreDeGrandeur: 'Ordre de grandeur indicatif',
    aObserver: 'À observer',
    aRetenir: 'À retenir',
    animationAVenir: 'Animation à venir',
    encartHistoire: "Un peu d'histoire",
    encartDecide: 'Qui décide ?',
    encartVerifie: 'Vérifie toi-même',
    encartMythes: 'Idées reçues',
    enBref: 'En bref',
    niveaux: ['🟢 Découverte', '🟡 Curieux', '🔴 Ingénieur'],
    niveauDeLecture: 'Niveau de lecture',
    voirTroisNiveaux: 'Voir les trois niveaux',
    revenirMonNiveau: 'Revenir à mon niveau',
    modeLecture: 'Mode de lecture',
    uneEtapeParEcran: 'Une étape par écran',
    toutSurUnePage: 'Tout sur une page',
    changerEtape: 'Changer d’étape',
    etapePrecedente: '← Étape précédente',
    etapeSuivante: 'Étape suivante →',
    etapesDuParcours: 'Étapes du parcours',
    misAJour: 'Mis à jour le',
    evolutif: (precision: string) => `Ce sujet évolue vite${precision} : vérifie s'il y a du nouveau depuis cette date.`,
    sources: 'Sources',
    derniereVerification: 'Dernière vérification :',
    typesSource: { primaire: 'Source primaire', recherche: 'Recherche', presse: 'Presse', wikipedia: 'Wikipédia', site: 'Site' },
    // Langue d'une source, quand ce n'est pas celle de la page.
    languesSource: { en: 'en anglais', es: 'en espagnol', de: 'en allemand', ru: 'en russe', ja: 'en japonais', pt: 'en portugais', fi: 'en finnois', zh: 'en chinois', tr: 'en turc' } as Record<string, string>,
    lienArchive: 'archive',
    testeToi: 'Teste-toi',
    testeToiIntro: "Trois questions pour vérifier ce que tu as retenu. Réponds de tête ou par écrit, puis déplie la réponse pour comparer. Pas de note : c'est pour toi.",
    voirReponse: 'Voir la réponse',
    pourRevoir: 'Pour revoir :',
    enConstruction: ' · module en construction',
  },
  en: {
    nomSite: 'Les rouages du net',
    descriptionSite: 'The internet, computing and AI explained with animations, without hiding the real technology.',
    ogLocale: 'en_GB',
    navigation: 'Main navigation',
    liensNav: [
      { href: '/en/modules/entree-a-la-page/', texte: 'From Enter to the page' },
      { href: '/en/paths/', texte: 'Guided paths' },
      { href: '/en/glossary/', texte: 'Glossary' },
    ],
    accueil: '/en/',
    recherche: '/en/search/',
    rechercherLabel: 'Search the site',
    rechercherPlaceholder: 'Search…',
    rechercherBouton: 'Search',
    autreLangue: 'Français',
    autreLangueTitre: 'Lire cette page en français',
    etapeN: (n: number) => `Step ${n}: `,
    etapeSur: ETAPE_SUR.en,
    ordreDeGrandeur: 'Rough order of magnitude',
    aObserver: 'What to look for',
    aRetenir: 'Key takeaway',
    animationAVenir: 'Animation coming soon',
    encartHistoire: 'A bit of history',
    encartDecide: 'Who decides?',
    encartVerifie: 'Check it yourself',
    encartMythes: 'Common misconceptions',
    enBref: 'In short',
    niveaux: ['🟢 Discovery', '🟡 Curious', '🔴 Engineer'],
    niveauDeLecture: 'Reading level',
    voirTroisNiveaux: 'Show all three levels',
    revenirMonNiveau: 'Back to my level',
    modeLecture: 'Reading mode',
    uneEtapeParEcran: 'One step per screen',
    toutSurUnePage: 'Everything on one page',
    changerEtape: 'Change step',
    etapePrecedente: '← Previous step',
    etapeSuivante: 'Next step →',
    etapesDuParcours: 'Steps of the journey',
    misAJour: 'Updated on',
    evolutif: (precision: string) => `This topic moves fast${precision}: check whether anything has changed since that date.`,
    sources: 'Sources',
    derniereVerification: 'Last checked:',
    typesSource: { primaire: 'Primary source', recherche: 'Research', presse: 'Press', wikipedia: 'Wikipedia', site: 'Website' },
    languesSource: { fr: 'in French', es: 'in Spanish', de: 'in German', ru: 'in Russian', ja: 'in Japanese', pt: 'in Portuguese', fi: 'in Finnish', zh: 'in Chinese', tr: 'in Turkish' } as Record<string, string>,
    lienArchive: 'archive',
    testeToi: 'Test yourself',
    testeToiIntro: "Three questions to check what you remember. Answer in your head or on paper, then open the answer to compare. No marks: it's just for you.",
    voirReponse: 'Show the answer',
    pourRevoir: 'To review:',
    enConstruction: ' · module under construction',
  },
} satisfies Record<Langue, unknown>;

export type TextesInterface = (typeof INTERFACE)['fr'];

/** Textes d'interface d'une langue. */
export function textes(langue: Langue): TextesInterface {
  return INTERFACE[langue] as TextesInterface;
}
