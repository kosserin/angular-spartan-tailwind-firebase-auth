import { Component, signal, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DateUtilsService } from 'my-lib';
import { HlmToaster } from '@spartan-ng/helm/sonner';
import { ThemeService } from './@core/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HlmToaster],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('vite-project');

  private themeService = inject(ThemeService);

  constructor(private dateUtils: DateUtilsService) {
    const today = new Date();
    console.log('Today formatted:', this.dateUtils.formatDate(today, 'long'));
    console.log('Is today?', this.dateUtils.isToday(today));
    console.log('Tomorrow:', this.dateUtils.formatDate(this.dateUtils.addDays(today, 1)));

    // Handle dark mode detection only in browser environment
    afterNextRender(() => this.themeService.initializeDarkMode());
  }
}
