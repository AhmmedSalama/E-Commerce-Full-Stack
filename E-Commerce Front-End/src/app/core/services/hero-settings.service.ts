import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IHeroSettings } from '../model/hero-settings.model';

@Injectable({ providedIn: 'root' })
export class HeroSettingsService {
  private apiUrl = environment.apiURL;
  constructor(private http: HttpClient) {}
  getHeroSettings() { return this.http.get<{ message: string; data: IHeroSettings }>(`${this.apiUrl}hero-settings`); }
  updateHeroSettings(body: Partial<IHeroSettings>) { return this.http.put<{ message: string; data: IHeroSettings }>(`${this.apiUrl}hero-settings`, body); }
}
