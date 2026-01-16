import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../settings/appsettings';
import { ActividadesResponse } from '../Interfaces/ActividadesResponse';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Actividades {
    private http = inject(HttpClient);
    private BaseUrl :string = appsettings.apiUrl;

    //ver actividades
    //Url : https://localhost:7010/api/Actividades/GetActividades/Estudent?SidStudent=2
    verActividades(SidStudent : string) : Observable <ActividadesResponse[]>{
        return this.http.get<ActividadesResponse[]>(`${this.BaseUrl}/Actividades/GetActividades/Estudent?SidStudent=${SidStudent}`);
    }

}
