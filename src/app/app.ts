import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentsListComponent } from "./Students/Components/students-list/Students-list.component";
import { StudentDetail } from "./Students/Components/student-detail/Student-detail.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Front');
}
