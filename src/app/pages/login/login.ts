import { Component, inject } from '@angular/core';
import { Acceso } from '../../Services/acceso';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { login } from '../../Interfaces/LogIn';



import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private accesoService = inject(Acceso);
  private router = inject(Router);
  public FormBuild = inject(FormBuilder);


  /*public FormularioLogin : FormGroup = this.FormBuild.group({
    usuario : ['',[Validators.required]],
    contrasena : ['',[Validators.required]]
  })*/
  FormularioLogin = new FormGroup({
    correo: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    contrasena: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  get correo() {
    return this.FormularioLogin.controls.correo;
  }
  get contrasena() {
    return this.FormularioLogin.controls.contrasena;
  }

  iniciarSesion() {
    if (this.FormularioLogin.invalid) { return; }

    const LogInRes = this.FormularioLogin.getRawValue();


    const objeto: login = {
      email: LogInRes.correo,
      password: LogInRes.contrasena
    }
    console.log(objeto);
    this.accesoService.iniciarSesion(objeto).subscribe({
      next: (data) => {
        if (data.token != null) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('userId', data.userId.toString());
          localStorage.setItem('rolId', data.rolId .toString());
          if (data.rolId == 2) {
            this.router.navigate(['/Profesor']);
          }
          if (data.rolId == 3) {
            this.router.navigate(['/Actividades']);
          }/*
          if (data.rolId == 3) {
            this.router.navigate(['/Admin']);
          }*/
        } else {
          alert("Credenciales incorrectas");
        }
      },
      error: (error) => {
        alert("Error al iniciar sesión");
      }
    })
  }
  registro() {
    this.router.navigate(['/Registro']);
  }
}
