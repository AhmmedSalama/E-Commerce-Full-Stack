import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ISiteSettings } from '../model/site-settings.model';

@Injectable({ providedIn: 'root' })
export class SiteSettingsService {
  private apiUrl = environment.apiURL;
  constructor(private http: HttpClient) {}
  getSettings() {
    return this.http.get<{ message: string; data: ISiteSettings }>(`${this.apiUrl}site-settings`);
  }
  updateSettings(formData: FormData) {
    return this.http.put<{ message: string; data: ISiteSettings }>(
      `${this.apiUrl}site-settings`,
      formData,
    );
  }
}
