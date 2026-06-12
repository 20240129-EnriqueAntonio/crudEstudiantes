import { Routes } from '@angular/router';
import { StudentsList } from './Students/Components/students-list/Students-list.component';
import { StudentForm } from './Students/Components/student-form/Student-form.component';
import { LoginComponent } from './Students/Components/auth/login/login.Component';
import { RegisterComponent } from './Students/Components/auth/register/register.component';
import { authGuard } from './Students/guards/auth.guard';

export const routes: Routes = [
  //  definimos las rutas de nuestros componentes
  // login (publica)
     {
    path:'',
    component:LoginComponent
   },

  // registro (publica)
  {
    path:'register',
    component:RegisterComponent
  },

  // lista (protegida)
  {
    path:'list',
    component:StudentsList,
    canActivate:[authGuard]
  },
  // crear (protegida)
   {
    path:'crear',
    component:StudentForm,
    canActivate:[authGuard]
   },
  // Editar (protegida)
   {
  path:'editar/:id',
    component:StudentForm,
    canActivate:[authGuard]
   },


];
