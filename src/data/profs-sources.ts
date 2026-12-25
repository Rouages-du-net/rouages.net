// Sources du coin des profs : les textes officiels des programmes (lus en entier,
// voir docs/sources/profs.md).
import type { Source } from '../components/Sources.astro';
import { PROGRAMMES } from './profs';

export const SOURCES_PROFS: Source[] = [
  ...PROGRAMMES.map((p): Source => ({
    titre: p.texte,
    url: p.url,
    type: 'primaire',
    auteur: p.id === 'bts-sio' ? 'Ministère de l’Enseignement supérieur, via France compétences' : 'Ministère de l’Éducation nationale',
    annee: p.date.slice(0, 4),
  })),
  {
    titre: 'Lettre de saisine du Conseil supérieur des programmes relative à la révision du programme de SNT (20 juillet 2026)',
    url: 'https://www.education.gouv.fr/sites/default/files/document/lettre-de-saisine-relative-la-revision-du-programme-de-snt-20-juillet-2026pdf-519177.pdf', archive: 'https://web.archive.org/web/20260926003919/https://www.education.gouv.fr/sites/default/files/document/lettre-de-saisine-relative-la-revision-du-programme-de-snt-20-juillet-2026pdf-519177.pdf',
    type: 'primaire',
    auteur: 'Ministère de l’Éducation nationale',
    annee: 2026,
  },
  {
    titre: 'Lettre de saisine du Conseil supérieur des programmes sur la révision de la SNT et la formation à l’IA (2 novembre 2026)',
    url: 'https://www.education.gouv.fr/sites/default/files/document/lettre-de-saisine-du-2-novembre-2026-snt-iapdf-522414.pdf',
    type: 'primaire',
    auteur: 'Ministère de l’Éducation nationale',
    annee: 2026,
  },
  {
    titre: 'Projet de programme d’intelligence artificielle et informatique, classe de seconde générale et technologique (décembre 2026)',
    url: 'https://www.education.gouv.fr/sites/default/files/document/projet-de-revision-du-programme-de-sciences-numeriques-et-technologie-snt-de-la-classe-de-seconde.pdf', archive: 'https://web.archive.org/web/20261216074901/https://www.education.gouv.fr/sites/default/files/document/projet-de-revision-du-programme-de-sciences-numeriques-et-technologie-snt-de-la-classe-de-seconde.pdf',
    type: 'primaire',
    auteur: 'Conseil supérieur des programmes',
    annee: 2026,
  },
];

/** Sources des fiches d'activité de SNT : le programme de 2019 et les textes de sa refonte. */
export const SOURCES_SNT: Source[] = SOURCES_PROFS.filter(
  (s) => s.url === PROGRAMMES.find((p) => p.id === 'snt')!.url || !PROGRAMMES.some((p) => p.url === s.url),
);
