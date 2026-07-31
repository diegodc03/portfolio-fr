import { ChangeDetectionStrategy, Component, ElementRef, HostListener, inject, Inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from "@angular/router";
import { currentLang, toggleLanguage as toggleLang } from '../../services/translation.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  private readonly themeService = inject(ThemeService);

  ultimoScroll = 0;
  menuVisible = signal(true);
  menuAbierto = signal(false);

  /** Fuente de verdad única: deriva del ThemeService, no de estado local duplicado. */
  readonly isDark = this.themeService.isDark;

  currentLang = currentLang;

  constructor(@Inject(ElementRef) private eRef: ElementRef, @Inject(DOCUMENT) private document: Document) {}

  // Detectar clics en todo el documento
  @HostListener('document:click', ['$event'])
  clickFuera(event: Event) {
    // Si el menú está abierto y el clic NO fue dentro del componente (nav)
    if (this.menuAbierto() && !this.eRef.nativeElement.contains(event.target)) {
      this.menuAbierto.set(false);
    }
  }

  irASeccion(id: string) {
    const elemento = document.getElementById(id);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.menuAbierto.set(false);
  }

  toggleMenu() {
    this.menuAbierto.set(!this.menuAbierto());
  }

  toggleTheme() {
    this.themeService.toggle();
  }

  toggleLanguage() {
    toggleLang();
  }
  
}
