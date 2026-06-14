import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'EmployeeLeveAppl';
@ViewChild('EmplyeeForm') EmplyeeForm !: NgForm
  ToValue !: string
  FromValue !: string

  onempsubmit(){
    if(this.EmplyeeForm.invalid){
       return this.EmplyeeForm.control.markAllAsTouched()
    }
    console.log(this.EmplyeeForm.value);
    this.EmplyeeForm.reset()
    

  }
}
