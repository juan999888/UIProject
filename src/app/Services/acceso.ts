import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { appsettings } from '../settings/appsettings';
import { Register } from '../Interfaces/Register';
import { Observable } from 'rxjs';
import { ResponseAcceso } from '../Interfaces/ResponseAcceso';
import { LogIn } from '../Interfaces/LogIn';

@Injectable({
  providedIn: 'root',
})
export class Acceso {
  private http = inject(HttpClient);
  private BaseUrl :string = appsettings.apiUrl;

  constructor(){}

  //registrar usuario
  registrarUsuario(objeto : Register) : Observable <ResponseAcceso>{
    return this.http.post<ResponseAcceso>(`${this.BaseUrl}/Register`, objeto);
  }
  //iniciar sesion
  iniciarSesion(objeto : LogIn) : Observable <ResponseAcceso>{
    return this.http.post<ResponseAcceso>(`${this.BaseUrl}/Login`, objeto);
  }



}
