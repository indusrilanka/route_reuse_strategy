import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, RouteReuseStrategy } from '@angular/router';

import { routes } from './app.routes';
import { CustomReuseStrategy } from './core/custom-reuse-strategy';
import { ReuseCacheService, REUSE_CACHE_MAX } from './core/reuse-cache.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
  { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
  // Provide cache size using InjectionToken:
  { provide: REUSE_CACHE_MAX, useValue: 15 },
  ]
};
