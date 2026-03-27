import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../core/services/category-service';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css'
})
export class AddCategory implements OnInit {
  form!: FormGroup;
  isEdit = false;
  categoryId = '';
  isLoading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.form = this.fb.group({ name: ['', Validators.required] });
    this.categoryId = this.route.snapshot.params['id'];
    if (this.categoryId) {
      this.isEdit = true;
      this.categoryService.getCategoryById(this.categoryId).subscribe({
        next: (res) => { this.form.patchValue({ name: res.data.name }); this._cdr.detectChanges(); }
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.isLoading = true;
    const request = this.isEdit
      ? this.categoryService.updateCategory(this.categoryId, this.form.value)
      : this.categoryService.addCategory(this.form.value);

    request.subscribe({
      next: () => this.router.navigate(['/dashboard/categories']),
      error: (err) => { this.errorMsg = err.error?.message || 'Something went wrong'; this.isLoading = false; this._cdr.detectChanges(); }
    });
  }
}