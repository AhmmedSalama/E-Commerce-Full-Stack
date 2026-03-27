import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DecodedToken } from '../model/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient, private router: Router) {}

  // ─── Register ───────────────────────────────────────────────────────────────
  register(body: { name: string; email: string; password: string }) {
    return this.http.post<{ message: string; data: { token: string } }>(
      `${this.apiUrl}users/register`, body
    ).pipe(
      tap(res => this.saveToken(res.data.token))
    );
  }

  // ─── Login ───────────────────────────────────────────────────────────────────
  login(body: { email: string; password: string }) {
    return this.http.post<{ message: string; data: { token: string } }>(
      `${this.apiUrl}users/login`, body
    ).pipe(
      tap(res => this.saveToken(res.data.token))
    );
  }

  // ─── Add Admin ───────────────────────────────────────────────────────────────
  addAdmin(body: { name: string; email: string; password: string }) {
    return this.http.post<{ message: string; data: { token: string } }>(
      `${this.apiUrl}users/add-admin`, body
    );
  }

  // ─── Token ───────────────────────────────────────────────────────────────────
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getDecodedToken(): DecodedToken | null {
    const token = this.getToken();
    if (!token) return null;
    return jwtDecode<DecodedToken>(token);
  }

  // ─── Auth Status ─────────────────────────────────────────────────────────────
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.getDecodedToken()?.role === 'admin';
  }

  isUser(): boolean {
    return this.getDecodedToken()?.role === 'user';
  }

  // ─── Logout ──────────────────────────────────────────────────────────────────
  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}