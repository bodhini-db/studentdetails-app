import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardLayoutComponent } from './dashboard/dashboard-home.component';
import { DashboardHomeContentComponent } from './dashboard/dashboard-home-content.component';
import { TodoComponent } from './todo/todo.component';
import { CalculatorComponent } from './calculator/calculator.component';
import { StudentComponent } from './students/student.component';

import { AuthGuard } from './auth/auth.guard';
import { FileUploadComponent } from './files/file-upload.component';
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login.component').then(m => m.LoginComponent)
  },

  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: DashboardHomeContentComponent },
      { path: 'todo', component: TodoComponent },
      { path: 'calculator', component: CalculatorComponent },
      { path: 'students', component: StudentComponent },
      { path: 'files', component: FileUploadComponent }
    ]
  },
  {
  path: 'dashboard/files',
  loadComponent: () =>
    import('./files/file-upload.component')
      .then(m => m.FileUploadComponent)
}
];