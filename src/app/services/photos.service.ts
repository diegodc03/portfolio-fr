import { Injectable, computed, signal } from '@angular/core';
import { CarrouselItem, GroupId, asGroupId } from '../pages/photos-portfolio/model/CarouselItem';
import { Carrousel } from '../pages/photos-portfolio/model/Carrousel';

/**
 * Fuente de datos cruda del catálogo de fotos.
 *
 * NOTA: en producción esto debería servirse desde un JSON estático generado
 * en build-time (p.ej. `photos-manifest.json` producido por un script que
 * lea `public/photos/`, genere thumbnails WebP/AVIF y extraiga width/height
 * reales con `sharp`), y cargarse vía `HttpClient` de forma lazy — así el
 * bundle inicial no incluye ~60 objetos literales y las imágenes solo se
 * listan cuando el usuario visita `/photosPortfolio`.
 *
 * Se mantiene aquí como constante tipada mientras no exista ese pipeline,
 * pero ya desacoplada del componente para facilitar ese reemplazo futuro
 * sin tocar la UI.
 */
const RAW_PHOTOS: readonly CarrouselItem[] = [
  { id: 1, image: 'photos/Asturias y Vacaciones con Natalia 2.JPG', title: 'Asturias y Vacaciones con Natalia 2', group: asGroupId(1) },
  { id: 2, image: 'photos/Asturias y Vacaciones con Natalia 3.JPG', title: 'Asturias y Vacaciones con Natalia 3', group: asGroupId(1) },
  { id: 3, image: 'photos/Asturias y Vacaciones con Natalia 4.JPG', title: 'Asturias y Vacaciones con Natalia 4', group: asGroupId(1) },
  { id: 4, image: 'photos/Asturias y Vacaciones con Natalia 5.JPG', title: 'Asturias y Vacaciones con Natalia 5', group: asGroupId(1) },
  { id: 5, image: 'photos/Asturias y Vacaciones con Natalia 6.JPG', title: 'Asturias y Vacaciones con Natalia 6', group: asGroupId(1) },
  { id: 6, image: 'photos/Asturias y Vacaciones con Natalia 7.JPG', title: 'Asturias y Vacaciones con Natalia 7', group: asGroupId(1) },
  { id: 7, image: 'photos/Asturias y Vacaciones con Natalia 8.jpg', title: 'Asturias y Vacaciones con Natalia 8', group: asGroupId(1) },
  { id: 8, image: 'photos/Asturias y Vacaciones con Natalia 9.jpg', title: 'Asturias y Vacaciones con Natalia 9', group: asGroupId(1) },
  { id: 9, image: 'photos/Asturias y Vacaciones con Natalia 10.jpg', title: 'Asturias y Vacaciones con Natalia 10', group: asGroupId(1) },
  { id: 10, image: 'photos/Asturias y Vacaciones con Natalia 11.jpg', title: 'Asturias y Vacaciones con Natalia 11', group: asGroupId(1) },
  { id: 11, image: 'photos/Asturias y Vacaciones con Natalia 13.jpg', title: 'Asturias y Vacaciones con Natalia 13', group: asGroupId(1) },
  { id: 12, image: 'photos/Asturias y Vacaciones con Natalia.JPG', title: 'Asturias y Vacaciones con Natalia', group: asGroupId(1) },

  { id: 13, image: 'photos/Bejar.JPG', title: 'Bejar', group: asGroupId(2) },
  { id: 14, image: 'photos/Bejar2.JPG', title: 'Bejar 2', group: asGroupId(2) },
  { id: 15, image: 'photos/Bejar3.JPG', title: 'Bejar 3', group: asGroupId(2) },
  { id: 16, image: 'photos/Bejar4.JPG', title: 'Bejar 4', group: asGroupId(2) },
  { id: 17, image: 'photos/Bejar5.JPG', title: 'Bejar 5', group: asGroupId(2) },
  { id: 18, image: 'photos/Bejar6.JPG', title: 'Bejar 6', group: asGroupId(2) },
  { id: 19, image: 'photos/Bejar7.JPG', title: 'Bejar 7', group: asGroupId(2) },
  { id: 20, image: 'photos/Bejar9.JPG', title: 'Bejar 9', group: asGroupId(2) },
  { id: 21, image: 'photos/Bejar10.JPG', title: 'Bejar 10', group: asGroupId(2) },
  { id: 22, image: 'photos/Bejar11.JPG', title: 'Bejar 11', group: asGroupId(2) },
  { id: 23, image: 'photos/Bejar12.JPG', title: 'Bejar 12', group: asGroupId(2) },
  { id: 24, image: 'photos/Bejar13.JPG', title: 'Bejar 13', group: asGroupId(2) },

  { id: 25, image: 'photos/Galicia y Amigos 4.jpg', title: 'Galicia y Amigos 4', group: asGroupId(3) },
  { id: 26, image: 'photos/Galicia y Amigos 5.jpg', title: 'Galicia y Amigos 5', group: asGroupId(3) },
  { id: 27, image: 'photos/Galicia y Amigos 6.jpg', title: 'Galicia y Amigos 6', group: asGroupId(3) },
  { id: 28, image: 'photos/Galicia y Amigos 7.jpg', title: 'Galicia y Amigos 7', group: asGroupId(3) },
  { id: 29, image: 'photos/Galicia y Amigos 8.jpg', title: 'Galicia y Amigos 8', group: asGroupId(3) },
  { id: 30, image: 'photos/Galicia y Amigos.jpg', title: 'Galicia y Amigos', group: asGroupId(3) },
  { id: 31, image: 'photos/Galicia y Amigos1.jpg', title: 'Galicia y Amigos 1', group: asGroupId(3) },
  { id: 32, image: 'photos/Galicia y Amigos3.jpg', title: 'Galicia y Amigos 3', group: asGroupId(3) },

  { id: 33, image: 'photos/NavidadMadrid27-12-46.jpg', title: 'Navidad Madrid 46', group: asGroupId(4) },
  { id: 34, image: 'photos/NavidadMadrid27-12-47.jpg', title: 'Navidad Madrid 47', group: asGroupId(4) },
  { id: 35, image: 'photos/NavidadMadrid27-12-50.jpg', title: 'Navidad Madrid 50', group: asGroupId(4) },
  { id: 36, image: 'photos/NavidadMadrid27-12-52.jpg', title: 'Navidad Madrid 52', group: asGroupId(4) },
  { id: 37, image: 'photos/NavidadMadrid27-12-57.jpg', title: 'Navidad Madrid 57', group: asGroupId(4) },
  { id: 38, image: 'photos/NavidadMadrid27-12-64.jpg', title: 'Navidad Madrid 64', group: asGroupId(4) },
  { id: 39, image: 'photos/NavidadMadrid27-12-66.jpg', title: 'Navidad Madrid 66', group: asGroupId(4) },
  { id: 40, image: 'photos/NavidadMadrid27-12-71.jpg', title: 'Navidad Madrid 71', group: asGroupId(4) },
  { id: 41, image: 'photos/NavidadMadrid27-12-72.jpg', title: 'Navidad Madrid 72', group: asGroupId(4) },

  { id: 42, image: 'photos/Salamanca.JPG', title: 'Salamanca', group: asGroupId(5) },
  { id: 43, image: 'photos/Salamanca2.JPG', title: 'Salamanca 2', group: asGroupId(5) },
  { id: 44, image: 'photos/Salamanca3.JPG', title: 'Salamanca 3', group: asGroupId(5) },
  { id: 45, image: 'photos/Salamanca4.JPG', title: 'Salamanca 4', group: asGroupId(5) },

  { id: 46, image: 'photos/Sanabria y el frio 2.JPG', title: 'Sanabria 2', group: asGroupId(6) },
  { id: 47, image: 'photos/Sanabria y el frio 3.JPG', title: 'Sanabria 3', group: asGroupId(6) },
  { id: 48, image: 'photos/Sanabria y el frio 4.JPG', title: 'Sanabria 4', group: asGroupId(6) },
  { id: 49, image: 'photos/Sanabria y el frio 5.JPG', title: 'Sanabria 5', group: asGroupId(6) },
  { id: 50, image: 'photos/Sanabria y el frio 6.JPG', title: 'Sanabria 6', group: asGroupId(6) },
  { id: 51, image: 'photos/Sanabria y el frio 7.JPG', title: 'Sanabria 7', group: asGroupId(6) },
  { id: 52, image: 'photos/Sanabria y el frio 8.JPG', title: 'Sanabria 8', group: asGroupId(6) },
  { id: 53, image: 'photos/Sanabria y el frio 9.JPG', title: 'Sanabria 9', group: asGroupId(6) },
  { id: 54, image: 'photos/Sanabria y el frio 10.JPG', title: 'Sanabria 10', group: asGroupId(6) },
  { id: 55, image: 'photos/Sanabria y el frio 12.jpg', title: 'Sanabria 12', group: asGroupId(6) },
  { id: 56, image: 'photos/Sanabria y el frio.JPG', title: 'Sanabria 1', group: asGroupId(6) },
  { id: 57, image: 'photos/Sanabria y el frio11.jpg', title: 'Sanabria 11', group: asGroupId(6) },
];

