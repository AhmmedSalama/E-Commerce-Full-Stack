import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../core/model/category.model';
import { ISubCategory } from '../../core/model/subcategory.model';
import { ProductService } from '../../core/services/product-service';
import { CategoryService } from '../../core/services/category-service';
import { SubCategoryService } from '../../core/services/subcategory-service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct implements OnInit {
  form!: FormGroup;
  categories: ICategory[] = [];
  subCategories: ISubCategory[] = [];
  selectedFiles: File[] = [];
  previewUrls: string[] = [];
  currentImages: string[] = [];
  isEdit = false;
  productId = '';
  isLoading = false;
  errorMsg = '';
  staticUrl = environment.staticFilesURL;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private subCategoryService: SubCategoryService,
    private router: Router,
    private route: ActivatedRoute,
    private _cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      price: ['', [Validators.required, Validators.min(0)]],
      stock: ['', [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      subCategory: ['', Validators.required],
    });
    this.categoryService.getCategories().subscribe((res) => (this.categories = res.data));
    this.subCategoryService.getSubCategories().subscribe((res) => (this.subCategories = res.data));
    this.productId = this.route.snapshot.params['id'];
    if (this.productId) {
      this.isEdit = true;
      this.productService.getProductById(this.productId).subscribe({
        next: (res) => {
          const p = res.data;
          this.form.patchValue({
            title: p.title,
            description: p.description,
            price: p.price,
            stock: p.stock,
            category: p.category._id,
            subCategory: p.subCategory._id,
          });
          this.currentImages = p.images?.length ? p.images : [p.image];
          this._cdr.detectChanges();
        },
      });
    }
  }

  addImageSlot() {
    if (this.selectedFiles.length >= 5) return;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        this.selectedFiles.push(file);
        const reader = new FileReader();
        reader.onload = (ev: any) => {
          this.previewUrls.push(ev.target.result);
          this._cdr.detectChanges();
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  }

  removeNewImage(i: number) {
    this.selectedFiles.splice(i, 1);
    this.previewUrls.splice(i, 1);
    this._cdr.detectChanges();
  }

  onSubmit() {
    if (this.form.invalid) return;
    if (!this.isEdit && this.selectedFiles.length === 0) {
      this.errorMsg = 'Please add at least one image';
      return;
    }
    this.isLoading = true;
    const formData = new FormData();
    Object.entries(this.form.value).forEach(([key, val]) => formData.append(key, val as string));
    this.selectedFiles.forEach((f) => formData.append('images', f));
    const request = this.isEdit
      ? this.productService.updateProduct(this.productId, formData)
      : this.productService.createProduct(formData);
    request.subscribe({
      next: () => this.router.navigate(['/dashboard/products']),
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Something went wrong';
        this.isLoading = false;
        this._cdr.detectChanges();
      },
    });
  }
}
