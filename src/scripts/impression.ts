// Version imprimable : juste avant l'impression (ou « Enregistrer en PDF »),
// ouvre tous les encarts repliés (sauf les réponses de « Teste-toi », qui restent
// cachées pour que la feuille serve d’exercice) ; les referme ensuite pour rendre la page
// telle qu'on l'avait laissée. Le reste (niveau choisi, écrans, animations
// remplacées par leur version texte) est réglé par src/styles/impression.css.

let ouverts: HTMLDetailsElement[] = [];

/** Ouvre les encarts fermés et retient lesquels, pour les refermer après. */
export function preparerImpression(racine: ParentNode = document): HTMLDetailsElement[] {
  ouverts = [...racine.querySelectorAll<HTMLDetailsElement>('main details:not([open]):not(.reponse)')];
  for (const d of ouverts) d.open = true;
  return ouverts;
}

/** Referme les encarts ouverts pour l'impression. */
export function terminerImpression() {
  for (const d of ouverts) d.open = false;
  ouverts = [];
}

window.addEventListener('beforeprint', () => preparerImpression());
window.addEventListener('afterprint', terminerImpression);

for (const bouton of document.querySelectorAll<HTMLButtonElement>('[data-imprimer]')) {
  bouton.hidden = false;
  bouton.addEventListener('click', () => window.print());
}
