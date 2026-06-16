import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, signal, effect, SimpleChanges, Input } from '@angular/core';
import { Students } from '../../models/Students';
import { PhotoService } from '../../Service/Photo.service';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './Student-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDetail {




  fotoUrl: string = '';
  //
  @Input() student?: Students;  // recibimos un students de parte del componente padre

  ngOnChanges(changes: SimpleChanges): void {
    if (this.student?.id) {
      this.fotoUrl = `http://localhost:8080/Api/Students/fotos/${this.student.id}`;
    } else {
      this.fotoUrl = '';
    }
  }
}

