import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  provideRouter,
  withViewTransitions,
} from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';
import { CustomPreloadingStrategy } from './strategies/custom-preloading.strategy';

/**
 * Configuración de la aplicación Angular
 * Optimizaciones implementadas:
 * - Custom Preloading Strategy: Precarga inteligente basada en data.preload
 * - Event Coalescing: Agrupa eventos para mejor performance
 * - View Transitions: Animaciones suaves (nativas del navegador)
 * - fetch API: Alternativa moderna a XMLHttpRequest
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      // Transiciones de vista para mejor UX
      withViewTransitions({
        onViewTransitionCreated: ({ transition, from, to }) => {
          // Optimización: deshabilitar animaciones en conexiones lentas
          if (
            typeof navigator !== 'undefined' &&
            'connection' in navigator &&
            (navigator as any).connection?.effectiveType === '3g'
          ) {
            transition?.skipTransition?.();
          }
        },
      })
    ),
    // Custom preloading strategy
    CustomPreloadingStrategy,
    // HTTP client con fetch API (mejor para mobile)
    provideHttpClient(withFetch()),
  ],
};
