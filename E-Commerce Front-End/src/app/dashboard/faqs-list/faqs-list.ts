import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FaqService } from '../../core/services/faq-service';
import { IFAQ } from '../../core/model/faq.model';
import { filter } from 'rxjs';

@Component({
  selector: 'app-faqs-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './faqs-list.html',
  styleUrl: './faqs-list.css'
})
export class FaqsList implements OnInit {
  faqs: IFAQ[] = [];
  isLoading = true;
  answeringId: string | null = null;
  answerText = '';

  constructor(private faqService: FaqService, private router: Router, private _cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadFaqs();
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.loadFaqs());
  }

  loadFaqs() {
    this.isLoading = true;
    this.faqService.getAllFAQs().subscribe({
      next: (res) => { this.faqs = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  startAnswer(faq: IFAQ) {
    this.answeringId = faq._id;
    this.answerText = faq.answer || '';
    this._cdr.detectChanges();
  }

  submitAnswer(id: string) {
    this.faqService.answerFAQ(id, { answer: this.answerText, isPublished: true }).subscribe({
      next: (res) => {
        const idx = this.faqs.findIndex(f => f._id === id);
        if (idx !== -1) this.faqs[idx] = res.data;
        this.answeringId = null;
        this.faqs = [...this.faqs];
        this._cdr.detectChanges();
      }
    });
  }

  deleteFAQ(id: string) {
    if (!confirm('Are you sure?')) return;
    this.faqService.deleteFAQ(id).subscribe({
      next: () => { this.faqs = this.faqs.filter(f => f._id !== id); this._cdr.detectChanges(); }
    });
  }
}
