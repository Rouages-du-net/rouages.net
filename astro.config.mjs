import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { versions } from './src/i18n/traductions.ts';

const SITE = 'https://rouages.net';

export default defineConfig({
  site: SITE,
  output: 'static',
  // La compression HTML d'Astro supprime l'espace entre un mot et une balise
  // placée en début de ligne suivante (« lesadresses IP ») : on la désactive.
  // Apache compresse de toute façon les pages en gzip (.htaccess).
  compressHTML: false,
  // Apache (cPanel) sert /page/index.html pour /page/
  build: { format: 'directory' },
  // Plan du site pour les moteurs de recherche (sitemap-index.xml), annoncé
  // dans public/robots.txt. La page 404, la recherche (/recherche/,
  // /en/search/) et l'avancement de la relecture (page interne) n'y figurent pas. Une page traduite (src/i18n/traductions.ts)
  // y porte ses versions fr et en (xhtml:link hreflang), comme dans son <head>.
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|recherche|relecture|en\/search)\/?$/.test(page),
      serialize(item) {
        const v = versions(new URL(item.url).pathname);
        if (v) {
          item.links = [
            { lang: 'fr', url: new URL(v.fr, SITE).href },
            { lang: 'en', url: new URL(v.en, SITE).href },
            { lang: 'x-default', url: new URL(v.fr, SITE).href },
          ];
        }
        return item;
      },
    }),
  ],
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
