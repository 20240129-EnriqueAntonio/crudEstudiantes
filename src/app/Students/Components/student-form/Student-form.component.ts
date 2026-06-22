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
import { fileURLToPath } from 'node:url';

@Component({
  selector: 'app-student-form',
  imports: [CommonModule,
    ReactiveFormsModule],

  standalone: true,
  templateUrl: './Student-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentForm implements OnInit {


  private formularioReactivo = inject(FormBuilder);
  private studentService = inject(StudentService);
  private photoService = inject(PhotoService);
  private enrutador = inject(Router);
  private rutaActual = inject(ActivatedRoute)
  private detectorCambios = inject(ChangeDetectorRef);


  editando = false;
  studentId?: number;
  previewUrl?: string;
  selectedFile?: File;

  error: string = '';
  volver() {
    this.enrutador.navigate(['/list']);
  }





  formulario = this.formularioReactivo.nonNullable.group({
    nombre: ['', Validators.required],
    correo: ['', [Validators.required, Validators.email]],
    edad: [0, [Validators.required, Validators.min(1)]],
    carrera: ['', Validators.required],
    grado: ['', Validators.required],
    grupo: ['', Validators.required]
  });



  ngOnInit(): void {
    const id = this.rutaActual.snapshot.paramMap.get('id')
    if (id) {
      this.editando = true;
      this.studentId = Number(id);
      this.cargarEstudiante(this.studentId);
    }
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



  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const estudiante = this.formulario.getRawValue();
    if (this.editando && this.studentId) {
      this.actualizarEstudiante(estudiante);
      return;
    }
    this.crearEstudiante(estudiante);
  }



  actualizarEstudiante(estudiante: Students): void {
    this.studentService.actualizar(this.studentId!, estudiante).subscribe(
      {
        next: () => {
          if (this.selectedFile) {
            this.subirFoto(this.studentId!);
            return
          }
          this.enrutador.navigate(['/list']); //al finalizar llega hasta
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
          if (this.selectedFile) {

            this.subirFoto(studentCreado.id!);
            return;
          }
          this.enrutador.navigate(['/list']);
        },
        error: (err) => {
          console.error(err);
          this.error = err.error;
          this.detectorCambios.detectChanges();
        }
      });
  }

  subirFoto(id: number): void {

    this.photoService.subirFoto(id, this.selectedFile!)
      .subscribe({

        next: () => {
          this.enrutador.navigate(['/list']);
        },
        error: (err) => {
          console.error('Error al subir foto', err);
        }
      });
  }



  onFileSelected(event: Event): void {
    // es el elemento que disparo el evento
    // as esto es un input html
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    this.selectedFile = input.files[0];
    if (this.selectedFile.size > 2 * 1024 * 1024) {
      this.error = 'la imagen es demasiado grande intenta con otra imagen';
      this.detectorCambios.detectChanges();
      return;
    }
    this.error = '';
    // preview
    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result as string;
      this.detectorCambios.detectChanges();
    };
    reader.readAsDataURL(this.selectedFile);
  }
}
