import { Injectable, OnDestroy } from '@angular/core';

/** Un único IntersectionObserver para toda la app. Avisa una vez y deja de observar. */
@Injectable({ providedIn: 'root' })
export class RevealObserver implements OnDestroy {
  private readonly callbacks = new Map<Element, () => void>();
  private observer: IntersectionObserver | null = null;

  observe(element: Element, onVisible: () => void): void {
    if (typeof IntersectionObserver === 'undefined') {
      onVisible();
      return;
    }
    this.observer ??= new IntersectionObserver((entries) => this.handle(entries), {
      rootMargin: '0px 0px -8% 0px',
    });
    this.callbacks.set(element, onVisible);
    this.observer.observe(element);
  }

  unobserve(element: Element): void {
    this.callbacks.delete(element);
    this.observer?.unobserve(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.callbacks.clear();
  }

  private handle(entries: IntersectionObserverEntry[]): void {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const callback = this.callbacks.get(entry.target);
      this.unobserve(entry.target);
      callback?.();
    }
  }
}
