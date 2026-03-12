import { Component } from '@angular/core';
import { AuthService } from '../services/auth';


@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
message:string="";

  constructor(private authService:AuthService){}

  loadCustomerDashboard(){

    this.authService.getCustomerDashboard()
    .subscribe({
      next:(res:string)=>{
        this.message=res;
      },
      error:(err)=>{
        console.log(err);
      }
    });

  }

  loadAdminDashboard(){

    this.authService.getAdminDashboard()
    .subscribe({
      next:(res:string)=>{
        this.message=res;
      },
      error:(err)=>{
        console.log(err);
      }
    });

  }
}
