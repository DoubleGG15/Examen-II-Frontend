import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RegisterData {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  edad: number;
  numeroIdentidad: string;
  telefono: string;
  rol: string;
}

export interface LoginData {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = 'http://localhost:5079/api/Auth';
  private readonly http = inject(HttpClient);

  register(data: RegisterData): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  login(data:LoginData):Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

}
