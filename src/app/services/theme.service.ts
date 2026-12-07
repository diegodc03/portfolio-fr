import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  computed,
  effect,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {
  isThemePreference,
  ResolvedTheme,
  THEME_BODY_CLASS,
  THEME_COLOR,
  THEME_STORAGE_KEY,
  ThemePreference,
} from '../models/theme.model';

/**
 * Servicio singleton (providedIn: 'root') para gestión del tema visual.
 *
 * Responsabilidades:
 * - Persistir la preferencia del usuario en localStorage.
 * - Detectar y reaccionar a `prefers-color-scheme` cuando la preferencia es 'system'.
 * - Exponer signals reactivas para que los componentes se actualicen sin *ngIf manual.
 * - Aplicar la clase de tema al <body> y el meta `theme-color` de forma performante
 *   (una sola escritura al DOM por cambio, vía `effect`, evitando reflows innecesarios).
 * - SSR-safe: todo acceso a `window`/`document`/`localStorage` está guardado con
 *   `isPlatformBrowser`, así el mismo servicio funciona en Angular Universal.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  /** Preferencia elegida explícitamente por el usuario (o 'system' por defecto). */
  private readonly preference = signal<ThemePreference>(this.readInitialPreference());

  /** Preferencia del sistema operativo, actualizada en vivo si cambia mientras la app está abierta. */
  private readonly systemPrefersDark = signal<boolean>(this.readSystemPreference());

  /** Tema final aplicado (resuelve 'system' contra la preferencia real del SO). */
  readonly resolvedTheme = computed<ResolvedTheme>(() => {
    const pref = this.preference();
    if (pref === 'system') {
      return this.systemPrefersDark() ? 'dark' : 'light';
    }
    return pref;
  });

  /** Preferencia actual expuesta como solo lectura para los componentes. */
  readonly currentPreference = this.preference.asReadonly();

  /** Útil para pintar el icono de sol/luna sin lógica adicional en el componente. */
  readonly isDark = computed(() => this.resolvedTheme() === 'dark');

  constructor() {
    if (this.isBrowser) {
      this.watchSystemPreferenceChanges();
    }

    // effect: única fuente de verdad que sincroniza DOM cada vez que cambia el tema resuelto.
    // Se ejecuta también en el primer render para aplicar el tema inicial (evita "flash" de tema incorrecto).
    effect(() => {
      const theme = this.resolvedTheme();
      this.applyThemeToDom(theme);
    });
  }

  /** Cambia la preferencia y la persiste. Aceptar 'system' permite volver a seguir al SO. */
  setPreference(preference: ThemePreference): void {
    this.preference.set(preference);
    this.persistPreference(preference);
  }

  /**
   * Alterna entre claro/oscuro (deja de seguir 'system'). Si el navegador lo permite,
   * el tema nuevo se descubre en círculo desde `origin` (ADR-0004).
   */
  toggle(origin?: { x: number; y: number }): void {
    const next: ResolvedTheme = this.isDark() ? 'light' : 'dark';
    const apply = () => {
      this.setPreference(next);
      // Síncrono: la View Transition captura el DOM al volver del callback.
      this.applyThemeToDom(next);
    };

    const doc = this.document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    const reduced =
      this.isBrowser && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!this.isBrowser || reduced || typeof doc.startViewTransition !== 'function') {
      apply();
      return;
    }

    const root = doc.documentElement;
    if (origin) {
      root.style.setProperty('--vt-x', `${origin.x}px`);
      root.style.setProperty('--vt-y', `${origin.y}px`);
    }
    root.classList.add('vt-theme');
    const clean = () => root.classList.remove('vt-theme');
    doc.startViewTransition(apply).finished.then(clean, clean);
  }

  private applyThemeToDom(theme: ResolvedTheme): void {
    if (!this.isBrowser) return;

    const body = this.document.body;
    const classToAdd = THEME_BODY_CLASS[theme];
    const classToRemove = theme === 'dark' ? THEME_BODY_CLASS.light : THEME_BODY_CLASS.dark;

    // Evita mutaciones de clase redundantes (reflow) si ya está aplicado.
    if (!body.classList.contains(classToAdd)) {
      body.classList.remove(classToRemove);
      body.classList.add(classToAdd);
    }

    this.updateMetaThemeColor(theme);
  }

  private updateMetaThemeColor(theme: ResolvedTheme): void {
    let meta = this.document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = this.document.createElement('meta');
      meta.name = 'theme-color';
      this.document.head.appendChild(meta);
    }
    meta.content = THEME_COLOR[theme];
  }

  private readInitialPreference(): ThemePreference {
    if (!this.isBrowser) return 'system';

    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      return isThemePreference(stored) ? stored : 'system';
    } catch {
      // localStorage puede fallar en modo incógnito estricto / cuotas agotadas.
      return 'system';
    }
  }

  private persistPreference(preference: ThemePreference): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Fallo silencioso: la preferencia seguirá activa en memoria durante la sesión.
    }
  }

  private readSystemPreference(): boolean {
    if (!this.isBrowser || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  private watchSystemPreferenceChanges(): void {
    if (typeof window.matchMedia !== 'function') return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (event: MediaQueryListEvent) => this.systemPrefersDark.set(event.matches);

    // addEventListener con fallback para Safari antiguo (addListener deprecado).
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', listener);
    } else {
      media.addListener(listener);
    }
  }
}
