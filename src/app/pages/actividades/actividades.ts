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

  private accesoService = inject(SActividades);
  private userId = localStorage.getItem('userId');
  private getActividadesStudent = this.accesoService.verActividades(this.userId!);

  //listar actividades
  public actividades = this.getActividadesStudent.value;
  
    

  }
