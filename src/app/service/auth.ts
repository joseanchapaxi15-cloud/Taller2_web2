import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private user = 'admin';
  private contra = '4321';

  entrar(usuario:string , contraseña:string):boolean{
    if(usuario===this.user && contraseña=== this.contra){
      localStorage.setItem('token',usuario)
      return true;
    }else{
      return false
    }
    
  }
  loguot(){
        return localStorage.removeItem('token');
    }
     estaLogeado():boolean{
    return localStorage.getItem('token')!== null;
  }

}
