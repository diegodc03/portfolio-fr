import { Component, computed } from '@angular/core';
import { currentLang } from '../../services/translation.service';

@Component({
  selector: 'app-title-header',
  imports: [],
  templateUrl: './title-header.html',
  styleUrl: './title-header.css',
})
export class TitleHeader {
  titleName = 'Diego';
  titleSurname = 'de Castro Merillas';
  lang = currentLang;

  readonly tagline = computed(() => (this.lang() === 'es' ? 'Ingeniero Informático' : 'Computer Engineer'));

  /** Dato concreto del hero; los valores salen de Experiencia. */
  readonly facts = computed(() => {
    const es = this.lang() === 'es';
    return [
      { label: es ? 'Empresa' : 'Company', value: 'Viewnext' },
      { label: es ? 'Puesto' : 'Role', value: es ? 'Desarrollador FullStack' : 'FullStack Developer' },
      { label: 'Stack', value: 'Java · Angular · Spring Boot' },
    ];
  });
}
