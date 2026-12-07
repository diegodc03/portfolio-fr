import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { Carrousel } from '../../../pages/photos-portfolio/model/Carrousel';
import { CarrouselItem } from '../../../pages/photos-portfolio/model/CarouselItem';
import { currentLang } from '../../../services/translation.service';

export interface PhotoSelection {
  photo: CarrouselItem;
  origen: HTMLElement;
}

/** Nº de columnas del grid tipo "masonry" simulado con módulo. */
const GRID_COLUMNS = 2 as const;

/**
 * Nº de fotos visibles inicialmente por álbum.
 * En mobile, renderizar 50+ <img> de golpe (aunque sea con loading="lazy")
 * dispara igualmente 50+ decodificaciones de layout/observers; limitar el
 * render inicial y revelar el resto bajo demanda reduce significativamente
 * el trabajo de layout/paint en la carga inicial de la página.
 */
const INITIAL_VISIBLE_COUNT = 12 as const;
/** Fotos añadidas cada vez que el usuario pulsa "Mostrar más". */
const LOAD_MORE_STEP = 12 as const;

@Component({
  selector: 'app-expansion-panel',
  imports: [MatExpansionModule],
  templateUrl: './expansion-panel.html',
  styleUrl: './expansion-panel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpansionPanel {
  readonly expansionPanelOpened = input(false);
  readonly carrousel = input.required<Carrousel>();

  photoClick = output<PhotoSelection>();
  readonly lang = currentLang;

  /** Cuántas fotos del álbum se muestran actualmente ("mostrar más" progresivo). */
  private readonly visibleCount = signal<number>(INITIAL_VISIBLE_COUNT);

  /** Subconjunto de fotos actualmente visible, recalculado solo cuando cambia el álbum o el contador. */
  private readonly visibleImages = computed<readonly CarrouselItem[]>(() =>
    this.carrousel().images.slice(0, this.visibleCount())
  );

  readonly hasMore = computed(() => this.visibleCount() < this.carrousel().images.length);

  readonly remainingCount = computed(() =>
    Math.max(0, this.carrousel().images.length - this.visibleCount())
  );

  /** Distribuye las fotos visibles en columnas para el layout tipo masonry. */
  readonly columns = computed<CarrouselItem[][]>(() => {
    const images = this.visibleImages();
    const result: CarrouselItem[][] = Array.from({ length: GRID_COLUMNS }, () => []);

    images.forEach((item, index) => {
      result[index % GRID_COLUMNS].push(item);
    });

    return result;
  });

  onPhotoClick(photo: CarrouselItem, event: Event): void {
    this.photoClick.emit({ photo, origen: event.currentTarget as HTMLElement });
  }

  showMore(): void {
    this.visibleCount.update((count) => count + LOAD_MORE_STEP);
  }
}
