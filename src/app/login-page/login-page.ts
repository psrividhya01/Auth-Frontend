import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import { LoginRequest } from '../Model/LoginRequest';
import { AuthResponse } from '../Model/AuthResponse';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  email:string="";
  password:string="";

  constructor(private authService:AuthService, private router:Router){}

  login(): void {

    const loginData: LoginRequest = {
      email: this.email,
      password: this.password
    };

    this.authService.login(loginData)
      .subscribe({
        next:(response:AuthResponse)=>{

          localStorage.setItem("token",response.token);
          localStorage.setItem("role",response.role);
 
          console.log("Login success",response);
 this.router.navigate(['/dashboard']);
        },
        error:(err)=>{
          console.log("Login failed",err);
        }
      });

  }

}