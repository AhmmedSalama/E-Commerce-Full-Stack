import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ISubCategory } from '../../core/model/subcategory.model';
import { SubCategoryService } from '../../core/services/subcategory-service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-sub-category-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sub-category-list.html',
  styleUrl: './sub-category-list.css'
})
export class SubCategoryList implements OnInit {
  subCategories: ISubCategory[] = [];
  isLoading = true;

  constructor(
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
    this.subCategoryService.getSubCategories().subscribe({
      next: (res) => { this.subCategories = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  deleteSubCategory(id: string) {
    if (!confirm('Are you sure?')) return;
    this.subCategoryService.deleteSubCategory(id).subscribe({
      next: () => { this.subCategories = this.subCategories.filter(s => s._id !== id); this._cdr.detectChanges(); }
    });
  }
}