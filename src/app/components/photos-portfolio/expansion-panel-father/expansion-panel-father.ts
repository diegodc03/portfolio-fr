import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatAccordion } from '@angular/material/expansion';
import { ExpansionPanel, PhotoSelection } from '../expansion-panel/expansion-panel';
import { ImageModal } from '../image-modal/image-modal';
import { PhotosService } from '../../../services/photos.service';

@Component({
  selector: 'app-expansion-panel-father',
  imports: [MatAccordion, ExpansionPanel, ImageModal],
  templateUrl: './expansion-panel-father.html',
  styleUrl: './expansion-panel-father.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpansionPanelFather {
  private readonly photosService = inject(PhotosService);

  /** Índice de la foto seleccionada dentro de `allPhotos`, o `null` si el modal está cerrado. */
  selectedPhotoIndex = signal<number | null>(null);

  /** Todas las fotos (fuente única: PhotosService), expuestas como solo lectura. */
  readonly allPhotos = this.photosService.allPhotos;

  /** Álbumes agrupados, calculados y cacheados por el servicio. */
  readonly carrouselsAgrupados = this.photosService.albums;

  /** Miniatura desde la que se abrió el modal. */
  readonly origen = signal<HTMLElement | null>(null);

  openModal({ photo, origen }: PhotoSelection): void {
    this.origen.set(origen);
    const index = this.photosService.findPhotoIndex(photo.id);
    if (index !== -1) {
      this.selectedPhotoIndex.set(index);
    }
  }

  closeModal(): void {
    this.selectedPhotoIndex.set(null);
  }

  onIndexChange(index: number): void {
    this.selectedPhotoIndex.set(index);
  }
}
