import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { SActividades } from '../../Services/actividades';
import { Actividad } from '../../Interfaces/Actividades';

@Component({
  selector: 'app-actividades',
  imports: [],
  templateUrl: './actividades.html',
  styleUrl: './actividades.css',
})
export class Actividades {

  private router = inject(Router);
  private accesoService = inject(SActividades);
  private userId = localStorage.getItem('userId');
  private getActividadesStudent = this.accesoService.verActividades(this.userId!);
  private getActividadesCalificadas = this.accesoService.verActividadesCalificadas(this.userId!);
  private getActividadesPendientes = this.accesoService.verActividadesPendientes(this.userId!);

  public actividades = this.getActividadesStudent.value;


  //listar actividades
  TodasLasActividsades(){
    this.actividades = this.getActividadesStudent.value;
  };
  //actividades calificadas
  actividadesCalificadas(){
    this.actividades = this.getActividadesCalificadas.value;
  };
  //actividades pendientes
  actividadesPendientes(){
    this.actividades = this.getActividadesPendientes.value;
  };
  
  ToBoletin(){
    this.router.navigate(['/Boletin']);
  }
  CerrarSesion(){
    localStorage.removeItem('userId');
    localStorage.removeItem('rolId');
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }
    

}