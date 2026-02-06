import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/overview').then(m => m.OverviewPage),
  },
  {
    path: 'atoms',
    loadComponent: () => import('./pages/atoms').then(m => m.AtomsPage),
  },
  {
    path: 'molecules',
    loadComponent: () => import('./pages/molecules').then(m => m.MoleculesPage),
  },
  {
    path: 'organisms',
    loadComponent: () => import('./pages/organisms').then(m => m.OrganismsPage),
  },
];
