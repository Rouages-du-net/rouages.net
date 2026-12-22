import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

// Tests dans le navigateur, sur le site compilé (npm run build d'abord).
// Localement, le Chromium de l'environnement (/opt/pw-browsers/chromium) est
// utilisé s'il existe ; en CI, celui installé par `npx playwright install`.
const chromiumLocal = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium';
// Port du serveur de test : PORT permet de lancer plusieurs copies du dépôt en parallèle.
const port = Number(process.env.PORT ?? 4399);

export default defineConfig({
  testDir: 'tests/navigateur',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  timeout: 60_000,
  use: {
    baseURL: `http://localhost:${port}`,
    launchOptions: {
      executablePath: existsSync(chromiumLocal) ? chromiumLocal : undefined,
      args: ['--headless=new'],
    },
  },
  webServer: {
    command: 'node scripts/servir.mjs',
    url: `http://localhost:${port}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
