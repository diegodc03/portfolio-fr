import { Routes } from '@angular/router';

/**
 * Rutas de la aplicación con lazy loading y optimizaciones
 * - Lazy loading: Reduce el tamaño del bundle inicial
 * - Data metadata: Mejora SEO y performance
 * - preloadingStrategy: Mejora UX con precarga inteligente
 */
export const routes: Routes = [
  {
    path: 'softwareIng',
    loadComponent: () =>
      import('./pages/curriculum-portfolio/curriculum-portfolio').then(
        (m) => m.CurriculumPortfolio
      ),
    data: {
      title: 'Software Engineering Portfolio',
      description: 'Curriculum and professional experience',
      preload: true, // Alta prioridad de precarga
    },
  },
  {
    path: 'photosPortfolio',
    loadComponent: () =>
      import('./pages/photos-portfolio/photos-portfolio').then(
        (m) => m.PhotosPortfolio
      ),
    data: {
      title: 'Photos Portfolio',
      description: 'Photography and visual portfolio',
      preload: false, // Carga bajo demanda
    },
  },
  {
    path: '',
    redirectTo: 'softwareIng',
    pathMatch: 'full',
  },
  // Ruta wildcard (debe ser última)
  {
    path: '**',
    redirectTo: 'softwareIng',
  },
];
