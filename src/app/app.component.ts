import { Component } from '@angular/core';
import { students } from './model/pipe';
import { Istudent } from './const/pipe.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'basic-pipe';

  studentsArr: Istudent[]= students
}
