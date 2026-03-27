import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SubCategoryService } from '../../core/services/subcategory-service';
import { CategoryService } from '../../core/services/category-service';
import { ICategory } from '../../core/model/category.model';

@Component({
  selector: 'app-add-sub-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-sub-category.html',
  styleUrl: './add-sub-category.css'
})
export class AddSubCategory implements OnInit {
  form!: FormGroup;
  categories: ICategory[] = [];
  isEdit = false;
  subCategoryId = '';
  isLoading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private subCategoryService: SubCategoryService,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name:           ['', Validators.required],
      parentCategory: ['', Validators.required]
    });

    this.categoryService.getCategories().subscribe(res => this.categories = res.data);

    this.subCategoryId = this.route.snapshot.params['id'];
    if (this.subCategoryId) {
      this.isEdit = true;
      this.subCategoryService.getSubCategoryById(this.subCategoryId).subscribe({
        next: (res) => {
          this.form.patchValue({
            name: res.data.name,
            parentCategory: res.data.parentCategory._id
          });
          this._cdr.detectChanges();
        }
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.isLoading = true;
    const request = this.isEdit
      ? this.subCategoryService.updateSubCategory(this.subCategoryId, this.form.value)
      : this.subCategoryService.addSubCategory(this.form.value);

    request.subscribe({
      next: () => this.router.navigate(['/dashboard/categories']),
      error: (err) => { this.errorMsg = err.error?.message || 'Something went wrong'; this.isLoading = false; this._cdr.detectChanges(); }
    });
  }
}