import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthServiceTs } from '../../../Service/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  standalone: true,
})
export class RegisterComponent {

  private formularioReactivo = inject(FormBuilder);
  private authService = inject(AuthServiceTs);
  private enrutador = inject(Router);

  cargando = false;
  error = '';
  exito = false;

  form = this.formularioReactivo.nonNullable.group({
    nombre: [
      '',
      Validators.required
    ],
    correo: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6)
      ]
    ]
  });

  registrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cargando = true;
    this.error = '';
    const {
      nombre,
      correo,
      password
    } = this.form.getRawValue();
    this.authService.register(
      correo,
      password,
      nombre
    ).subscribe({
      next: () => {
        this.cargando = false;
        this.exito = true;
        this.enrutador.navigate(['/']);
      },
      error: (err) => {
        this.error =
          err.error || 'Error al registrar la cuenta';
        this.cargando = false;
      }
    });
  }
}
