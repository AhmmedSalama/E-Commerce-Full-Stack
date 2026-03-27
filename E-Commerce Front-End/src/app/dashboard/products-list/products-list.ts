import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/model/product.model';
import { environment } from '../../../environments/environment';
import { filter } from 'rxjs';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css'
})
export class ProductsList implements OnInit {
  products: IProduct[] = [];
  isLoading = true;
  staticUrl = environment.staticFilesURL;

  constructor(private productService: ProductService, private router: Router, private _cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProducts();
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.loadProducts());
  }

  loadProducts() {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (res) => { this.products = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  deleteProduct(id: string) {
    if (!confirm('Are you sure?')) return;
    this.productService.deleteProduct(id).subscribe({
      next: () => { this.loadProducts(); } // ✅ reload from server
    });
  }
}
