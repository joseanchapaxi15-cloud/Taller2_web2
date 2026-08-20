import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Nosotros } from './nosotros/nosotros';
import { Login } from './login/login';
import { SolicitudDeProductos } from './solicitud-de-productos/solicitud-de-productos';
import { MiCuenta } from './mi-cuenta/mi-cuenta';
import { AdministradorProductos } from './admin-poductos/poductos';
import { AdministradorReportes } from './admin-reportes/reportes';

import { adminGuard } from './guards/admin-guard';
import { Inventario } from './inventario/inventario';

   
export const routes: Routes = [
    {path:'Home', component: Home},
    {path:'Nosotros', component: Nosotros},
    {path:'Login', component:Login },
    {path:'SolicitudDeProductos', component: SolicitudDeProductos },
    {path:'Inventario', component: Inventario},
    {path:'MiCuenta', component: MiCuenta},
    {path:'admin',
        canActivateChild:[adminGuard],
        children:[
        {path: 'admin-productos',component: AdministradorProductos},
        {path:'admin-reportes',component: AdministradorReportes}
        ]
    },

];
