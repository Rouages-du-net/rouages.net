import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Page } from '@playwright/test';

/**
 * Labos audités avec toutes les pages (axe-core, sans JavaScript…) : un
 * échantillon qui couvre chaque cas de la page de labo (deux animations,
 * animation d'un encart, props venues des données, frise). Les ~180 labos
 * affichent les mêmes composants que les modules, déjà audités : les passer
 * tous dans chaque suite doublerait sa durée pour rien. Tous les labos sont
 * en revanche chargés une fois par tests/navigateur/labos.spec.ts.
 */
export const LABOS_ECHANTILLON = [
  '/labos/ordinateur-binaire/',
  '/labos/ordinateur-transistor/',
  '/labos/etats-regulation-donnees/',
  '/labos/adresses-ip-masque-carte-1982/',
  '/labos/histoire-ia-frise/',
];

/** Toutes les pages de labo du site compilé (/labos/<id>/). */
export const pagesLabos = (): string[] => toutesLesPages().filter((u) => /^\/labos\/[^/]+\/$/.test(u));

// Toutes les pages du site compilé (fichiers index.html de dist), sauf les
// labos hors échantillon (voir LABOS_ECHANTILLON).
export function pages(): string[] {
  return toutesLesPages().filter((u) => !/^\/labos\/[^/]+\/$/.test(u) || LABOS_ECHANTILLON.includes(u));
}

function toutesLesPages(): string[] {
  const racine = 'dist';
  const liste: string[] = [];
  const parcourir = (dossier: string) => {
    for (const f of readdirSync(dossier)) {
      const chemin = join(dossier, f);
      if (statSync(chemin).isDirectory()) { if (f !== 'pagefind' && f !== '_astro') parcourir(chemin); }
      else if (f === 'index.html') liste.push('/' + relative(racine, dossier).split(sep).filter(Boolean).map((s) => s + '/').join(''));
    }
  };
  parcourir(racine);
  // Le jeu Quêtes de Sysadmin est chargé depuis son propre site : testé dans son dépôt.
  return [...liste].sort();
}

/** Lecture « tout sur une page » : toutes les étapes sont affichées, donc mesurées. */
export async function lectureContinue(page: Page) {
  await page.addInitScript(() => {
    try { localStorage.setItem('rouages-lecture', 'continu'); } catch { /* stockage indisponible */ }
  });
}

/** Erreurs JavaScript et messages d'erreur de la console. */
export function erreurs(page: Page): string[] {
  const liste: string[] = [];
  page.on('pageerror', (e) => liste.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') liste.push(m.text()); });
  return liste;
}

export const largeur = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth);
