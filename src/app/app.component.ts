import { Component } from '@angular/core';
import { students } from './model/pipe';
import { Istudent } from './const/pipe.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'This is a simple Angular application demonstrating the use of pipes for data transformation.';

  studentsArr: Istudent[]= students
}
