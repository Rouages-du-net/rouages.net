// Recherche plein texte du site, avec Pagefind (pages /recherche/ et /en/search/).
// Pagefind range les pages par langue (attribut lang de <html>) et charge
// l'index de la langue de la page : une recherche en anglais ne renvoie que
// les pages anglaises. Voir docs/TRADUCTION.md.
// Pas d'import de src/i18n/ (voir src/i18n/navigateur.ts) : choix de la langue en une ligne.
const enAnglais = document.documentElement.lang === 'en';
const t = <T,>(fr: T, en: T): T => (enAnglais ? en : fr);
const racine = document.querySelector<HTMLFormElement>('[data-recherche]')!;
const champ = racine.querySelector<HTMLInputElement>('[data-champ]')!;
const etat = document.querySelector<HTMLElement>('[data-etat]')!;
const liste = document.querySelector<HTMLOListElement>('[data-resultats]')!;

type Resultat = {
  url: string;
  excerpt: string;
  meta: { title?: string };
  sub_results?: { title: string; url: string; excerpt: string }[];
};
type Pagefind = {
  options: (o: object) => Promise<void>;
  search: (q: string) => Promise<{ results: { data: () => Promise<Resultat> }[] }>;
};

let pagefind: Pagefind | null = null;
let demande = 0;

async function charger(): Promise<Pagefind | null> {
  if (pagefind) return pagefind;
  try {
    // Chemin construit à l'exécution : le fichier n'existe qu'après `pagefind`.
    const chemin = '/pagefind/' + 'pagefind.js';
    pagefind = (await import(/* @vite-ignore */ chemin)) as Pagefind;
    await pagefind.options({ excerptLength: 22 });
    return pagefind;
  } catch {
    etat.textContent = t('La recherche n’est pas disponible pour le moment. Utilisez l’index des notions.', 'Search is not available right now. Try the glossary.');
    return null;
  }
}

// Les extraits de Pagefind sont du texte où seuls les <mark> sont du HTML.
function extrait(html: string) {
  const p = document.createElement('p');
  p.className = 'extrait';
  html.split(/(<mark>.*?<\/mark>)/).forEach((morceau) => {
    const m = morceau.match(/^<mark>(.*)<\/mark>$/);
    if (m) p.append(Object.assign(document.createElement('mark'), { textContent: m[1] }));
    else p.append(document.createTextNode(morceau.replace(/&#39;|&apos;/g, '’').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')));
  });
  return p;
}

async function chercher(q: string) {
  const n = ++demande;
  liste.replaceChildren();
  if (!q.trim()) {
    etat.textContent = t('Tapez un mot : « masque », « Enigma », « rétropropagation », « Ada Lovelace »…', 'Type a word: “DNS”, “packet”, “certificate”, “Radia Perlman”…');
    return;
  }
  const pf = await charger();
  if (!pf || n !== demande) return;
  etat.textContent = t('Recherche…', 'Searching…');
  const { results } = await pf.search(q);
  const donnees = await Promise.all(results.slice(0, 20).map((r) => r.data()));
  if (n !== demande) return;
  etat.textContent = results.length === 0
    ? t(`Aucun résultat pour « ${q} ». Essayez un autre mot, ou l’index des notions.`, `No results for “${q}”. Try another word, or the glossary.`)
    : results.length === 1
      ? t(`1 page pour « ${q} ».`, `1 page for “${q}”.`)
      : t(`${results.length} pages pour « ${q} »${results.length > 20 ? ' (les 20 premières)' : ''}.`, `${results.length} pages for “${q}”${results.length > 20 ? ' (the first 20)' : ''}.`);
  for (const d of donnees) {
    const li = document.createElement('li');
    const titre = (d.meta.title ?? d.url).replace(/ · Les rouages du net$/, '');
    const lien = Object.assign(document.createElement('a'), { href: d.url, textContent: titre, className: 'titre' });
    li.append(lien, extrait(d.excerpt));
    // Les étapes où le mot apparaît (titres d'étape munis d'une ancre).
    const sous = (d.sub_results ?? []).filter((s) => s.url !== d.url && s.url.includes('#')).slice(0, 3);
    if (sous.length) {
      const ul = document.createElement('ul');
      ul.className = 'etapes';
      for (const s of sous) {
        const sli = document.createElement('li');
        sli.append(Object.assign(document.createElement('a'), { href: s.url, textContent: s.title.replace(/^(Étape \d+ : |Step \d+: )/, '') }));
        ul.append(sli);
      }
      li.append(ul);
    }
    liste.append(li);
  }
}

let minuterie: number | undefined;
champ.addEventListener('input', () => {
  window.clearTimeout(minuterie);
  minuterie = window.setTimeout(() => {
    const q = champ.value;
    history.replaceState(null, '', q ? `?q=${encodeURIComponent(q)}` : location.pathname);
    chercher(q);
  }, 250);
});
racine.addEventListener('submit', (e) => {
  e.preventDefault();
  history.replaceState(null, '', `?q=${encodeURIComponent(champ.value)}`);
  chercher(champ.value);
});

const initiale = new URLSearchParams(location.search).get('q') ?? '';
champ.value = initiale;
const entete = document.querySelector<HTMLInputElement>('#recherche-entete');
if (entete) entete.value = initiale;
chercher(initiale);
if (!initiale) champ.focus();
