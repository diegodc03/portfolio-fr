/**
 * Modelo de tipos para el sistema de temas (dark/light mode).
 *
 * Se usa un tipo discriminado para evitar "magic strings" repartidos
 * por el código y permitir que el compilador detecte usos inválidos.
 */

/** Tema efectivo que se aplica al DOM (siempre concreto, nunca 'system'). */
export type ResolvedTheme = 'light' | 'dark';

/**
 * Preferencia de tema seleccionada por el usuario.
 * 'system' delega en `prefers-color-scheme` del SO/navegador.
 */
export type ThemePreference = ResolvedTheme | 'system';

/** Clave de storage tipada como const para evitar typos al leer/escribir. */
export const THEME_STORAGE_KEY = 'app-theme-preference' as const;

/** Type guard: valida que un valor desconocido (p.ej. leído de localStorage) sea una ThemePreference válida. */
export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

/** Mapa de clases CSS aplicadas al <body> por cada tema resuelto. */
export const THEME_BODY_CLASS: Readonly<Record<ResolvedTheme, string>> = {
  light: 'light-theme',
  dark: 'dark-theme',
};

/** Color de la barra de navegador (meta theme-color) por tema, para mejor integración mobile. */
export const THEME_COLOR: Readonly<Record<ResolvedTheme, string>> = {
  light: '#FFFFE3',
  dark: '#262626',
};
