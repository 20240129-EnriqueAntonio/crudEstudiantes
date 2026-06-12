import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, SimpleChanges } from '@angular/core';
import { Students } from '../../models/Students';

@Component({
  selector: 'app-student-detail',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './Student-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDetail {


  fotoUrl:string='';
  //
    @Input() student?: Students;  // recibimos un students de parte del componente padre

  ngOnChanges(changes: SimpleChanges): void {
    if(this.student?.id){
      this.fotoUrl = `/Api/Students/fotos/${this.student.id}`;
      // obtenemos el url  de la imagen con el id del student
    }
  }
}
