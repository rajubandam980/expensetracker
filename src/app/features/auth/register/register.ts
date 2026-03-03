import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Authservice } from '../../../services/authservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule,RouterModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  name: string = '';
  email: string = '';
  password: string = '';

    constructor(private authService: Authservice,
              private router: Router) {}

      onRegister(){
        this.authService.register(this.name, this.email, this.password).subscribe({
          next:(res:any) => {
            console.log(res);
            alert('Registration Successful! Please Login.');
            this.router.navigate(['/login']);

          },
          error:(err:any) =>{
            console.log(err);
            alert('Registration Failed. Please Try Again.');
          }
        })
      }

  //       goToLogin() {
  //   this.router.navigate(['/login']);
  // }

}
