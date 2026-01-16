import { inject, Injectable } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { CursosDProfesor } from '../Interfaces/CursosDProfesor';
import { appsettings } from '../settings/appsettings';
@Injectable({
  providedIn: 'root',
})
export class ProfesorService {
  private http = inject(HttpClient);
  private BaseUrl: string = appsettings.apiUrl;

  //ver actividades
  //https://localhost:7010/TeacherCourses/1
  verActividades(SidStudent: string) {
    return httpResource<CursosDProfesor[]>(() => `${this.BaseUrl}/TeacherCourses/${SidStudent}`);
  }
}
