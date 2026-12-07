import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  withViewTransitions,
} from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';
import { CustomPreloadingStrategy } from './strategies/custom-preloading.strategy';

/** Ruta de la hoja activa de un snapshot raíz. */
function leafPath(snapshot: ActivatedRouteSnapshot): string {
  let node = snapshot;
  while (node.firstChild) node = node.firstChild;
  return node.routeConfig?.path ?? '';
}

/**
 * Configuración de la aplicación Angular
 * - Custom Preloading Strategy: precarga basada en data.preload
 * - Event Coalescing: agrupa eventos
 * - View Transitions: transición propia entre CV y galería (ADR-0004)
 * - fetch API
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition, to }) => {
          if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            transition.skipTransition();
            return;
          }
          const root = document.documentElement;
          const name = leafPath(to) === 'photosPortfolio' ? 'vt-to-photos' : 'vt-to-cv';
          root.classList.add(name);
          const clean = () => root.classList.remove(name);
          transition.finished.then(clean, clean);
        },
      })
    ),
    CustomPreloadingStrategy,
    provideHttpClient(withFetch()),
  ],
};
