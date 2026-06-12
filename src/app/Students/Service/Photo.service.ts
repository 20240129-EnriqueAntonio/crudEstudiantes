import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { StudentPhoto } from '../models/StudentPhoto';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private apiUrl ='http://localhost:8080/Api/Students/fotos';

   private http=inject(HttpClient);



subirFoto(estudianteId:number,file:File){
  const formData = new FormData();
  formData.append('file',file); //AGREGAMOS EL ARCHIVO AL FORMULARIO

  return this.http.post(`${this.apiUrl}/${estudianteId}`,formData)
}


  obtenerFoto(estudianteid:number){
  return this.http.get<Blob>(
    `${this.apiUrl}/${estudianteid}`,
    {
      responseType: 'blob' as 'json'
      //la respuesta no es json es Blob
      // engañamos al tipado
    }
  );
}
}


