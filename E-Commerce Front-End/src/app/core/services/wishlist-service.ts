import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IWishlist } from '../model/wishlist.model';


@Injectable({ providedIn: 'root' })
export class WishlistService {
  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getWishlist() { return this.http.get<{ message: string; data: IWishlist }>(`${this.apiUrl}wishlist`); }
  addToWishlist(productId: string) { return this.http.post<{ message: string; data: IWishlist }>(`${this.apiUrl}wishlist`, { productId }); }
  moveToCart(productId: string) { return this.http.post<{ message: string }>(`${this.apiUrl}wishlist/${productId}/move-to-cart`, {}); }
  removeFromWishlist(productId: string) { return this.http.delete<{ message: string; data: IWishlist }>(`${this.apiUrl}wishlist/${productId}`); }
  clearWishlist() { return this.http.delete<{ message: string }>(`${this.apiUrl}wishlist/clear`); }
}