import { Component } from '@angular/core';
import { currentLang } from '../../services/translation.service';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  lang = currentLang;
  
}
