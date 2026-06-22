import { Routes } from '@angular/router';
import { StudentsList } from './Students/Components/students-list/Students-list.component';
import { StudentForm } from './Students/Components/student-form/Student-form.component';
import { LoginComponent } from './Students/Components/auth/login/login.Component';
import { RegisterComponent } from './Students/Components/auth/register/register.component';
import { authGuard } from './Students/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'list',
    component: StudentsList,
    canActivate: [authGuard]
  },

  {
    path: 'crear',
    component: StudentForm,
    canActivate: [authGuard]
  },
  {
    path: 'editar/:id',
    component: StudentForm,
    canActivate: [authGuard]
  },
];