/**
 * Servicio singleton que expone el catálogo de fotos y su agrupación en
 * álbumes (`Carrousel`). Centralizar esto (en vez de tenerlo como estado
 * de un componente) permite:
 * - Reutilizarlo desde cualquier parte de la app sin prop-drilling.
 * - Sustituir `RAW_PHOTOS` por una llamada HTTP lazy sin tocar consumidores.
 * - Testear la lógica de agrupación de forma aislada.
 */
@Injectable({ providedIn: 'root' })
export class PhotosService {
  private readonly _allPhotos = signal<readonly CarrouselItem[]>(RAW_PHOTOS);

  readonly allPhotos = this._allPhotos.asReadonly();

  /** Agrupa todas las fotos por `group` y construye los `Carrousel` (álbumes) ordenados. */
  readonly albums = computed<Carrousel[]>(() => {
    const grouped = new Map<GroupId, CarrouselItem[]>();

    for (const item of this._allPhotos()) {
      const groupId = item.group ?? asGroupId(0);
      const bucket = grouped.get(groupId);
      if (bucket) {
        bucket.push(item);
      } else {
        grouped.set(groupId, [item]);
      }
    }

    return [...grouped.entries()]
      .sort(([a], [b]) => a - b)
      .map(([groupId, images]): Carrousel => {
        const baseName = images[0].title.replace(/\s*\d+$/, '').trim();
        return {
          id: groupId,
          name: baseName || `Grupo ${groupId}`,
          description: `Colección con ${images.length} imágenes`,
          images,
        };
      });
  });

  findPhotoIndex(photoId: number): number {
    return this._allPhotos().findIndex((p) => p.id === photoId);
  }
}
