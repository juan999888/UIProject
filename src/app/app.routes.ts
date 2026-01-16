import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Actividades } from './pages/actividades/actividades';
import { Boletin } from './pages/boletin/boletin';
import { Profesor } from './pages/profesor/profesor';
import { ActividadesProfesor } from './pages/actividades-profesor/actividades-profesor';
import { ProfesorNotas } from './pages/profesor-notas/profesor-notas';

export const routes: Routes = [
    {path: '', component: Login},
    {path: 'Registro', component: Registro},
    {path: 'Actividades', component: Actividades},
    {path: 'Boletin', component: Boletin},
    {path: 'Profesor', component: Profesor},
    {path: 'ActividadesProfesor', component: ActividadesProfesor},
    {path: 'Calificar/:id', component: ProfesorNotas},
];
