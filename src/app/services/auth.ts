import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest } from '../Model/LoginRequest';
import { AuthResponse } from '../Model/AuthResponse';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = "https://localhost:7092/api/auth";

  constructor(private http: HttpClient) {}

  login(data: LoginRequest): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      data
    );

  }

  getCustomerDashboard(): Observable<string> {

    return this.http.get(
      `${this.apiUrl}/customer-dashboard`,
      { responseType: 'text' }
    );

  }

  getAdminDashboard(): Observable<string> {

    return this.http.get(
      `${this.apiUrl}/admin-dashboard`,
      { responseType: 'text' }
    );

  }

}