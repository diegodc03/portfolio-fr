import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { currentLang } from '../../services/translation.service';
import { Reveal } from '../../shared/reveal/reveal.directive';

@Component({
  selector: 'app-achievements',
  imports: [CommonModule, Reveal],
  templateUrl: './achievements.html',
  styleUrl: './achievements.css',
})
export class Achievements {
  lang = currentLang;

  getLanguages() {
    const isEs = this.lang() === 'es';
    return [
      { name: isEs ? 'Español' : 'Spanish', level: isEs ? 'Nativo' : 'Native', percentage: 100 },
      { name: isEs ? 'Inglés' : 'English', level: 'B2 (52/100)', percentage: 60 }
    ];
  }

  getAwards() {
    const isEs = this.lang() === 'es';
    return [
      {
        title: isEs ? '1º Premio Hackathon IA' : '1st Place AI Hackathon',
        organizer: isEs ? 'Viewnext Generativa' : 'Viewnext Generativa',
        icon: '🏆'
      },
      {
        title: isEs ? 'TFG con Cátedra HP' : 'TFG with HP Chair',
        organizer: isEs ? 'Universidad de Salamanca' : 'University of Salamanca',
        icon: '🎓'
      }
    ];
  }

  getCourses() {
    const isEs = this.lang() === 'es';
    return [
      { name: isEs ? 'Angular: De cero a experto' : 'Angular: From zero to expert', hours: '33h', platform: 'Udemy' },
    ];
  }
}
