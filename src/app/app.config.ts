import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideIcons } from '@ng-icons/core';
import { 
  lucideChevronDown, 
  lucideBean, 
  lucideItalic,
  lucideMenu,
  lucideX,
  lucideUser,
  lucideSettings,
  lucideLogOut,
  lucideMoon,
  lucideSun
} from '@ng-icons/lucide';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideIcons({ 
      lucideChevronDown, 
      lucideBean, 
      lucideItalic,
      lucideMenu,
      lucideX,
      lucideUser,
      lucideSettings,
      lucideLogOut,
      lucideMoon,
      lucideSun
    }),
  ],
};
