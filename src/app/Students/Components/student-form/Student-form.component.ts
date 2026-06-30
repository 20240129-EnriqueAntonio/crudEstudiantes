import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentService } from '../../Service/Student.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Students } from '../../models/Students';
import { PhotoService } from '../../Service/Photo.service';
import { ChangeDetectorRef } from '@angular/core';
import { StudentPhoto } from '../../models/StudentPhoto';
import { routes } from '../../../app.routes';


@Component({
  selector: 'app-student-form',
  imports: [CommonModule,
    ReactiveFormsModule],

  standalone: true,
  templateUrl: './Student-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentFormComponent implements OnInit {


  private formularioReactivo = inject(FormBuilder);
  private studentService = inject(StudentService);
  private photoService = inject(PhotoService);
  private enrutador = inject(Router);
  private rutaActual = inject(ActivatedRoute)
  private detectorCambios = inject(ChangeDetectorRef);


  private readonly tamanoMaximoImagen = 2 * 1024 * 1024
  editando = false;
  estudianteId?: number;
  previewUrl?: string;
  archivoSelecionado?: File;

  error: string = '';






  formulario = this.formularioReactivo.nonNullable.group({
    nombre: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    edad: [0, [Validators.required, Validators.min(1)]],
    carrera: ['', Validators.required],
    grado: ['', Validators.required],
    grupo: ['', Validators.required]
  });



  ngOnInit(): void {
    this.inicializarModoEdicion();
  }

  volver(): void {
    this.irAListado();
  }

  irAListado(): void {
    this.enrutador.navigate(['/list'])
  }

  inicializarModoEdicion(): void {
    const id = this.rutaActual.snapshot.paramMap.get('id');
    if (!id) {
      return
    }
    this.editando = true;
    this.estudianteId = Number(id);
    this.cargarEstudiante(this.estudianteId)
  }


  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const estudiante = this.formulario.getRawValue();
    if (this.editando && this.estudianteId) {
      this.actualizarEstudiante(estudiante);
      return;
    }
    this.crearEstudiante(estudiante);
  }

  cargarEstudiante(id: number) {
    this.studentService.obtenerPorId(id).subscribe({
      next: (students) => {
        this.formulario.patchValue(students);
        this.photoService.obtenerFoto(id).subscribe((foto: Blob) => {
          this.previewUrl = URL.createObjectURL(foto);
          this.detectorCambios.detectChanges();
        });
      },
      error: (err) => {
        console.error(err)
      }
    });
  }






  actualizarEstudiante(estudiante: Students): void {
    this.studentService.actualizar(this.estudianteId!, estudiante).subscribe(
      {
        next: () => {
          if (this.archivoSelecionado) {
            this.subirFoto(this.estudianteId!);
            return
          }
          this.irAListado(); //al finalizar llega hasta
        },
        error: (err) => {
          console.error(err);
        }
      }
    );
  }


  crearEstudiante(estudiante: Students): void {
    this.studentService.crear(estudiante)
      .subscribe({
        next: (studentCreado) => {
          if (this.archivoSelecionado) {

            this.subirFoto(studentCreado.id!);
            return;
          }
          this.irAListado();
        },
        error: (err) => {
          console.error(err);
          this.error = err.error;
          this.detectorCambios.detectChanges();
        }
      });
  }

  subirFoto(id: number): void {

    this.photoService.subirFoto(id, this.archivoSelecionado!)
      .subscribe({

        next: () => {
          this.irAListado();
        },
        error: (err) => {
          console.error('Error al subir foto', err);
        }
      });
  }



  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    this.archivoSelecionado = input.files[0];
    if (this.archivoSelecionado.size > this.tamanoMaximoImagen) {
      this.error = 'la imagen es demasiado grande intenta con otra imagen';
      this.detectorCambios.detectChanges();
      return;
    }
    this.error = '';
    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result as string;
      this.detectorCambios.detectChanges();
    };
    reader.readAsDataURL(this.archivoSelecionado);
  }
}
