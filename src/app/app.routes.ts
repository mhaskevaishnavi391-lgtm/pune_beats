import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./public-site/public-site').then((m) => m.PublicSite),
  },
  {
    path: 'admin/login',
    loadComponent: () =>
      import('./admin/login/login').then((m) => m.AdminLogin),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./admin/dashboard/dashboard').then((m) => m.AdminDashboard),
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', children: [] },
      {
        path: 'photos',
        loadComponent: () =>
          import('./admin/manage-photos/manage-photos').then(
            (m) => m.ManagePhotos
          ),
      },
      {
        path: 'videos',
        loadComponent: () =>
          import('./admin/manage-videos/manage-videos').then(
            (m) => m.ManageVideos
          ),
      },
      {
        path: 'events',
        loadComponent: () =>
          import('./admin/manage-events/manage-events').then(
            (m) => m.ManageEvents
          ),
      },
      {
        path: 'testimonials',
        loadComponent: () =>
          import('./admin/manage-testimonials/manage-testimonials').then(
            (m) => m.ManageTestimonials
          ),
      },
      {
        path: 'shows',
        loadComponent: () =>
          import('./admin/manage-shows/manage-shows').then(
            (m) => m.ManageShows
          ),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
