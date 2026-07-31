import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { currentLang } from '../../services/translation.service';

interface ExperienceDto {
  period: string;
  role: string;
  company: string;
  tasks: string[];
  techStack?: string[];
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  lang = currentLang;

  getExperiences(): ExperienceDto[] {
    const isEs = this.lang() === 'es';
    return [
      {
        period: '2025 - Act',
        role: isEs ? 'Desarrollador FullStack' : 'FullStack Developer',
        company: 'Viewnext',
        tasks: [
          isEs ? 'Desarrollo backend robusto con Spring Boot 3 y Java 21.' : 'Robust backend development with Spring Boot 3 and Java 21.',
          isEs ? 'Gestión y modelado de datos con PostgreSQL y MyBatis.' : 'Data management and modeling with PostgreSQL and MyBatis.',
          isEs ? 'Control de versiones (Git) y automatización CI/CD.' : 'Version control (Git) and CI/CD automation.',
          isEs ? 'Metodología Kanban para gestión eficiente de flujos.' : 'Kanban methodology for efficient workflow management.'
        ],
        techStack: ['Java 21 / 17 / 11','Angular 19', 'Spring Boot 3', 'PostgreSQL', 'Docker', 'Git']
      },
      {
        period: '2025',
        role: isEs ? 'Desarrollador FullStack (Prácticas)' : 'FullStack Developer (Internship)',
        company: 'Viewnext',
        tasks: [
          isEs ? 'Desarrollo de aplicaciones web con Angular 19 y Spring Boot.' : 'Web application development with Angular 19 and Spring Boot.',
          isEs ? 'Trabajo colaborativo en entorno ágil (Scrum, Dailys, Sprints).' : 'Collaborative work in agile environment (Scrum, Dailys, Sprints).',
          isEs ? 'Administración de bases de datos relacionales (MySQL).' : 'Relational database administration (MySQL).',
          isEs ? 'Ciclo completo: desde diseño hasta despliegue.' : 'Full cycle: from design to deployment.'
        ],
        techStack: ['Angular 19', 'MySQL', 'Scrum', 'TypeScript']
      }
    ];
  }

  getVolunteering(): ExperienceDto[] {
    const isEs = this.lang() === 'es';
    return [
      {
        period: '2021 - Act.',
        role: isEs ? 'Fotógrafo / Staff' : 'Photographer / Staff',
        company: 'CB Zamora',
        tasks: [
          isEs ? 'Fotografía de eventos deportivos.' : 'Sports events photography.',
          isEs ? 'Control de accesos y gestión de público.' : 'Access control and crowd management.'
        ],
        techStack: []
      }
    ];
  }

  getEducation() {
    const isEs = this.lang() === 'es';
    return [
      {
        period: 'Act.',
        degree: isEs ? 'General' : 'General',
        institution: isEs ? 'Autodidacta' : 'Self-taught',
        details: [
          isEs ? 'Estudiando de forma autodidacta inglés para sacarme el B2/B1' : 'Self-studying English to get B2/B1 certification',
          isEs ? 'Estudiando certificaciones de AWS (Cloud Practitioner de momento) para ampliar mis conocimientos en la nube.' : 'Studying AWS certifications (Cloud Practitioner for now) to expand my cloud knowledge.',
          isEs ? 'Mejorando mis habilidades en desarrollo de software a través de cursos online y proyectos personales. (Como puede ser el desarrollo de esta misma web)' : 'Improving my software development skills through online courses and personal projects (like this website).',
          isEs ? 'Estudiando la certificacion de Scrum Master para mejorar mis habilidades en gestión de proyectos ágiles.' : 'Studying Scrum Master certification to improve my agile project management skills.'
        ]
      },
      {
        period: '2019 - 2023',
        degree: isEs ? 'Ingeniería Informática' : 'Computer Science Engineering',
        institution: isEs ? 'Universidad de Salamanca' : 'University of Salamanca',
        details: [
          isEs ? 'Especialización en desarrollo de software y sistemas distribuidos.' : 'Specialization in software development and distributed systems.',
          isEs ? 'A partir de la universidad, he desarrollado una sólida base en programación, algoritmos y estructuras de datos, así como en gestión de proyectos y trabajo en equipo.' : 'Through university, I have developed a solid foundation in programming, algorithms and data structures, as well as project management and teamwork.',
        ]
      }
    ];
  }
}
