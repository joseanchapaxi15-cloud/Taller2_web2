import { Component, inject, signal } from '@angular/core';
import { Auth } from '../service/auth';
import {ReactiveFormsModule , FormBuilder,  Validators}  from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
private fb = inject(FormBuilder);
private auth = inject(Auth);
private router = inject(Router);

errorLogin=signal(false)


formilarioLogin=this.fb.group({
  usuario:['',Validators.required],
  contraseña:['',Validators.required]
})

ingresar(){
  if(this.formilarioLogin.valid){
    const user = this.formilarioLogin.value.usuario;
    const contra = this.formilarioLogin.value.contraseña;

    const exito = this.auth.entrar(user!,contra!);
  }
}



}
