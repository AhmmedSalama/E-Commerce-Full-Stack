import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IProduct } from '../model/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getProducts(filters?: { category?: string; subCategory?: string; minPrice?: number; maxPrice?: number; search?: string; sort?: string; }) {
    let params = new HttpParams();
    if (filters) Object.entries(filters).forEach(([k, v]) => { if (v !== undefined && v !== '') params = params.set(k, v); });
    return this.http.get<{ message: string; data: IProduct[] }>(`${this.apiUrl}products`, { params });
  }

  getProduct(slug: string) {
    return this.http.get<{ message: string; data: IProduct }>(`${this.apiUrl}products/${slug}`);
  }

  // ✅ جديد - بيجيب الـ product بالـ id عشان الـ edit
  getProductById(id: string) {
    return this.http.get<{ message: string; data: IProduct }>(`${this.apiUrl}products/id/${id}`);
  }

  createProduct(formData: FormData) {
    return this.http.post<{ message: string; data: IProduct }>(`${this.apiUrl}products`, formData);
  }

  updateProduct(id: string, formData: FormData) {
    return this.http.put<{ message: string; data: IProduct }>(`${this.apiUrl}products/${id}`, formData);
  }

  deleteProduct(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}products/${id}`);
  }
}