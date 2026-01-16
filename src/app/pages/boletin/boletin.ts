import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BoletinService } from '../../Services/boletin';

@Component({
  selector: 'app-boletin',
  imports: [],
  templateUrl: './boletin.html',
  styleUrl: './boletin.css',
})
export class Boletin {

  private router = inject(Router);
  private accesoService = inject(BoletinService);
  private userId = localStorage.getItem('userId');

  public Verboletin = this.accesoService.verBoletin(this.userId!);
  public boletin = this.Verboletin.value;

  ToActividades(){
    this.router.navigate(['/Actividades']);
  }
  
}
