import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, SimpleChanges, Input } from '@angular/core';
import { Students } from '../../models/Students';


@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './Student-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentDetail {

  private readonly API_FOTOS =
    'http://localhost:8080/Api/Students/fotos';


  fotoUrl: string = '';

  @Input() estudiante?: Students;
  ngOnChanges(changes: SimpleChanges): void {

    if (this.estudiante?.id) {
      this.fotoUrl = `${this.API_FOTOS}/${this.estudiante.id}`;
    } else {
      this.fotoUrl = '';
    }
  }
}

