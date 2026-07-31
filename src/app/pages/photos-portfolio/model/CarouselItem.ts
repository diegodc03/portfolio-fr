/**
 * Formatos de imagen soportados para servir la variante más ligera que el
 * navegador acepte (negociado vía elemento <picture> con múltiples <source>).
 */
export type ImageFormat = 'avif' | 'webp' | 'jpg';

/** Anchos de breakpoint usados para generar el `srcset` responsive. */
export const IMAGE_BREAKPOINTS = [400, 800, 1200, 1920] as const;
export type ImageBreakpoint = (typeof IMAGE_BREAKPOINTS)[number];

/**
 * Identificador de grupo/álbum tipado como marca nominal sobre `number`,
 * evitando mezclar accidentalmente un `id` de foto con un `group`.
 */
export type GroupId = number & { readonly __brand: 'GroupId' };
export const asGroupId = (value: number): GroupId => value as GroupId;

/**
 * Fuente de una imagen en una resolución/formato concretos.
 * Permite construir <picture><source srcset="..."></picture> sin lógica ad-hoc
 * repartida en las plantillas.
 */
export interface ImageSource {
  readonly format: ImageFormat;
  /** srcset completo, p.ej. "foo-400.webp 400w, foo-800.webp 800w" */
  readonly srcset: string;
}

/**
 * Representa un elemento de la galería con todos los metadatos necesarios
 * para una carga de imagen eficiente en mobile:
 * - `thumbnail`: miniatura ligera para el grid (blur-up / placeholder).
 * - `full`: imagen a mostrar en el modal a pantalla completa.
 * - `sources`: variantes AVIF/WebP con srcset responsive (fallback a `full`).
 * - `width`/`height`: dimensiones intrínsecas, imprescindibles para reservar
 *   espacio en el layout y evitar Cumulative Layout Shift (CLS).
 */
export interface CarrouselItem {
  readonly id: number;
  /** Ruta de la imagen a máxima resolución (fallback universal, JPG). */
  readonly image: string;
  /** Miniatura optimizada para el grid (idealmente WebP/AVIF, <30kB). */
  readonly thumbnail?: string;
  /** Fuentes modernas ordenadas por preferencia (avif > webp) con srcset. */
  readonly sources?: readonly ImageSource[];
  readonly width?: number;
  readonly height?: number;
  /** Placeholder base64 de baja resolución para efecto blur-up mientras carga. */
  readonly blurDataUrl?: string;
  readonly title: string;
  readonly text?: string;
  readonly group?: GroupId;
}

/** Ratio de aspecto derivado, útil para `aspect-ratio` en CSS y prevenir CLS. */
export function aspectRatioOf(item: Pick<CarrouselItem, 'width' | 'height'>): number | null {
  if (!item.width || !item.height) return null;
  return item.width / item.height;
}
