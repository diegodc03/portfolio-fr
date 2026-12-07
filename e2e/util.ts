import type { Page } from '@playwright/test';

export const PUERTO_ES = 4301;
export const PUERTO_EN = 4302;

export const LOCALES = [
  { id: 'es', base: `http://localhost:${PUERTO_ES}/` },
  { id: 'en', base: `http://localhost:${PUERTO_EN}/en/` },
] as const;

export const RUTAS = ['softwareIng', 'photosPortfolio'] as const;
export const TEMAS = ['light', 'dark'] as const;

/**
 * Registra errores de consola y excepciones de la página.
 * Se ignoran los fallos de red de orígenes externos (Google Fonts): sin internet
 * darían falsos positivos y no dependen del código del proyecto.
 */
export function recogerErrores(page: Page): string[] {
  const errores: string[] = [];
  page.on('pageerror', (e) => errores.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const url = m.location().url;
    if (url && !url.startsWith('http://localhost')) return;
    errores.push(`console.error: ${m.text()} (${url})`);
  });
  page.on('requestfailed', (r) => {
    if (r.url().startsWith('http://localhost')) errores.push(`requestfailed: ${r.url()}`);
  });
  return errores;
}

export async function cargar(page: Page, base: string, ruta: string): Promise<void> {
  await page.goto(base + ruta, { waitUntil: 'networkidle' });
  await page.locator('body').waitFor();
}
