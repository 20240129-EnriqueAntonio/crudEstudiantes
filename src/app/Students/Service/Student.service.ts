import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Students } from '../models/Students';



@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private apiUrl = 'http://localhost:8080/Api/Students';
  private http = inject(HttpClient);
  listar(): Observable<Students[]> {
    return this.http.get<Students[]>(`${this.apiUrl}/listar`);
  }
  crear(estudiante: Students): Observable<Students> {
    return this.http.post<Students>(`${this.apiUrl}/crear`, estudiante)
  }
  actualizar(id: number, estudiante: Students): Observable<Students> {
    return this.http.put<Students>(`${this.apiUrl}/actualizar/${id}`, estudiante);
  }
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/eliminar/${id}`);
  }

  obtenerPorId(id: number): Observable<Students> {
    return this.listar().pipe(
      map((students) => {
        const student = students.find((item) => item.id === id);
        if (!student) {
          throw new Error('Estudiante no encontrado');
        }

        return student;
      })
    );
  }

}
