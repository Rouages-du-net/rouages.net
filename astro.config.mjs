import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rouages.net',
  output: 'static',
  // La compression HTML d'Astro supprime l'espace entre un mot et une balise
  // placée en début de ligne suivante (« lesadresses IP ») : on la désactive.
  // Apache compresse de toute façon les pages en gzip (.htaccess).
  compressHTML: false,
  // Apache (cPanel) sert /page/index.html pour /page/
  build: { format: 'directory' },
  // Plan du site pour les moteurs de recherche (sitemap-index.xml), annoncé
  // dans public/robots.txt. La page 404, la recherche et
  // l'avancement de la relecture (page interne) n'y figurent pas.
  integrations: [sitemap({ filter: (page) => !/\/(404|recherche|relecture)\/?$/.test(page) })],
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
