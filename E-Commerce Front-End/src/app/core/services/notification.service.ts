import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface INotification {
  _id: string;
  type: 'low_stock' | 'out_of_stock';
  product: { _id: string; title: string; stock: number };
  message: string;
  isRead: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private apiUrl = environment.apiURL;
  constructor(private http: HttpClient) {}
  getNotifications() {
    return this.http.get<{ message: string; data: INotification[] }>(`${this.apiUrl}notifications`);
  }
  markOneRead(id: string) {
    return this.http.patch(`${this.apiUrl}notifications/${id}/read`, {});
  }
  deleteNotification(id: string) {
    return this.http.delete(`${this.apiUrl}notifications/${id}`);
  }
}
