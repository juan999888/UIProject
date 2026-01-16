import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Actividades } from './pages/actividades/actividades';

export const routes: Routes = [
    {path: '', component: Login},
    {path: 'Registro', component: Registro},
    {path: 'Actividades', component: Actividades},
];
