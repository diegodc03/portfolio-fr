import { DestroyRef, inject, Injectable, signal } from '@angular/core';

/** Preferencia de movimiento reducido del sistema, en vivo. */
@Injectable({ providedIn: 'root' })
export class MotionPreferenceService {
  private readonly media =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  private readonly state = signal(this.media?.matches ?? false);
  readonly reduced = this.state.asReadonly();

  constructor() {
    const listener = (event: MediaQueryListEvent) => this.state.set(event.matches);
    this.media?.addEventListener('change', listener);
    inject(DestroyRef).onDestroy(() => this.media?.removeEventListener('change', listener));
  }
}
