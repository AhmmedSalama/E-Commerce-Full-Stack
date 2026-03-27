import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ISubCategory } from '../model/subcategory.model';

@Injectable({ providedIn: 'root' })
export class SubCategoryService {
  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getSubCategories() {
    return this.http.get<{ message: string; data: ISubCategory[] }>(`${this.apiUrl}sub-categories`);
  }
  getSubCategoryById(id: string) {
    return this.http.get<{ message: string; data: ISubCategory }>(
      `${this.apiUrl}sub-categories/${id}`,
    );
  }
  addSubCategory(body: { name: string; parentCategory: string }) {
    return this.http.post<{ message: string; data: ISubCategory }>(
      `${this.apiUrl}sub-categories`,
      body,
    );
  }
  updateSubCategory(id: string, body: { name?: string; parentCategory?: string }) {
    return this.http.put<{ message: string; data: ISubCategory }>(
      `${this.apiUrl}sub-categories/${id}`,
      body,
    );
  }
  deleteSubCategory(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}sub-categories/${id}`);
  }
}
