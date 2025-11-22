import { Routes } from '@angular/router';
import { LogInComponent } from './features/LogIn/log-in/log-in.component';
import { InicioComponent } from './features/Inicio/inicio/inicio.component';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
    },
    {
        path: 'inicio',
        component: InicioComponent
    },
    {
        path: 'logIn',
        component: LogInComponent
    }
];
