import { Component, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CalificarService } from '../../Services/calificar';

@Component({
  selector: 'app-profesor-notas',
  imports: [],
  templateUrl: './profesor-notas.html',
  styleUrl: './profesor-notas.css',
})
export class ProfesorNotas {

  private route = inject(ActivatedRoute);
  private accesoService = inject(CalificarService);

  public nombreCurso = this.route.snapshot.params['nombreCurso'];
  id = input<number>();

  


}
