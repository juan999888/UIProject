import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../settings/appsettings';
import { Boletin } from '../Interfaces/Boletin';

@Injectable({
  providedIn: 'root',
})
export class BoletinService {
  private http = inject(HttpClient);
  private BaseUrl: string = appsettings.apiUrl;
  
  //ver boletin
  //url:  https://localhost:7010/api/Boletin/GetBoletinById/1
    verBoletin(SidStudent: string) {
    return httpResource<Boletin[]>(() => `${this.BaseUrl}/api/Boletin/GetBoletinById/${SidStudent}`);
  }
}
