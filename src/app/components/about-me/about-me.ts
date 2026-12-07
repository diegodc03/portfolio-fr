import { Component } from '@angular/core';
import { currentLang } from '../../services/translation.service';
import { Reveal } from '../../shared/reveal/reveal.directive';

@Component({
  selector: 'app-about-me',
  imports: [Reveal],
  templateUrl: './about-me.html',
  styleUrl: './about-me.css',
})
export class AboutMe {
  lang = currentLang;
}
