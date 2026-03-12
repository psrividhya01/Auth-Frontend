import { Routes } from '@angular/router';
import { LoginPage } from './login-page/login-page';
import { Dashboard } from './dashboard/dashboard';



export const routes: Routes = [
    { path: '', component: LoginPage },
  { path: 'dashboard', component: Dashboard }
  
];
