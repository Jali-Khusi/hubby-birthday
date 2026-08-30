import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full'
  },
  {
    path: 'welcome',
    loadComponent: () =>
      import('./features/welcome/welcome.component')
        .then(m => m.WelcomeComponent)
  },
  {
    path: 'birthday',
    loadComponent: () =>
      import('./features/birthday/birthday.component')
        .then(m => m.BirthdayComponent)
  },
  {
    path: '**',
    redirectTo: 'welcome'
  }
];