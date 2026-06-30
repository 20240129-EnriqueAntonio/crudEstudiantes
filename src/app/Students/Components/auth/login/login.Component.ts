import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthServiceTs } from '../../../Service/auth.service';
import { ChangeDetectionStrategy, } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  standalone: true,

})
export class LoginComponent {

  private formularioReactivo = inject(FormBuilder);
  private authService = inject(AuthServiceTs);
  private enrutador = inject(Router);

  cargando = false;

  error = '';

  form = this.formularioReactivo.nonNullable.group({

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
      next: (cookie) => {
        this.authService.guardarSesion(cookie as string);
        this.enrutador.navigate(['/list']);
      },
      error: () => {
        this.error =
          'Credenciales incorrectas';
        this.cargando = false;
      }
    });
  }
}
