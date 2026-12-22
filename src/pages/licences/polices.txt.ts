// Licences des polices servies par le site (SIL Open Font License 1.1).
// L'OFL demande que chaque copie redistribuée soit accompagnée de son avis
// de copyright et du texte de la licence : on les reprend tels quels depuis
// les paquets npm, au moment du build.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const PAQUETS = [
  '@fontsource-variable/atkinson-hyperlegible-next',
  '@fontsource-variable/atkinson-hyperlegible-mono',
  '@fontsource-variable/bricolage-grotesque',
  '@fontsource/silkscreen',
];

export function GET() {
  const blocs = PAQUETS.map((p) => {
    const dossier = dirname(require.resolve(`${p}/package.json`));
    return `=== ${p} ===\n\n${readFileSync(join(dossier, 'LICENSE'), 'utf-8').trim()}\n`;
  });
  const texte = `Polices servies par rouages.net et leurs licences.\n\n${blocs.join('\n')}`;
  return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
