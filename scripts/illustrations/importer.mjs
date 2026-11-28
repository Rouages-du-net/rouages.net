#!/usr/bin/env node
// Importe une image de Wikimedia Commons : télécharge une miniature de 960 px
// de large dans src/assets/illustrations/ et ajoute sa fiche (auteur, licence,
// source) à src/data/illustrations.json. Les champs « alt » et « legende »
// restent à écrire à la main : les tests refusent une fiche sans eux.
//
//   node scripts/illustrations/importer.mjs <id> "File:Nom du fichier.jpg" [<id> "File:…" …]
//
// Plusieurs images à la fois : une seule requête à l'API (Commons limite
// fortement le débit et répond souvent 429 ; le script attend et réessaie).
//
// Licences acceptées : domaine public, CC0, CC BY, CC BY-SA (pas de NC ni ND).
// Voir docs/ILLUSTRATIONS.md.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';

const UA = 'RouagesDuNet-research/0.1 (https://rouages.net)';
const DONNEES = 'src/data/illustrations.json';
const DOSSIER = 'src/assets/illustrations';
const LARGEUR = 960; // largeur de miniature standard de Wikimedia (les autres sont refusées)

// Mêmes règles que licenceAcceptee() dans src/lib/illustrations.ts.
export const LICENCE_OK = /^(public domain|domaine public|pd\b|cc0|cc[ -]by(?:[ -]sa)?[ -]\d(\.\d)?|attribution$)/i;
export const LICENCE_INTERDITE = /\b(nc|nd)\b|non[- ]commercial|no[- ]deriv|fair use/i;

const texte = (html = '') =>
  html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/** curl sans --retry (qui suit Retry-After, parfois très long) : on réessaie nous-mêmes. */
function telecharger(url, sortie) {
  for (let essai = 1; essai <= 12; essai++) {
    const args = ['-sSL', '-A', UA, '-w', '\n%{http_code}', url];
    if (sortie) args.push('-o', sortie);
    const brut = execFileSync('curl', args, { encoding: 'utf8', maxBuffer: 1 << 26 });
    const code = Number(brut.slice(brut.lastIndexOf('\n') + 1));
    if (code === 200) return sortie ? '' : brut.slice(0, brut.lastIndexOf('\n'));
    if (code !== 429 && code < 500) throw new Error(`${url} : HTTP ${code}`);
    const attente = Math.min(15000 * essai, 120000);
    console.error(`  HTTP ${code}, nouvel essai dans ${attente / 1000} s…`);
    pause(attente);
  }
  throw new Error(`${url} : Commons refuse toujours (429).`);
}

async function principal() {
  const args = process.argv.slice(2);
  const demandes = [];
  for (let i = 0; i < args.length; i += 2) demandes.push({ id: args[i], titre: args[i + 1] });
  if (!demandes.length || demandes.some((d) => !/^[a-z0-9-]+$/.test(d.id ?? '') || !d.titre?.startsWith('File:'))) {
    console.error('Usage : node scripts/illustrations/importer.mjs <id-en-minuscules> "File:Nom.jpg" [<id> "File:…" …]');
    process.exit(1);
  }
  const fiches = existsSync(DONNEES) ? JSON.parse(readFileSync(DONNEES, 'utf8')) : {};
  // Reprise : une fiche déjà importée est sautée (Commons limite fortement le débit).
  const deja = demandes.filter((d) => fiches[d.id]);
  deja.forEach((d) => console.log(`= ${d.id} : déjà importée, sautée.`));
  demandes.splice(0, demandes.length, ...demandes.filter((d) => !fiches[d.id]));
  if (!demandes.length) return;
  // Relit le fichier avant d'écrire : des légendes ont pu être ajoutées pendant un long import.
  const enregistrer = () => {
    const surDisque = existsSync(DONNEES) ? JSON.parse(readFileSync(DONNEES, 'utf8')) : {};
    for (const [cle, fiche] of Object.entries(surDisque)) if (!demandes.some((d) => d.id === cle)) fiches[cle] = fiche;
    const trie = Object.fromEntries(Object.entries(fiches).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(DONNEES, JSON.stringify(trie, null, 2) + '\n');
  };

  const api = new URL('https://commons.wikimedia.org/w/api.php');
  Object.entries({
    action: 'query', titles: demandes.map((d) => d.titre).join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata|mime',
    iiurlwidth: String(LARGEUR), format: 'json', formatversion: '2',
  }).forEach(([k, v]) => api.searchParams.set(k, v));
  const reponse = JSON.parse(telecharger(api.href)).query;
  const normalise = (t) => (reponse.normalized ?? []).find((n) => n.from === t)?.to ?? t;
  let erreurs = 0;

  for (const { id, titre } of demandes) {
    try {
      const page = reponse.pages.find((p) => p.title === normalise(titre));
      if (!page || page.missing) throw new Error(`${titre} : fichier introuvable sur Commons.`);
      const info = page.imageinfo[0];
      const m = info.extmetadata;
      const licence = texte(m.LicenseShortName?.value);
      if (!LICENCE_OK.test(licence) || LICENCE_INTERDITE.test(licence)) {
        throw new Error(`${titre} : licence « ${licence} » non acceptée (domaine public, CC0, CC BY ou CC BY-SA seulement).`);
      }
      // « Unknown author Unknown author » : Commons double parfois le nom (deux balises).
      const dedoubler = (t) => { const mots = t.split(' '); const n = mots.length / 2; return Number.isInteger(n) && mots.slice(0, n).join(' ') === mots.slice(n).join(' ') ? mots.slice(0, n).join(' ') : t; };
      const brut = dedoubler(texte(m.Artist?.value) || texte(m.Credit?.value));
      // Auteur imposé quand Commons n'en donne pas (à vérifier sur la page du fichier) :
      // AUTEURS='{"antenne-st5":"NASA"}' node scripts/illustrations/importer.mjs …
      const imposes = JSON.parse(process.env.AUTEURS ?? '{}');
      const auteur = imposes[id] ?? (/^unknown( author)?$/i.test(brut) ? 'Auteur·e inconnu·e' : brut);
      if (!auteur) throw new Error(`${titre} : auteur introuvable, à vérifier sur ${info.descriptionurl}.`);

      const ext = info.thumburl.split('?')[0].match(/\.(jpe?g|png|webp|gif)$/i)?.[1].toLowerCase().replace('jpeg', 'jpg') ?? 'png';
      const fichier = `${id}.${ext}`;
      // Fichier temporaire : un refus (429) ne doit jamais laisser une page d'erreur à la place de l'image.
      const temporaire = `${DOSSIER}/.${fichier}.part`;
      try {
        telecharger(info.thumburl, temporaire);
        renameSync(temporaire, `${DOSSIER}/${fichier}`);
      } finally {
        rmSync(temporaire, { force: true });
      }
      fiches[id] = {
        fichier,
        alt: '',
        legende: '',
        auteur,
        licence,
        licenceUrl: m.LicenseUrl?.value ?? '',
        source: info.descriptionurl,
        date: texte(m.DateTimeOriginal?.value).slice(0, 60),
        importe: new Date().toISOString().slice(0, 10),
      };
      enregistrer();
      console.log(`✓ ${fichier} : ${auteur} — ${licence}`);
      pause(2000);
    } catch (e) {
      erreurs++;
      console.error(`✗ ${id} : ${e.message}`);
    }
  }
  console.log(`À compléter dans ${DONNEES} : « alt » et « legende ».`);
  if (erreurs) process.exit(1);
}

if (import.meta.url === `file://${process.argv[1]}`) principal().catch((e) => { console.error(e.message); process.exit(1); });
