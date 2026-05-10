import { Component, computed, input, output, signal } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { Carrousel } from '../../../pages/photos-portfolio/model/Carrousel';
import { CarrouselItem } from '../../../pages/photos-portfolio/model/CarouselItem';


@Component({
  selector: 'app-expansion-panel',
  imports: [MatExpansionModule],
  templateUrl: './expansion-panel.html',
  styleUrl: './expansion-panel.css',
})
export class ExpansionPanel {


  readonly expansionPanelOpened = input(false);
  
  readonly carrousel = input.required<Carrousel>();

  photoClick = output<CarrouselItem>();

  columns = computed(() => {
    const images = this.carrousel().images;
    const result: CarrouselItem[][] = [[], [], [], []];
    
    images.forEach((item, index) => {
      result[index % 4].push(item);
    });

    return result;
  })

  onPhotoClick(photo: CarrouselItem) {
    this.photoClick.emit(photo);
  }
   

}
