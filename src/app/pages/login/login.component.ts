import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  userForm:FormGroup = new FormGroup({
    username: new FormControl("",[Validators.required]),
    password: new FormControl("",[Validators.required])
  })

  router = inject(Router)

  onLogin(){
    const formValue = this.userForm.value
    if(formValue.username == "admin" && formValue.password =="112233") {
      this.router.navigateByUrl("dashboard")
    } else {
      alert('Wrong Credentials')
    }
  }
}
