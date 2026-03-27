import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FaqService } from '../../core/services/faq-service';

@Component({
  selector: 'app-add-faq',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-faq.html',
  styleUrl: './add-faq.css'
})
export class AddFaq implements OnInit {
  form!: FormGroup;
  isEdit = false;
  faqId = '';
  isLoading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private faqService: FaqService,
    private router: Router,
    private route: ActivatedRoute,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      question: ['', Validators.required],
      answer:   ['', Validators.required],
    });
    this.faqId = this.route.snapshot.params['id'];
    if (this.faqId) this.isEdit = true;
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.isLoading = true;
    const request = this.isEdit
      ? this.faqService.answerFAQ(this.faqId, this.form.value)
      : this.faqService.addFAQ(this.form.value);

    request.subscribe({
      next: () => this.router.navigate(['/dashboard/faqs']),
      error: (err: any) => { this.errorMsg = err.error?.message || 'Something went wrong'; this.isLoading = false; this._cdr.detectChanges(); }
    });
  }
}