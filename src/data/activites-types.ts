// Types et constantes des fiches d'activité, partagés par src/data/activites.ts
// et par les fichiers de fiches qu'il rassemble (activites-reseaux.ts,
// activites-ia-communs.ts).

export type TypePhase = 'accroche' | 'manipulation' | 'mise-en-commun' | 'trace-ecrite';

export interface Phase {
  type: TypePhase;
  minutes: number;
  titre: string;
  /** Ce que fait l'enseignant·e, ce que font les élèves (texte simple). */
  consignes: string[];
  /** Labos utilisés (identifiants de src/data/labos.ts). */
  labos?: string[];
  /** Questions de la feuille élève traitées pendant la phase (numéros, à partir de 1). */
  questions?: number[];
}

export interface QuestionEleve {
  q: string;
  /** Ancre de l'étape du module où se trouve la réponse. */
  etape: string;
  corrige: string;
}

export interface Activite {
  slug: string;
  /** Intitulés SNT visés, recopiés de la fiche du module (src/data/profs.ts). */
  programme: string[];
  /** Ce que les élèves savent faire à la fin de la séance. */
  objectif: string;
  prerequis: string[];
  materiel: {
    videoprojecteur: boolean;
    postes: 'aucun' | 'un pour deux' | 'un par élève';
    complement?: string;
  };
  deroule: Phase[];
  questions: QuestionEleve[];
  /** Trace écrite à recopier : reprise des encadrés « À retenir » du module. */
  trace: string[];
  prolongements: { texte: string; lien: string }[];
  /** Date de vérification propre à la fiche, si elle est plus récente que VERIFIE_ACTIVITES. */
  verifie?: string;
  /** Remarque pour l'enseignant·e (limite du module par rapport au programme…). */
  note?: string;
}

export const NIVEAU_CURIEUX = 'Niveau de lecture 🟡 « curieux » choisi en haut du module : certaines réponses sont dans ces paragraphes.';
