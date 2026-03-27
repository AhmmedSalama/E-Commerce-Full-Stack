import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IUser } from '../model/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getProfile() {
    return this.http.get<{ message: string; data: IUser }>(`${this.apiUrl}users/`);
  }

  // ─── accepts name + optional phones & addresses arrays ───────────────────────
  updateProfile(body: {
    name?: string;
    email?: string;
    phones?: { number: string; isDefault?: boolean }[];
    addresses?: { street: string; city: string; governorate: string; isDefault?: boolean }[];
  }) {
    return this.http.put<{ message: string; data: IUser }>(`${this.apiUrl}users/`, body);
  }

  // ─── backend expects oldPassword not currentPassword ─────────────────────────
  changePassword(body: { oldPassword: string; newPassword: string }) {
    return this.http.patch<{ message: string }>(`${this.apiUrl}users/password`, body);
  }

  deleteAccount() {
    return this.http.delete<{ message: string }>(`${this.apiUrl}users/`);
  }

  getAllUsers() {
    return this.http.get<{ message: string; data: IUser[] }>(`${this.apiUrl}users/all`);
  }

  getAllAdmins() {
    return this.http.get<{ message: string; data: IUser[] }>(`${this.apiUrl}users/admins`);
  }

  getUserById(id: string) {
    return this.http.get<{ message: string; data: IUser }>(`${this.apiUrl}users/${id}`);
  }

  deleteUser(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}users/${id}`);
  }
}
