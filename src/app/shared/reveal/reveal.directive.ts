import { Directive, ElementRef, inject, input, OnDestroy, OnInit } from '@angular/core';
import { RevealObserver } from './reveal-observer.service';

export type RevealVariant = 'subir' | 'lado' | 'fundido' | 'regla';

/**
 * Revela el elemento una sola vez al entrar en pantalla.
 * Con `stagger`, se animan los hijos directos, escalonados (ver styles.css).
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[class.reveal--subir]': "variant() === 'subir'",
    '[class.reveal--lado]': "variant() === 'lado'",
    '[class.reveal--fundido]': "variant() === 'fundido'",
    '[class.reveal--regla]': "variant() === 'regla'",
    '[class.reveal-grupo]': 'stagger()',
    '[style.--reveal-delay.ms]': 'delay()',
  },
})
export class Reveal implements OnInit, OnDestroy {
  readonly variant = input<RevealVariant>('subir');
  readonly delay = input(0);
  readonly stagger = input(false);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly observer = inject(RevealObserver);

  ngOnInit(): void {
    this.observer.observe(this.element, () => this.element.classList.add('is-visible'));
  }

  ngOnDestroy(): void {
    this.observer.unobserve(this.element);
  }
}
