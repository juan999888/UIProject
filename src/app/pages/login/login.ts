import { Component, inject } from '@angular/core';
import { Acceso } from '../../Services/acceso';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { login } from '../../Interfaces/LogIn';



import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [MatCardModule,MatFormFieldModule,MatInputModule,MatButtonModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private accesoService = inject(Acceso);
  private router = inject(Router);
  public FormBuild = inject(FormBuilder);


  public FormularioLogin : FormGroup = this.FormBuild.group({
    usuario : ['',[Validators.required]],
    contrasena : ['',[Validators.required]]
  })
  iniciarSesion(){
    if (this.FormularioLogin.invalid) {return;}

    const objeto:login = {
      email : this.FormularioLogin.value.usuario,
      password : this.FormularioLogin.value.contrasena
    }
    this.accesoService.iniciarSesion(objeto).subscribe({
      next: (data) => {
        if (data.isSucces) {
          localStorage.setItem('token', data.token);
          this.router.navigate(['/Actividades']);
        }else{
          alert("Credenciales incorrectas");
          console.log(objeto);
        }
      },
      error: (error) => {
        alert("Error al iniciar sesión");
        console.log(error);
      }
    })

    
    
  }
  registro(){
    this.router.navigate(['/Registro']);
  }
}
