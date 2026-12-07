import { Component } from '@angular/core';
import { currentLang } from '../../services/translation.service';
import { Reveal } from '../../shared/reveal/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  lang = currentLang;
}
