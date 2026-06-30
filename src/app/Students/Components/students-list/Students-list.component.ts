
import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Students } from '../../models/Students';
import { StudentService } from '../../Service/Student.service';
import { Router, RouterModule } from '@angular/router';
import { StudentDetail } from '../student-detail/Student-detail.component';
import { CommonModule } from '@angular/common';
import { AuthServiceTs } from '../../Service/auth.service';


@Component({
  selector: 'app-students-list',
  imports: [StudentDetail, CommonModule],
  standalone: true,
  templateUrl: './Students-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentsListComponent implements OnInit {

  private authService = inject(AuthServiceTs);
  private enrutador = inject(Router);
  private studentService = inject(StudentService);

  estudiantes = signal<Students[]>([]);
  estudianteSeleccionado = signal<Students | undefined>(undefined);


  cantidad = computed(() => this.estudiantes().length);



  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  cargarEstudiantes(): void {
    this.studentService.listar().subscribe({
      next: (estudiantes) => {
        this.estudiantes.set(Array.isArray(estudiantes) ? estudiantes : []);
      },
      error: (err) => {
        console.error('Error al obtener estudiantes', err)
      }
    });
  }


  eliminar(id: number) {

    const confirmar = confirm('Eliminar estudiante?');
    if (!confirmar) return;
    this.studentService.eliminar(id).subscribe({
      next: () => {
        this.cargarEstudiantes();
        if (this.estudianteSeleccionado()?.id === id) {
          this.estudianteSeleccionado.set(undefined);

        }
      }, error: (err) => {
        console.error('Error al eliminar', err);
      }
    });

  }

  editar(id: number): void {
    this.enrutador.navigate(['/editar', id])
  }

  detalle(estudiante: Students): void {
    this.estudianteSeleccionado.set(estudiante);
  }

  crear(): void {
    this.enrutador.navigate(['/crear']);
  }

  cerrarSesion() {
    this.authService.logout().subscribe({
      next: () => {
        this.enrutador.navigate(['']);
      },
      error: (err) => {
        console.error('Error al cerrar sesión', err);
      }
    });
  }

}
