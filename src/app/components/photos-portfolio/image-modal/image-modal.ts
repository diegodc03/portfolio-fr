import { A11yModule } from '@angular/cdk/a11y';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  NgZone,
  OnDestroy,
  OnInit,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { CarrouselItem } from '../../../pages/photos-portfolio/model/CarouselItem';
import { MotionPreferenceService } from '../../../services/motion-preference.service';
import { currentLang } from '../../../services/translation.service';
import { flipTransform, isInViewport } from './flip';
import { decidirGesto } from './gesto';

const CURVA = 'cubic-bezier(.22,1,.36,1)';
const APERTURA_MS = 380;
const CIERRE_MS = 320;
const REDUCIDO_MS = 120;

@Component({
  selector: 'app-image-modal',
  imports: [A11yModule],
  templateUrl: './image-modal.html',
  styleUrl: './image-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'onKey($event)' },
})
export class ImageModal implements OnInit, OnDestroy {
  allPhotos = input.required<readonly CarrouselItem[]>();
  currentIndex = input.required<number>();
  /** Miniatura pulsada: punto de partida de la expansión y destino del foco. */
  origen = input<HTMLElement | null>(null);
  indexChange = output<number>();
  close = output<void>();

  readonly lang = currentLang;
  readonly localIndex = signal(0);
  /** Autoplay apagado por defecto. */
  readonly reproduciendo = signal(false);
  readonly enPausa = signal(false);

  private readonly motion = inject(MotionPreferenceService);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly foto = viewChild.required<ElementRef<HTMLImageElement>>('foto');
  private readonly marco = viewChild.required<ElementRef<HTMLElement>>('marco');
  private cerrando = false;

  readonly movimientoReducido = this.motion.reduced;

  constructor() {
    // Precarga las fotos vecinas para que anterior/siguiente sea instantáneo.
    effect(() => this.preloadNeighbours(this.localIndex()));
    afterNextRender(() => {
      this.setupGestures();
      void this.abrir();
    });
  }

  ngOnInit() {
    this.localIndex.set(this.currentIndex());
    document.body.classList.add('modal-open');
  }

  ngOnDestroy() {
    this.cerrando = true;
    document.body.classList.remove('modal-open');
    this.origen()?.focus({ preventScroll: true });
  }

  prev() {
    this.irA((this.localIndex() - 1 + this.allPhotos().length) % this.allPhotos().length);
  }

  next() {
    this.irA((this.localIndex() + 1) % this.allPhotos().length);
  }

  alternarReproduccion() {
    this.reproduciendo.update((v) => !v);
  }

  onKey(event: KeyboardEvent) {
    if (this.cerrando) return;
    if (event.key === 'Escape') void this.onClose();
    else if (event.key === 'ArrowLeft' && this.localIndex() > 0) this.prev();
    else if (event.key === 'ArrowRight' && this.localIndex() < this.allPhotos().length - 1) this.next();
  }

  /** Cierra devolviendo la foto a su miniatura; si no está a la vista, con un fundido. */
  async onClose(): Promise<void> {
    if (this.cerrando) return;
    this.cerrando = true;
    this.reproduciendo.set(false);

    const img = this.foto().nativeElement;
    // Estado visual actual (a mitad de apertura o arrastrando) antes de cancelar nada.
    const desde = getComputedStyle(img).transform;
    const marco = this.marco().nativeElement;
    const opacidadMarco = getComputedStyle(marco).opacity;
    img.getAnimations().forEach((a) => a.cancel());
    img.style.transform = '';

    const miniatura = document.querySelector<HTMLElement>(
      `[data-photo-id="${this.allPhotos()[this.localIndex()].id}"]`
    );
    // En un álbum plegado la miniatura conserva su caja, pero no se ve.
    const destino =
      miniatura && getComputedStyle(miniatura).visibility !== 'hidden'
        ? miniatura.getBoundingClientRect()
        : undefined;
    const volver =
      !this.motion.reduced() && destino && isInViewport(destino, innerWidth, innerHeight);
    const duration = this.motion.reduced() ? REDUCIDO_MS : volver ? CIERRE_MS : 200;

    const animacion = img.animate(
      volver
        ? [{ transform: desde }, { transform: flipTransform(destino, img.getBoundingClientRect()) }]
        : [{ transform: desde, opacity: 1 }, { transform: desde, opacity: 0 }],
      { duration, easing: CURVA, fill: 'forwards' }
    );
    marco.animate([{ opacity: opacidadMarco }, { opacity: 0 }], { duration, fill: 'forwards' });

    await animacion.finished.catch(() => undefined);
    this.close.emit();
  }

