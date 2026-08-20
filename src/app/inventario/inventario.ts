import { Component,inject,signal } from '@angular/core';
import { Productos } from '../service/productos';

@Component({
  selector: 'app-inventario',
  imports: [],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css',
})
export class Inventario {
  private productosService=inject(Productos)
  productos = signal<any[]>([]);

  ngOnInit(){
    this.productosService.obtenerProductos().subscribe(data =>{
      this.productos.set(data);
      console.log(data);
    });
  }
  



}
