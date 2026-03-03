import { Component } from '@angular/core';
import { Authservice } from '../../../services/authservice';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  email: string = '';
  password: string ='';

  constructor(private authService: Authservice, private router: Router) {}

  onLogin(){
    this.authService.login(this.email, this.password).subscribe({
      next:(res:any)=>{
        console.log(res);
        //save Jwt tokens
        localStorage.setItem('token', res.token);
        console.log(res.token);
        console.log(res.accessToken);

        //navigate to dashboard
        this.router.navigate(['/app/dashboard']);
      }, 
      error:(err: any)=>{
        console.log(err);
        alert('Invalid Credientials');


      }
    }
    )
  }

  }
