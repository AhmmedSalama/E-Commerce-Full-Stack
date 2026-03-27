import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../../core/model/product.model';
import { ICategory } from '../../core/model/category.model';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../../core/services/product-service';
import { CategoryService } from '../../core/services/category-service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCard],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product implements OnInit {
  products: IProduct[] = [];
  categories: ICategory[] = [];
  isLoading = true;
  filters = { category: '', search: '', sort: 'newest', minPrice: '', maxPrice: '' };

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.categoryService.getCategories().subscribe(res => this.categories = res.data);
    this.route.queryParams.subscribe(params => {
      if (params['category']) this.filters.category = params['category'];
      this.loadProducts();
    });
  }

  loadProducts() {
    this.isLoading = true;
    const f = this.filters;
    this.productService.getProducts({
      category:  f.category || undefined,
      search:    f.search   || undefined,
      sort:      f.sort     || undefined,
      minPrice:  f.minPrice ? +f.minPrice : undefined,
      maxPrice:  f.maxPrice ? +f.maxPrice : undefined,
    }).subscribe({
      next: (res) => { this.products = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  resetFilters() {
    this.filters = { category: '', search: '', sort: 'newest', minPrice: '', maxPrice: '' };
    this.loadProducts();
  }
}
