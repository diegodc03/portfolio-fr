import { defineConfig, devices } from '@playwright/test';

/**
 * ADR-0006: Playwright como verificación local (no está en CI).
 * Dos servidores de desarrollo: es (origen, base `/`) y en (base `/en/`).
 * Dos proyectos: movil y escritorio. El tema (claro/oscuro) lo fija cada prueba
 * con `test.use({ colorScheme })`; ThemeService sigue `prefers-color-scheme`.
 */



const PUERTO_ES = 4301;
const PUERTO_EN = 4302;

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // Un solo worker: en paralelo satura el equipo (dos ng serve + un Chromium por worker).
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env['CI'],
  retries: 0,
  reporter: [['list']],
  use: {
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: `npx ng serve --port ${PUERTO_ES}`,
      url: `http://localhost:${PUERTO_ES}/softwareIng`,
      reuseExistingServer: true,
      timeout: 240_000,
    },
    {
      command: `npx ng serve --configuration development,en --port ${PUERTO_EN}`,
      url: `http://localhost:${PUERTO_EN}/en/softwareIng`,
      reuseExistingServer: true,
      timeout: 240_000,
    },
  ],
  projects: [
    {
      name: 'movil',
      use: {
        ...devices['Pixel 7'],
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
    {
      name: 'escritorio',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
      },
    },
  ],
});
