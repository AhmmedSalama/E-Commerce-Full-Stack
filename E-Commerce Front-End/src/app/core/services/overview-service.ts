import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IOverview } from '../model/overview.model';

@Injectable({ providedIn: 'root' })
export class OverviewService {
  private apiUrl = environment.apiURL;
  constructor(private http: HttpClient) {}

  getOverviews() {
    return this.http.get<{ message: string; data: IOverview[] }>(`${this.apiUrl}overviews`);
  }
  getProductOverviews(productId: string) {
    return this.http.get<{ message: string; data: IOverview[] }>(
      `${this.apiUrl}overviews/product/${productId}`,
    );
  }
  getAllOverviews() {
    return this.http.get<{ message: string; data: IOverview[] }>(`${this.apiUrl}overviews/all`);
  }
  addOverview(body: { message: string; rating?: number; productId: string }) {
    return this.http.post<{ message: string; data: IOverview }>(`${this.apiUrl}overviews`, body);
  }
  approveOverview(id: string, isApproved: boolean) {
    return this.http.patch<{ message: string; data: IOverview }>(
      `${this.apiUrl}overviews/${id}/approve`,
      { isApproved },
    );
  }
  deleteOverview(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}overviews/${id}`);
  }
}
