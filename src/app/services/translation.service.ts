import { signal } from '@angular/core';

type TranslationKey = string;

const translations: Record<string, Record<TranslationKey, string>> = {
  es: {
    // Navbar
    'nav.inicio': 'Inicio',
    'nav.sobreMi': 'Sobre mí',
    'nav.capacidades': 'Capacidades',
    'nav.logros': 'Logros',
    'nav.experiencia': 'Experiencia',
    'nav.contacto': 'Contacto',
    'nav.fotos': 'Ver Fotos',
    
    // About Me
    'about.title': 'Sobre Mí',
    'about.text1': 'Soy un desarrollador FullStack con experiencia en Java, Spring Boot y Angular. Me apasiona crear soluciones tecnológicas eficientes y escalables.',
    'about.text2': 'Tengo habilidades en trabajo en equipo, resolución de problemas y una constante curiosidad por aprender nuevas tecnologías.',
    
    // Capabilites
    'capabilites.technical': 'Habilidades Técnicas',
    'capabilites.technical.subtitle': 'Tecnologías clave que utilizo para desarrollar arquitecturas escalables y modernas.',
    'capabilites.soft': 'Habilidades Blandas',
    'capabilites.soft.subtitle': 'Cualidades personales que aporto para fomentar un entorno de trabajo colaborativo y eficiente.',
    'capabilites.methodologies': 'Metodologías y Herramientas',
    'capabilites.methodologies.subtitle': 'Flujos de trabajo y estándares que garantizan la calidad del código.',
    'skill.teamwork': 'Trabajo en Equipo',
    'skill.problems': 'Resolución de Problemas',
    'skill.communication': 'Comunicación Efectiva',
    'skill.learning': 'Aprendizaje Continuo',
    'skill.adaptability': 'Adaptabilidad',
    'skill.time': 'Gestión del Tiempo',
    'skill.critical': 'Pensamiento Crítico',
    'skill.detail': 'Atención al Detalle',
    'methodology.cleanCode': 'Clean Code',
    'methodology.solid': 'Principios SOLID',
    'methodology.responsive': 'Diseño Responsive',
    
    // Experience
    'experience.work': 'Experiencia Laboral',
    'experience.education': 'Educación',
    'experience.volunteering': 'Voluntariado',
    'experience.role1': 'Desarrollador FullStack',
    'experience.role2': 'Desarrollador FullStack (Prácticas)',
    'experience.volunteer.role': 'Fotógrafo / Staff',
    'experience.volunteer.task1': 'Fotografía de eventos deportivos.',
    'experience.volunteer.task2': 'Control de accesos y gestión de público.',
    'education.degree1': 'General',
    'education.institution1': 'Autodidacta',
    'education.degree2': 'Ingeniería Informática',
    'education.institution2': 'Universidad de Salamanca',
    
    // Achievements
    'achievements.title': 'Otros Logros & Formación',
    'achievements.awards': '🏆 Premios y Reconocimientos',
    'achievements.languages': '🧑‍🎤 Idiomas',
    'achievements.courses': '🎓 Cursos y Certificaciones',
    'lang.spanish': 'Español',
    'lang.spanish.level': 'Nativo',
    'lang.english': 'Inglés',
    'lang.english.level': 'B2 (52/100)',
    'award.hackathon': '1º Premio Hackathon IA',
    'award.hackathon.org': 'Viewnext Generativa',
    'award.tfg': 'TFG con Cátedra HP',
    'award.tfg.org': 'Universidad de Salamanca',
    'course.angular': 'Angular: De cero a experto',
    
    // Contact
    'contact.title': 'Contacto',
    'contact.question': '¿Tienes un proyecto en mente?',
    'contact.description': 'Actualmente estoy disponible para colaborar en el desarrollo de arquitecturas escalables, ya sea construyendo APIs robustas con Spring Boot o interfaces dinámicas con Angular.',
    'contact.available': 'Disponible para nuevas oportunidades',
    'contact.aboutMe': 'Más sobre mí',
    'contact.linkedin': 'LinkedIn ↗',
    'contact.github': 'GitHub ↗',
    'contact.emailMe': 'Escríbeme ↗',
    
    // Footer
    'footer.copyright': 'CopyRight © 2026 CVFR. All rights reserved. Diego de Castro Merillas',
    'footer.viewPhotos': 'Ver Fotos',
  },
  en: {
    // Navbar
    'nav.inicio': 'Home',
    'nav.sobreMi': 'About Me',
    'nav.capacidades': 'Capabilities',
    'nav.logros': 'Achievements',
    'nav.experiencia': 'Experience',
    'nav.contacto': 'Contact',
    'nav.fotos': 'View Photos',
    
    // About Me
    'about.title': 'About Me',
    'about.text1': 'I am a FullStack developer with experience in Java, Spring Boot, and Angular. I am passionate about creating efficient and scalable technological solutions.',
    'about.text2': 'I have skills in teamwork, problem-solving, and a constant curiosity for learning new technologies.',
    
    // Capabilites
    'capabilites.technical': 'Technical Skills',
    'capabilites.technical.subtitle': 'Key technologies I use to develop scalable and modern architectures.',
    'capabilites.soft': 'Soft Skills',
    'capabilites.soft.subtitle': 'Personal qualities I bring to foster a collaborative and efficient work environment.',
    'capabilites.methodologies': 'Methodologies and Tools',
    'capabilites.methodologies.subtitle': 'Workflows and standards that ensure code quality.',
    'skill.teamwork': 'Teamwork',
    'skill.problems': 'Problem Solving',
    'skill.communication': 'Effective Communication',
    'skill.learning': 'Continuous Learning',
    'skill.adaptability': 'Adaptability',
    'skill.time': 'Time Management',
    'skill.critical': 'Critical Thinking',
    'skill.detail': 'Attention to Detail',
    'methodology.cleanCode': 'Clean Code',
    'methodology.solid': 'SOLID Principles',
    'methodology.responsive': 'Responsive Design',
    
    // Experience
    'experience.work': 'Work Experience',
    'experience.education': 'Education',
    'experience.volunteering': 'Volunteering',
    'experience.role1': 'FullStack Developer',
    'experience.role2': 'FullStack Developer (Internship)',
    'experience.volunteer.role': 'Photographer / Staff',
    'experience.volunteer.task1': 'Sports events photography.',
    'experience.volunteer.task2': 'Access control and crowd management.',
    'education.degree1': 'General',
    'education.institution1': 'Self-taught',
    'education.degree2': 'Computer Science Engineering',
    'education.institution2': 'University of Salamanca',
    
    // Achievements
    'achievements.title': 'Other Achievements & Training',
    'achievements.awards': '🏆 Awards and Recognitions',
    'achievements.languages': '🧑‍🎤 Languages',
    'achievements.courses': '🎓 Courses and Certifications',
    'lang.spanish': 'Spanish',
    'lang.spanish.level': 'Native',
    'lang.english': 'English',
    'lang.english.level': 'B2 (52/100)',
    'award.hackathon': '1st Place AI Hackathon',
    'award.hackathon.org': 'Viewnext Generativa',
    'award.tfg': 'TFG with HP Chair',
    'award.tfg.org': 'University of Salamanca',
    'course.angular': 'Angular: From zero to expert',
    
    // Contact
    'contact.title': 'Contact',
    'contact.question': 'Do you have a project in mind?',
    'contact.description': 'I am currently available to collaborate on developing scalable architectures, either building robust APIs with Spring Boot or dynamic interfaces with Angular.',
    'contact.available': 'Available for new opportunities',
    'contact.aboutMe': 'More about me',
    'contact.linkedin': 'LinkedIn ↗',
    'contact.github': 'GitHub ↗',
    'contact.emailMe': 'Write to me ↗',
    
    // Footer
    'footer.copyright': 'CopyRight © 2026 CVFR. All rights reserved. Diego de Castro Merillas',
    'footer.viewPhotos': 'View Photos',
  }
};

export const currentLang = signal<'es' | 'en'>('es');

export function t(key: TranslationKey): string {
  const lang = currentLang();
  return translations[lang][key] || key;
}

export function toggleLanguage() {
  currentLang.update(lang => lang === 'es' ? 'en' : 'es');
}