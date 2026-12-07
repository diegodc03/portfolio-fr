export type Gesto = 'siguiente' | 'anterior' | 'cerrar' | 'volver';

const MINIMO_PX = 15;
const UMBRAL_LATERAL_PX = 60;
const UMBRAL_CIERRE_PX = 100;
const VELOCIDAD_PX_MS = 0.5;

/** Decide qué hace un deslizamiento de (dx, dy) píxeles en `ms` milisegundos. */
export function decidirGesto(dx: number, dy: number, ms: number): Gesto {
  const horizontal = Math.abs(dx) > Math.abs(dy);
  const distancia = horizontal ? Math.abs(dx) : dy; // hacia arriba no hace nada
  if (distancia <= MINIMO_PX) return 'volver';

  const rapido = distancia / Math.max(ms, 1) > VELOCIDAD_PX_MS;
  if (horizontal) {
    if (distancia < UMBRAL_LATERAL_PX && !rapido) return 'volver';
    return dx < 0 ? 'siguiente' : 'anterior';
  }
  return distancia >= UMBRAL_CIERRE_PX || rapido ? 'cerrar' : 'volver';
}
