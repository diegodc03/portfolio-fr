import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';
import { currentLang, toggleLanguage as toggleLang } from '../../services/translation.service';
import { ThemeService } from '../../services/theme.service';
import { MotionPreferenceService } from '../../services/motion-preference.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  private readonly themeService = inject(ThemeService);
  private readonly motion = inject(MotionPreferenceService);
  private readonly eRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly sections = [
    { id: 'inicio', es: 'Inicio', en: 'Home' },
    { id: 'sobre-mi', es: 'Sobre mí', en: 'About Me' },
    { id: 'capabilites', es: 'Capacidades', en: 'Capabilities' },
    { id: 'logros', es: 'Logros', en: 'Achievements' },
    { id: 'experiencia', es: 'Experiencia', en: 'Experience' },
    { id: 'contacto', es: 'Contacto', en: 'Contact' },
  ] as const;

  menuAbierto = signal(false);
  readonly active = signal<string>('inicio');
  /** Posición y ancho de la barra de sección activa (px). */
  readonly indicator = signal({ x: 0, width: 0 });
  private readonly links = viewChildren<ElementRef<HTMLButtonElement>>('link');

  /** Fuente de verdad única: deriva del ThemeService, no de estado local duplicado. */
  readonly isDark = this.themeService.isDark;

  currentLang = currentLang;

  constructor() {
    // Recoloca la barra al cambiar de sección o de idioma (cambia el ancho del texto).
    effect(() => {
      this.active();
      this.currentLang();
      this.links();
      requestAnimationFrame(() => this.placeIndicator());
    });
    afterNextRender(() => this.watchSections());
  }

  // Detectar clics en todo el documento
  @HostListener('document:click', ['$event'])
  clickFuera(event: Event) {
    if (this.menuAbierto() && !this.eRef.nativeElement.contains(event.target as Node)) {
      this.menuAbierto.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  cerrarConEscape() {
    if (!this.menuAbierto()) return;
    this.menuAbierto.set(false);
    this.eRef.nativeElement.querySelector<HTMLElement>('.hamburger')?.focus();
  }

  @HostListener('window:resize')
  placeIndicator() {
    const index = this.sections.findIndex((s) => s.id === this.active());
    const button = this.links()[index]?.nativeElement;
    if (button) {
      this.indicator.set({ x: button.offsetLeft, width: button.offsetWidth });
    }
  }

  irASeccion(id: string, event?: Event) {
    event?.preventDefault();
    this.document.getElementById(id)?.scrollIntoView({
      behavior: this.motion.reduced() ? 'auto' : 'smooth',
      block: 'start',
    });
    this.active.set(id);
    this.menuAbierto.set(false);
  }

  toggleMenu() {
    this.menuAbierto.set(!this.menuAbierto());
  }

  toggleTheme(event: Event) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.themeService.toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  toggleLanguage() {
    toggleLang();
  }

  /** Sección activa: la que cruza la línea media de la pantalla. */
  private watchSections() {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.active.set(entry.target.id);
        }
      },
      { rootMargin: '-50% 0px -49% 0px' }
    );
    for (const { id } of this.sections) {
      const section = this.document.getElementById(id);
      if (section) observer.observe(section);
    }
    this.destroyRef.onDestroy(() => observer.disconnect());
    // Las fuentes cambian el ancho de los enlaces al cargar.
    this.document.fonts?.ready.then(() => this.placeIndicator());
  }
}
