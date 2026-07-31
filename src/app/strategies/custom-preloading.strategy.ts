import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of, timer } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

/**
 * Estrategia de preloading personalizada
 * - Precarga rutas marcadas con data.preload = true
 * - Respeta conexión de red (3G/4G/5G)
 * - Implementa delay inteligente para no sobrecargar
 * - Mobile-friendly: sin preload en conexiones lentas
 */
@Injectable({ providedIn: 'root' })
export class CustomPreloadingStrategy implements PreloadingStrategy {
  /**
   * Tiempo de espera antes de precargar (ms)
   * Permite que la navegación actual se complete primero
   */
  private readonly PRELOAD_DELAY_MS = 2000;

  /**
   * Conexiones donde se permite preloading
   */
  private readonly ALLOWED_CONNECTIONS = ['4g', '5g', 'wifi'];

  preload(route: Route, load: () => Observable<any>): Observable<any> {
    // Si no hay data.preload, no precargar
    if (!route.data?.['preload']) {
      return of(null);
    }

    // Verificar calidad de conexión
    if (!this.shouldPreload()) {
      return of(null);
    }

    // Precargar con delay para no interferir con navegación actual
    return timer(this.PRELOAD_DELAY_MS).pipe(mergeMap(() => load()));
  }

  /**
   * Determina si se debe hacer preload basado en conexión
   */
  private shouldPreload(): boolean {
    // En entorno no browser
    if (typeof navigator === 'undefined') {
      return true;
    }

    // Verificar Network Information API
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      const effectiveType = connection?.effectiveType;
      const saveData = connection?.saveData;

      // No precargar si hay datos limitados
      if (saveData) {
        return false;
      }

      // Precargar solo en conexiones rápidas
      if (effectiveType && !this.ALLOWED_CONNECTIONS.includes(effectiveType)) {
        return false;
      }
    }

    return true;
  }
}
