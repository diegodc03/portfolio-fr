import { Component } from '@angular/core';
import { currentLang } from '../../services/translation.service';

@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.css',
})
export class AboutMe {
  lang = currentLang;
}
