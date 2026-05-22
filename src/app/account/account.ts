import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Xelsawyo } from '../xelsawyo';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account',
  imports: [ReactiveFormsModule],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class Account {
  constructor(public service: Xelsawyo, public cookie: CookieService, public router: Router) {}   //dependency injection

  formInfo: FormGroup = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    age: new FormControl('', Validators.required),
    email: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    phone: new FormControl('+995', Validators.required),
    zipcode: new FormControl('', Validators.required),
    avatar: new FormControl('', Validators.required),
    gender: new FormControl('', Validators.required),
  });

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });


  @ViewChild("loginSMS") loginSMS!: ElementRef

  register() {
    this.service.signup(this.formInfo.value).subscribe({
      next: (data: any) => {
        this.cookie.set("user", data.access_token)
         this.loginSMS.nativeElement.innerText = "ავტორიზაცია წარმატებულია"
         this.loginSMS.nativeElement.style.color = "darkgreen"
         setTimeout(() => {
          this.router.navigate(["/profile"])
         }, 1500);
      },
      error: (cudiData: any) => {
         document.getElementById("errorman")!.innerText = cudiData.error.error
          document.getElementById("errorman")!.style.color = "darkred"
      },
    });
    
  }


  login() {
     this.service.signin(this.loginForm.value).subscribe({
      next: (data: any) => {
        this.cookie.set("user", data.access_token)
         this.loginSMS.nativeElement.innerText = "ავტორიზაცია წარმატებულია"
         this.loginSMS.nativeElement.style.color = "darkgreen"
         setTimeout(() => {
          this.router.navigate(["/profile"])
         }, 1500);
      },
      error: (cudiData: any) => {
         this.loginSMS.nativeElement.innerText = cudiData.error.error
          this.loginSMS.nativeElement.style.color = "darkred"
      },
    });
    
  }
}
