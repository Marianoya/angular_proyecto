import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { FormularioComponent } from './formulario/formulario';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'formulario', component: FormularioComponent },
  { path: '**', redirectTo: 'login' },
];
