/// <reference types="@angular/localize" />

import { importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { IonicStorageModule } from '@ionic/storage-angular';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import AppComponent from './app/app.component';
import APP_ROUTES from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(BrowserModule, IonicStorageModule.forRoot({}), SweetAlert2Module.forRoot()),
    provideRouter(APP_ROUTES, withComponentInputBinding()),
    provideZoneChangeDetection({ runCoalescing: true, eventCoalescing: true }),
  ],
}).catch((err) => console.error(err));
