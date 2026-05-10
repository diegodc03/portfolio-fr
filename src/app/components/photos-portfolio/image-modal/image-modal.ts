import { Component, input, output, signal, OnInit, OnDestroy } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CarrouselItem } from '../../../pages/photos-portfolio/model/CarouselItem';

@Component({
  selector: 'app-image-modal',
  imports: [MatProgressSpinnerModule],
  templateUrl: './image-modal.html',
  styleUrl: './image-modal.css',
})
export class ImageModal implements OnInit, OnDestroy {
  allPhotos = input.required<CarrouselItem[]>();
  currentIndex = input.required<number>();
  indexChange = output<number>();
  close = output<void>();

  localIndex = signal(0);
  progress = signal(0);
  isPaused = signal(false);
  private intervalId: any = null;

  ngOnInit() {
    this.localIndex.set(this.currentIndex());
    document.body.classList.add('modal-open');
    this.startProgress();
  }

  ngOnDestroy() {
    document.body.classList.remove('modal-open');
    if (this.intervalId) {
      clearInterval(this.intervalId);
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