  private irA(index: number) {
    this.localIndex.set(index);
    this.indexChange.emit(index);
  }

  private async abrir(): Promise<void> {
    const img = this.foto().nativeElement;
    const duration = this.motion.reduced() ? REDUCIDO_MS : APERTURA_MS;
    // El fondo funde ya: si esperase a la foto, se vería opaco y volvería a 0.
    this.marco().nativeElement.animate([{ opacity: 0 }, { opacity: 1 }], { duration });
    img.style.opacity = '0';
    await img.decode().catch(() => undefined);
    img.style.opacity = '';
    if (this.cerrando) return;

    const origen = this.origen()?.getBoundingClientRect();
    const expandir =
      !this.motion.reduced() && origen && isInViewport(origen, innerWidth, innerHeight);

    img.animate(
      expandir
        ? [{ transform: flipTransform(origen, img.getBoundingClientRect()) }, { transform: 'none' }]
        : [{ opacity: 0 }, { opacity: 1 }],
      { duration, easing: CURVA }
    );
  }

  /** La foto sigue al dedo (fuera de la zona de Angular) y al soltar decide `decidirGesto`. */
  private setupGestures(): void {
    const img = this.foto().nativeElement;
    let inicio: { x: number; y: number; t: number; id: number } | null = null;

    const down = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0 || this.cerrando) return;
      inicio = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId };
      img.setPointerCapture(e.pointerId);
      img.getAnimations().forEach((a) => a.cancel());
      this.zone.run(() => this.reproduciendo.set(false));
    };

    const move = (e: PointerEvent) => {
      if (!inicio || e.pointerId !== inicio.id) return;
      const dx = e.clientX - inicio.x;
      const dy = e.clientY - inicio.y;
      img.style.transform =
        Math.abs(dx) > Math.abs(dy) ? `translateX(${dx}px)` : `translateY(${Math.max(0, dy)}px)`;
    };

    const end = (e: PointerEvent) => {
      if (!inicio || e.pointerId !== inicio.id) return;
      let gesto =
        e.type === 'pointercancel'
          ? 'volver'
          : decidirGesto(e.clientX - inicio.x, e.clientY - inicio.y, e.timeStamp - inicio.t);
      inicio = null;
      // Cerrado con Escape a mitad de arrastre: no navegar.
      if (this.cerrando) return;

      const ultimo = this.allPhotos().length - 1;
      if (gesto === 'siguiente' && this.localIndex() === ultimo) gesto = 'volver';
      if (gesto === 'anterior' && this.localIndex() === 0) gesto = 'volver';

      if (gesto === 'cerrar') {
        this.zone.run(() => void this.onClose());
        return;
      }

      const desde = img.style.transform || 'none';
      img.style.transform = '';
      const duration = this.motion.reduced() ? REDUCIDO_MS : 280;
      if (gesto === 'volver') {
        img.animate([{ transform: desde }, { transform: 'none' }], { duration, easing: CURVA });
        return;
      }
      const lado = gesto === 'siguiente' ? 48 : -48;
      this.zone.run(() => (gesto === 'siguiente' ? this.next() : this.prev()));
      img.animate(
        [
          { transform: this.motion.reduced() ? 'none' : `translateX(${lado}px)`, opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration, easing: CURVA }
      );
    };

    this.zone.runOutsideAngular(() => {
      img.addEventListener('pointerdown', down);
      img.addEventListener('pointermove', move);
      img.addEventListener('pointerup', end);
      img.addEventListener('pointercancel', end);
    });
    this.destroyRef.onDestroy(() => {
      img.removeEventListener('pointerdown', down);
      img.removeEventListener('pointermove', move);
      img.removeEventListener('pointerup', end);
      img.removeEventListener('pointercancel', end);
    });
  }

  /** Crea `Image()` "fantasma" para que el navegador cachee las fotos vecinas. */
  private preloadNeighbours(index: number): void {
    if (typeof Image === 'undefined') return;

    const photos = this.allPhotos();
    if (photos.length === 0) return;

    for (const offset of [1, -1]) {
      const preloader = new Image();
      preloader.decoding = 'async';
      preloader.src = photos[(index + offset + photos.length) % photos.length].image;
    }
  }
}
