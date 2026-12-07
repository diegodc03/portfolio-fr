import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { currentLang } from '../../services/translation.service';
import { Reveal } from '../../shared/reveal/reveal.directive';

interface HabilitiesType {
  titleType: string;
  subtitleType: string;
  skills: string[];
}

@Component({
  selector: 'app-capabilites',
  standalone: true,
  imports: [CommonModule, Reveal],
  templateUrl: './capabilites.html',
  styleUrl: './capabilites.css',
})
export class Capabilites {
  lang = currentLang;
  
  getSkillSections(): HabilitiesType[] {
    const isEs = this.lang() === 'es';
    return [
    {
      titleType: isEs ? 'Habilidades Técnicas' : 'Technical Skills',
      subtitleType: isEs ? 'Tecnologías clave que utilizo para desarrollar arquitecturas escalables y modernas.' : 'Key technologies I use to develop scalable and modern architectures.',
      skills: [
        'Java 21',
        'Spring Boot 3',
        'Angular 19',
        'TypeScript',
        'PostgreSQL',
        'Docker',
        'Git / GitHub',
        'Microservicios',
        'HTML5 & CSS3'
      ]
    },
    {
      titleType: isEs ? 'Habilidades Blandas' : 'Soft Skills',
      subtitleType: isEs ? 'Cualidades personales que aporto para fomentar un entorno de trabajo colaborativo y eficiente.' : 'Personal qualities I bring to foster a collaborative and efficient work environment.',
      skills: [
        isEs ? 'Trabajo en Equipo' : 'Teamwork',
        isEs ? 'Resolución de Problemas' : 'Problem Solving',
        isEs ? 'Comunicación Efectiva' : 'Effective Communication',
        isEs ? 'Aprendizaje Continuo' : 'Continuous Learning',
        isEs ? 'Adaptabilidad' : 'Adaptability',
        isEs ? 'Gestión del Tiempo' : 'Time Management',
        isEs ? 'Pensamiento Crítico' : 'Critical Thinking',
        isEs ? 'Atención al Detalle' : 'Attention to Detail'
      ]
    },
    {
      titleType: isEs ? 'Metodologías y Herramientas' : 'Methodologies and Tools',
      subtitleType: isEs ? 'Flujos de trabajo y estándares que garantizan la calidad del código.' : 'Workflows and standards that ensure code quality.',
      skills: [
        'Scrum',
        'Kanban',
        'CI/CD',
        isEs ? 'Clean Code' : 'Clean Code',
        isEs ? 'Principios SOLID' : 'SOLID Principles',
        'Testing',
        isEs ? 'Diseño Responsive' : 'Responsive Design',
        'VS Code / IntelliJ'
      ]
    }
  ];
  }
       
}




