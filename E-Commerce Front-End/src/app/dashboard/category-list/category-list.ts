import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../core/model/category.model';
import { ISubCategory } from '../../core/model/subcategory.model';
import { CategoryService } from '../../core/services/category-service';
import { SubCategoryService } from '../../core/services/subcategory-service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css'
})
export class CategoryList implements OnInit {
  categories: ICategory[] = [];
  subCategories: ISubCategory[] = [];
  isLoading = true;

  constructor(
    private categoryService: CategoryService,
    private subCategoryService: SubCategoryService,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadData();
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => {
      this.loadData();
    });
  }

  loadData() {
    this.isLoading = true;
    this.categoryService.getCategories().subscribe({
      next: (res) => { this.categories = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
    this.subCategoryService.getSubCategories().subscribe({
      next: (res) => { this.subCategories = res.data; this._cdr.detectChanges(); }
    });
  }

  deleteCategory(id: string) {
    if (!confirm('Are you sure?')) return;
    this.categoryService.deleteCategory(id).subscribe({
      next: () => { this.categories = this.categories.filter(c => c._id !== id); this._cdr.detectChanges(); }
    });
  }

  deleteSubCategory(id: string) {
    if (!confirm('Are you sure?')) return;
    this.subCategoryService.deleteSubCategory(id).subscribe({
      next: () => { this.subCategories = this.subCategories.filter(s => s._id !== id); this._cdr.detectChanges(); }
    });
  }

  getSubCategoriesByCategory(categoryId: string): ISubCategory[] {
    return this.subCategories.filter(s => s.parentCategory._id === categoryId);
  }
}