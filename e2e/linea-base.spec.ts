import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { cargar, LOCALES, RUTAS } from './util';

/**
 * Línea base de contenido: texto visible, `href` y `src` de imágenes de cada ruta y locale.
 * Se compara el estado actual con `e2e/linea-base/<locale>-<ruta>.json`.
 * Para regenerar los JSON (solo sobre código sin cambios visuales):
 *   LINEA_BASE=regenerar npx playwright test e2e/linea-base.spec.ts --project=escritorio
 * Solo corre en el proyecto escritorio: el contenido no depende del viewport.
 */
const DIR = join(__dirname, 'linea-base');
const REGENERAR = process.env['LINEA_BASE'] === 'regenerar';

interface Contenido {
  texto: string[];
  hrefs: string[];
  imgs: string[];
}

test.use({ colorScheme: 'light' });

for (const locale of LOCALES) {
  for (const ruta of RUTAS) {
    test(`línea base ${locale.id}/${ruta}`, async ({ page }, info) => {
      test.skip(info.project.name !== 'escritorio', 'el contenido no depende del viewport');
      await cargar(page, locale.base, ruta);
      await page.evaluate(() => document.fonts.ready);

      const actual: Contenido = await page.evaluate(() => {
        const texto = document.body.innerText
          .split('\n')
          .map((l) => l.replace(/\s+/g, ' ').trim())
          .filter(Boolean);
        const hrefs = Array.from(document.querySelectorAll('a[href]'))
          .map((a) => a.getAttribute('href') ?? '')
          .sort();
        const imgs = Array.from(document.querySelectorAll('img'))
          .map((i) => i.getAttribute('src') ?? '')
          .sort();
        return { texto, hrefs, imgs };
      });

      expect(actual.texto.length, 'la página no debería estar vacía').toBeGreaterThan(0);

      const archivo = join(DIR, `${locale.id}-${ruta}.json`);
      if (REGENERAR) {
        mkdirSync(DIR, { recursive: true });
        writeFileSync(archivo, JSON.stringify(actual, null, 2) + '\n');
        return;
      }
      const base: Contenido = JSON.parse(readFileSync(archivo, 'utf8'));
      expect(actual.texto, 'texto visible').toEqual(base.texto);
      expect(actual.hrefs, 'href').toEqual(base.hrefs);
      expect(actual.imgs, 'src de imágenes').toEqual(base.imgs);
    });
  }
}
