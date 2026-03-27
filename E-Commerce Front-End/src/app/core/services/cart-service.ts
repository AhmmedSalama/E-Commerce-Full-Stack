import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ICart } from '../model/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getCart() {
    return this.http.get<{ message: string; data: ICart }>(`${this.apiUrl}cart`);
  }
  addToCart(body: { productId: string; quantity: number }) {
    return this.http.post<{ message: string; data: ICart }>(`${this.apiUrl}cart`, body);
  }
  updateQuantity(productId: string, body: { quantity: number }) {
    return this.http.put<{ message: string; data: ICart }>(`${this.apiUrl}cart/${productId}`, body);
  }
  acceptChangedPrice(productId: string) {
    return this.http.patch<{ message: string; data: ICart }>(
      `${this.apiUrl}cart/${productId}/price`,
      {},
    );
  }
  removeFromCart(productId: string) {
    return this.http.delete<{ message: string; data: ICart }>(`${this.apiUrl}cart/${productId}`);
  }
  clearCart() {
    return this.http.delete<{ message: string }>(`${this.apiUrl}cart/clear`);
  }
}
