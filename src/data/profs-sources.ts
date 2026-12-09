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
    url: 'https://www.education.gouv.fr/sites/default/files/document/lettre-de-saisine-relative-la-revision-du-programme-de-snt-20-juillet-2026pdf-519177.pdf',
    type: 'primaire',
    auteur: 'Ministère de l’Éducation nationale',
    annee: 2026,
  },
];
