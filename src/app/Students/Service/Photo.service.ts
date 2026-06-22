import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { StudentPhoto } from '../models/StudentPhoto';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private apiUrl = 'http://localhost:8080/Api/Students/fotos';

  private http = inject(HttpClient);



  subirFoto(estudianteId: number, file: File) {
    const datosFormulario = new FormData();
    datosFormulario.append('file', file);
    return this.http.post(`${this.apiUrl}/${estudianteId}`, datosFormulario)
  }


  obtenerFoto(estudianteid: number) {
    return this.http.get<Blob>(
      `${this.apiUrl}/${estudianteid}`,
      {
        responseType: 'blob' as 'json'

      }
    );
  }
}


