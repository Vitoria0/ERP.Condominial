import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes, withEnabledBlockingInitialNavigation } from '@angular/router';
import { AppComponent } from './app/app.component';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './app/core/interceptors/auth.interceptor';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideApollo } from './app/core/graphql/apollo';
import { authGuard } from './app/core/guards/auth.guard';
import { adminGuard, managerGuard } from './app/core/guards/role.guards';

const routes: Routes = [
  { path: '', loadComponent: () => import('./app/features/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: 'auth', loadComponent: () => import('./app/features/auth/login.component').then(m => m.LoginComponent) },
  { path: 'contracts', loadComponent: () => import('./app/features/contracts/contracts.component').then(m => m.ContractsComponent), canActivate: [authGuard, managerGuard] },
  { path: 'finance', loadComponent: () => import('./app/features/finance/finance.component').then(m => m.FinanceComponent), canActivate: [authGuard, adminGuard] },
  { path: 'maintenance', loadComponent: () => import('./app/features/maintenance/maintenance.component').then(m => m.MaintenanceComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, withEnabledBlockingInitialNavigation()),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideApollo(),
    provideAnimations()
  ]
}).catch(err => console.error(err));


