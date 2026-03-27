import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IFAQ } from '../model/faq.model';

@Injectable({ providedIn: 'root' })
export class FaqService {
  private apiUrl = environment.apiURL;
  constructor(private http: HttpClient) {}

  getFAQs() {
    return this.http.get<{ message: string; data: IFAQ[] }>(`${this.apiUrl}faqs`);
  }
  getAllFAQs() {
    return this.http.get<{ message: string; data: IFAQ[] }>(`${this.apiUrl}faqs/all`);
  }
  askQuestion(body: { question: string }) {
    return this.http.post<{ message: string; data: IFAQ }>(`${this.apiUrl}faqs/ask`, body);
  }
  addFAQ(body: { question: string; answer: string }) {
    return this.http.post<{ message: string; data: IFAQ }>(`${this.apiUrl}faqs`, body);
  }
  answerFAQ(id: string, body: { answer: string; isPublished?: boolean }) {
    return this.http.put<{ message: string; data: IFAQ }>(`${this.apiUrl}faqs/${id}/answer`, body);
  }
  deleteFAQ(id: string) {
    return this.http.delete<{ message: string }>(`${this.apiUrl}faqs/${id}`);
  }
}
