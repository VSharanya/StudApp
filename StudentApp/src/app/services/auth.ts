import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  api = 'http://localhost:5154/api/auth';

  constructor(private http: HttpClient) {}

  register(data: any) {
  return this.http.post(`${this.api}/register`, data, {responseType: 'text'});
}

  login(data: any) {
    return this.http.post<any>(`${this.api}/login`, data);
  }
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
