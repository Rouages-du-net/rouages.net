// Table des pages traduites : chaque ligne relie une page française à sa
// traduction anglaise. Le layout (Base.astro) s'en sert pour les liens
// <link rel="alternate" hreflang> et pour le lien visible « English » /
// « Français ». tests/unit/traductions.test.ts vérifie que chaque page de
// src/pages/en/ figure ici, avec son équivalent français.
import type { Langue } from './index';

export const TRADUCTIONS: { fr: string; en: string }[] = [
  { fr: '/', en: '/en/' },
  { fr: '/modules/entree-a-la-page/', en: '/en/modules/entree-a-la-page/' },
  { fr: '/modules/ordinateur/', en: '/en/modules/ordinateur/' },
  { fr: '/modules/couches/', en: '/en/modules/couches/' },
  { fr: '/modules/ondes/', en: '/en/modules/ondes/' },
  { fr: '/modules/adresses-ip/', en: '/en/modules/adresses-ip/' },
  { fr: '/modules/client-serveur/', en: '/en/modules/client-serveur/' },
  { fr: '/modules/histoire-internet/', en: '/en/modules/histoire-internet/' },
  { fr: '/glossaire/', en: '/en/glossary/' },
  { fr: '/recherche/', en: '/en/search/' },
  { fr: '/modules/materialite/', en: '/en/modules/materialite/' },
  { fr: '/modules/courriel/', en: '/en/modules/courriel/' },
  { fr: '/modules/gouvernance-technique/', en: '/en/modules/gouvernance-technique/' },
  { fr: '/parcours/', en: '/en/paths/' },
];

/** Chemin normalisé avec une barre finale (/en → /en/). */
const normaliser = (chemin: string) => (chemin.endsWith('/') ? chemin : `${chemin}/`);

/** Les versions d'une page dans chaque langue, ou null si elle n'est pas traduite. */
export function versions(chemin: string): Record<Langue, string> | null {
  const c = normaliser(chemin);
  return TRADUCTIONS.find((t) => t.fr === c || t.en === c) ?? null;
}
