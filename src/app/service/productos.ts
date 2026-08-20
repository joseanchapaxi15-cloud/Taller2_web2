import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Productos {

private http = inject(HttpClient);
private apiUrl = 'https://fakestoreapi.com/products';

obtenerProductos(){
  return this.http.get<any[]>(this.apiUrl);
}

}
