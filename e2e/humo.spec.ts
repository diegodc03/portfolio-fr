import { expect, test } from '@playwright/test';
import { cargar, LOCALES, RUTAS, recogerErrores, TEMAS } from './util';

// Prueba de humo: 2 rutas x 2 locales x 2 temas, en los 2 proyectos (movil y escritorio).
for (const tema of TEMAS) {
  test.describe(`tema ${tema}`, () => {
    test.use({ colorScheme: tema });

    for (const locale of LOCALES) {
      for (const ruta of RUTAS) {
        test(`carga ${locale.id}/${ruta} sin errores de consola`, async ({ page }) => {
          const errores = recogerErrores(page);
          await cargar(page, locale.base, ruta);

          await expect(page.locator('app-root')).not.toBeEmpty();
          // El navegador emula el esquema de color pedido.
          expect(
            await page.evaluate((t) => matchMedia(`(prefers-color-scheme: ${t})`).matches, tema),
          ).toBe(true);
          // ThemeService vive en la navbar: photosPortfolio aún no aplica clase de tema (T posteriores).
          if (ruta === 'softwareIng') {
            await expect(page.locator('body')).toHaveClass(new RegExp(tema));
          }
          expect(errores, errores.join('\n')).toEqual([]);
        });
      }
    }
  });
}
