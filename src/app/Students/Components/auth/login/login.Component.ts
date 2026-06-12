import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
// import { Router } from 'express';
import { CommonModule } from '@angular/common';
import { AuthServiceTs } from '../../../Service/auth.service';
import {ChangeDetectionStrategy,} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './login.html',
  standalone:true,

})
export class LoginComponent {

  private fb = inject(FormBuilder);

  private authService =inject(AuthServiceTs);


  private router =inject(Router);

  cargando = false;

  error = '';

  form = this.fb.nonNullable.group({

    correo: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    password: [
      '',
      Validators.required
    ]

  });

  login(): void {

    if (this.form.invalid) {

      this.form.markAllAsTouched();

      return;
    }

    this.cargando = true;

    this.error = '';

    const {
      correo,
      password
    } = this.form.getRawValue();

    this.authService.login(
      correo,
      password
    ).subscribe({

      next: (token) => {

        this.authService.guardarSesion(token as string);

        this.router.navigate(['/list']);
      },

      error: () => {

        this.error =
          'Credenciales incorrectas';

        this.cargando = false;
      }
    });
  }
}
