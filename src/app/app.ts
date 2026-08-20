import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { Nosotros } from './nosotros/nosotros';
import { Inventario } from './inventario/inventario';
import { Login } from './login/login';
import { MiCuenta } from './mi-cuenta/mi-cuenta';
import { AdministradorProductos } from './admin-poductos/poductos';
import { AdministradorReportes } from './admin-reportes/reportes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header,Footer,Home,Nosotros,Inventario,Login,MiCuenta,AdministradorProductos,AdministradorReportes],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Taller2');
}
