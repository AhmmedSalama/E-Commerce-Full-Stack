import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IOrder, OrderStatus } from '../model/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = environment.apiURL;
  constructor(private http: HttpClient) {}

  getMyOrders() {
    return this.http.get<{ message: string; data: IOrder[] }>(`${this.apiUrl}orders/my`);
  }
  getAllOrders() {
    return this.http.get<{ message: string; data: IOrder[] }>(`${this.apiUrl}orders`);
  }
  createOrder(body: {
    shippingAddress: { street: string; city: string; governorate: string };
    phone: string;
  }) {
    return this.http.post<{ message: string; data: IOrder }>(`${this.apiUrl}orders`, body);
  }

  // ─── products array اختياري ───────────────────────────────────────────────
  updateMyOrder(
    id: string,
    body: {
      shippingAddress?: { street: string; city: string; governorate: string };
      phone?: string;
      products?: { product: string; quantity: number }[];
    },
  ) {
    return this.http.patch<{ message: string; data: IOrder }>(
      `${this.apiUrl}orders/${id}/me`,
      body,
    );
  }

  updateStatus(id: string, status: OrderStatus) {
    return this.http.patch<{ message: string; data: IOrder }>(`${this.apiUrl}orders/${id}/status`, {
      status,
    });
  }
  cancelOrder(id: string) {
    return this.http.patch<{ message: string; data: IOrder }>(
      `${this.apiUrl}orders/${id}/cancel`,
      {},
    );
  }
  deleteOrder(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}orders/${id}`);
  }
  deleteMyOrder(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}orders/${id}/me`);
  }
}
