import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Authservice {
  private baseUrl = 'http://localhost:8080/api/auth';
  constructor(private http: HttpClient) {}

    login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, {
      email,
      password
    });
  }

  register(name: string, email: string, password: string) {
  return this.http.post(`${this.baseUrl}/register`, {
    name,
    email,
    password
  });
}
  
}
