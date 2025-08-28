import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private selectedTheme = signal<string>('dark');

  constructor() {
    effect(() => {
      console.log('selectedTheme', this.selectedTheme());

      const theme = this.selectedTheme();
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    });
  }

  toggleTheme(): void {
    const newTheme = this.selectedTheme() === 'dark' ? 'light' : 'dark';
    this.selectedTheme.set(newTheme);
    localStorage.setItem('theme', newTheme);
    console.log('newTheme', newTheme);
  }

  initializeDarkMode(): void {
    const storedTheme = localStorage.getItem('theme');
    console.log('storedTheme', storedTheme);

    if (storedTheme) {
      this.selectedTheme.set(storedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.selectedTheme.set(prefersDark ? 'dark' : 'light');
    }
  }
}
