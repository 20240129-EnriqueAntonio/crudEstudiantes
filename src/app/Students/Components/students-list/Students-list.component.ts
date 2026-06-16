
import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { Students } from '../../models/Students';
import { StudentService } from '../../Service/Student.service';
import { Router, RouterModule } from '@angular/router';
import { StudentDetail } from '../student-detail/Student-detail.component';
import { CommonModule } from '@angular/common';
import { AuthServiceTs } from '../../Service/auth.service';


@Component({
  selector: 'app-students-list',
  imports: [StudentDetail,CommonModule],
  standalone:true,
  templateUrl: './Students-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentsList implements OnInit {

  students = signal<Students[]>([]);
  studentSeleccionado = signal<Students | undefined>(undefined);
     cantidad = signal<number>(0);

  private studentService=inject(StudentService);
  private authService=inject(AuthServiceTs);
  private router=inject(Router);

  ngOnInit():void{
     this.obtenerEstudiantes();
  }

  obtenerEstudiantes(): void {
    this.studentService.listar().subscribe({
      next:(estudiante)=>{

        console.log('Estudiantes listados:', estudiante,);
        this.students.set(Array.isArray(estudiante) ? estudiante : []);
        this.cantidad.set(this.students().length);
      },
      error:(err)=>{
        console.error('Error al obtener estudiantes',err)
      }
    });
  }


  eliminar(id:number){
    //
    const confirmar = confirm('Eliminar estudiante?');
    if(!confirmar)return;
      this.studentService.eliminar(id).subscribe({
        next:()=>{
          this.obtenerEstudiantes();
          if(this.studentSeleccionado()?.id===id){
            this.studentSeleccionado.set(undefined);//no hay estudiante selecionado

          }
        },error:(err)=>{
          console.error('Error al eliminar',err);
        }
      });

  }

    editar(id: number): void {
    this.router.navigate(['/editar',id])
  }

   detalle(student: Students): void {
  this.studentSeleccionado.set(student);
}

  crear(): void {
    this.router.navigate(['/crear']);
  }

   Salir() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['']);
      },
      error: (err) => {
        console.error('Error al cerrar sesión', err);
      }
    });
  }

}
