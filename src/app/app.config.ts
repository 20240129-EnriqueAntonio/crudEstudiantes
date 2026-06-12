import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { credentialsInterceptor } from './Students/Service/credentials.interceptor';








export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

     provideRouter(routes),
       provideHttpClient(withFetch(), withInterceptors([credentialsInterceptor]))


  ]
};
