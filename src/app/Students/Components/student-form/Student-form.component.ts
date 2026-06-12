import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentService } from '../../Service/Student.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Students } from '../../models/Students';
import { PhotoService } from '../../Service/Photo.service';
import {ChangeDetectorRef} from '@angular/core';
import { StudentPhoto } from '../../models/StudentPhoto';
import { fileURLToPath } from 'node:url';

@Component({
  selector: 'app-student-form',
  imports: [  CommonModule,
    ReactiveFormsModule],

  standalone:true,
  templateUrl: './Student-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentForm  implements OnInit{
  // injeccion de dependencias

    private fb =inject(FormBuilder);
    private studentService=inject(StudentService);
    private photoService = inject(PhotoService);
    private router =inject(Router);
    private route= inject(ActivatedRoute)
    private cdr = inject(ChangeDetectorRef);

    //  creacion de variables//
    editando =false;
    studentId?:number ;
    previewUrl?: string;
    selectedFile?: File;
error: string ='';
volver() {
   this.router.navigate(['/list']);
}




// Aqui creamos el formulario reactivo
//NonNullable es para evitar que los valores
//  sean null y asi evitar errores de tipo
  form=this.fb.nonNullable.group({
    nombre :['',Validators.required],
    correo: ['',[Validators.required,Validators.email]],
    edad :[0,[Validators.required,Validators.min(1)]],
    carrera :['',Validators.required],
    grado :['',Validators.required],
    grupo :['',Validators.required]
  });



// metodo que se ejecuta solo al iniciar el componente
  ngOnInit():void{

  // creamos una variable que contiene el id actual de la ruta
   const id=this.route.snapshot.paramMap.get('id');
  //  this.route la ruta actual
// snapshot es una instantanea de la ruta actual
// paramMap es un mapa de los parametros de la ruta
   if(id){
    this.editando=true;
    this.studentId=Number(id);
    this.cargarEstudiante(this.studentId);
   }
  }


  cargarEstudiante(id:number){
  this.studentService.obtenerPorId(id).subscribe({
    next:(students)=>{
     this.form.patchValue(students);
     this.photoService.obtenerFoto(id).subscribe((foto: Blob) => {
       this.previewUrl = URL.createObjectURL(foto);
      //  aqqui comvertirmos el blob en una url para mostrar la imagen
       this.cdr.detectChanges();
      //  angular actualiza la vista cuando detecta cambios en los datos, pero como estamos
      //  usando OnPush, tenemos que decirle
      //  manualmente que detecte los cambios despues de actualizar la previewUrl

            });},
    error:(err)=>{
      console.error(err)
    }
  });
}



guardar():void{
  if(this.form.invalid){
    this.form.markAllAsTouched();
    return; //si tiene errores detiene el metodo *formulario invalido
  }

  const estudiante =this.form.getRawValue();
  if(this.editando && this.studentId){
    this.actualizarEstudiante(estudiante);
    return;
  }
  this.crearEstudiante(estudiante);
}



actualizarEstudiante(estudiante:Students):void{
  this.studentService.actualizar(this.studentId!,estudiante).subscribe(
    {
      next:()=>{
        if(this.selectedFile){
          this.subirFoto(this.studentId!);
          return
        }
        this.router.navigate(['/list']); //al finalizar llega hasta
      },
      error:(err)=>{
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

        this.router.navigate(['/list']);
      },

      error: (err) => {

        console.error(err);

        this.error = err.error;

        this.cdr.detectChanges();
      }
    });
}

subirFoto(id: number): void {

  this.photoService.subirFoto(id, this.selectedFile!)
    .subscribe({

      next: () => {
        this.router.navigate(['/list']);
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
 if(this.selectedFile.size>2*1024*1024){
  this.error='la imagen es demasiado grande intenta con otra imagen';
  this.cdr.detectChanges();
  return;
 }
 this.error='';
// preview
  const reader = new FileReader();
 reader.onload = () => {
     this.previewUrl = reader.result as string;
    this.cdr.detectChanges();
};
 reader.readAsDataURL(this.selectedFile);
}

}
