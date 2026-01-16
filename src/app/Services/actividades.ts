import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../settings/appsettings';
import { ActividadesResponse } from '../Interfaces/ActividadesResponse';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Actividad } from '../Interfaces/Actividades';

@Injectable({
  providedIn: 'root',
})
export class SActividades {
  private http = inject(HttpClient);
  private BaseUrl: string = appsettings.apiUrl;

  //ver actividades
  //Url : https://localhost:7010/api/Actividades/GetActividades/Estudent?SidStudent=4
  verActividades(SidStudent: string) {
    return httpResource<Actividad[]>(() => `${this.BaseUrl}/api/Actividades/GetActividades/Estudent/${SidStudent}`);
  }
}
