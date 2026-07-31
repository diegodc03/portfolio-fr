import { CarrouselItem, GroupId } from "./CarouselItem";

/** Un álbum/colección de fotos agrupadas, mostrado como un panel expandible. */
export interface Carrousel {
    readonly id: GroupId;
    readonly name: string;
    readonly description: string;
    readonly images: readonly CarrouselItem[];
}


