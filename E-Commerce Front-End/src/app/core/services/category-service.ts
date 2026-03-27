import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ICategory } from '../model/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getCategories() {
    return this.http.get<{ message: string; data: ICategory[] }>(`${this.apiUrl}categories`);
  }
  getCategoryById(id: string) {
    return this.http.get<{ message: string; data: ICategory }>(`${this.apiUrl}categories/${id}`);
  }
  addCategory(body: { name: string }) {
    return this.http.post<{ message: string; data: ICategory }>(`${this.apiUrl}categories`, body);
  }
  updateCategory(id: string, body: { name: string }) {
    return this.http.put<{ message: string; data: ICategory }>(
      `${this.apiUrl}categories/${id}`,
      body,
    );
  }
  deleteCategory(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}categories/${id}`);
  }
}
