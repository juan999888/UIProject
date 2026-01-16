import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProfesorService } from '../../Services/profesor';
@Component({
  selector: 'app-profesor',
  imports: [RouterLink],
  templateUrl: './profesor.html',
  styleUrl: './profesor.css',
})
export class Profesor {
    private router = inject(Router);
  private accesoService = inject(ProfesorService);
  private userId = localStorage.getItem('userId');

  //VER CURSOS DEL PROFESOR
  public getCursoDEProfesor = this.accesoService.verActividades(this.userId!);
  public cursos = this.getCursoDEProfesor.value;

  CrearActividad(){
    this.router.navigate(['/ActividadesProfesor']);
  }

  Calificar(idCursoDProfesor: number){
    this.router.navigate(['/Calificar', idCursoDProfesor]);
  }

  CerrarSesion(){
    localStorage.removeItem('userId');
    localStorage.removeItem('rolId');
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }

}
