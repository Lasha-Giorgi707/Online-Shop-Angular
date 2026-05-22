import { Component, signal } from '@angular/core';
import { Xelsawyo } from '../xelsawyo';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  constructor(
    public service: Xelsawyo,
    public cookie: CookieService,
    public router: Router,
  ) {
    this.showMyData();
  }

  userData = signal<any>({});
  passFormShow: boolean = false;
  userFormShow: boolean = false;

  passwordForm: FormGroup = new FormGroup({
    oldPassword: new FormControl('', Validators.required),
    newPassword: new FormControl('', Validators.required),
  });

  updateUserForm: FormGroup = new FormGroup({
    firstName: new FormControl(),
    lastName: new FormControl(),
    age: new FormControl(),
    address: new FormControl(),
    phone: new FormControl(),
    zipcode: new FormControl(),
    avatar: new FormControl(),
    gender: new FormControl(),
  });

  logOut() {
    this.cookie.delete('user');
    this.router.navigate(['/']);
  }

  showMyData() {
    this.service.getMyData().subscribe((data: any) => {
      console.log(data);
      this.userData.set(data);
      this.updateUserForm.patchValue({
        firstName: data.firstName,
        lastName: data.lastName,
        age: data.age,
        address: data.address,
        phone: data.phone,
        zipcode: data.zipcode,
        avatar: data.avatar,
        gender: data.gender,
      });
    });
  }

  changePassword() {
    this.service.passwordUpdate(this.passwordForm.value).subscribe({
      next: () => {
        alert('წარმატებით შეიცვალა');
      },
      error: (pasuxi: any) => {
        alert(pasuxi.error);
      },
    });
  }
  updateUser() {
    this.service.userUpdate(this.updateUserForm.value).subscribe({
      next: () => {
        alert('წარმატებით შეიცვალა');
      },
      error: (pasuxi: any) => {
        alert(pasuxi.error);
      },
    });
  }


}
