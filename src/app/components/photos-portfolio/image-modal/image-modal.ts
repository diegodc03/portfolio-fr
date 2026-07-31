import { ChangeDetectionStrategy, Component, effect, input, output, signal, OnInit, OnDestroy } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CarrouselItem } from '../../../pages/photos-portfolio/model/CarouselItem';

@Component({
  selector: 'app-image-modal',
  imports: [MatProgressSpinnerModule],
  templateUrl: './image-modal.html',
  styleUrl: './image-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageModal implements OnInit, OnDestroy {
  allPhotos = input.required<readonly CarrouselItem[]>();
  currentIndex = input.required<number>();
  indexChange = output<number>();
  close = output<void>();

  localIndex = signal(0);
  progress = signal(0);
  isPaused = signal(false);

  /** Tipado correcto del handle de `setInterval` en navegador (evita `any`). */
  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    // Precarga la siguiente y anterior imagen a máxima resolución cada vez
    // que cambia la foto activa, para que la navegación prev/next se sienta
    // instantánea sin bloquear el hilo principal (usa el cache del navegador).
    effect(() => {
      this.preloadNeighbours(this.localIndex());
    });
  }

  ngOnInit() {
    this.localIndex.set(this.currentIndex());
    document.body.classList.add('modal-open');
    this.startProgress();
  }

  ngOnDestroy() {
    document.body.classList.remove('modal-open');
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
    }
  }

  /** Crea `Image()` "fantasma" para forzar al navegador a cachear las fotos vecinas. */
  private preloadNeighbours(index: number): void {
    if (typeof Image === 'undefined') return;

    const photos = this.allPhotos();
    if (photos.length === 0) return;

    const nextIndex = (index + 1) % photos.length;
    const prevIndex = (index - 1 + photos.length) % photos.length;

    for (const target of [photos[nextIndex], photos[prevIndex]]) {
      const preloader = new Image();
      preloader.decoding = 'async';
      preloader.src = target.image;
    }
  }

  startProgress() {
    this.progress.set(0);
    const duration = 3000;
    const interval = 100;
    const increment = (interval / duration) * 100;

    this.intervalId = setInterval(() => {
      if (!this.isPaused()) {
        this.progress.update(p => {
          const newProgress = p + increment;
          if (newProgress >= 100) {
            this.next();
            return 0;
          }
          return newProgress;
        });
      }
    }, interval);
  }

  onImageMouseEnter() {
    this.isPaused.set(true);
  }

  onImageMouseLeave() {
    this.isPaused.set(false);
  }

  prev() {
    if (this.localIndex() > 0) {
      this.localIndex.update(i => i - 1);
    } else {
      this.localIndex.set(this.allPhotos().length - 1);
    }
    this.indexChange.emit(this.localIndex());
    this.progress.set(0);
  }

  next() {
    if (this.localIndex() < this.allPhotos().length - 1) {
      this.localIndex.update(i => i + 1);
    } else {
      this.localIndex.set(0);
    }
    this.indexChange.emit(this.localIndex());
    this.progress.set(0);
  }

  onClose() {
    this.close.emit();
  }

  onOverlayClick(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.onClose();
    }
  }
}