import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SeoService } from '../../core/services/seo.service';
import { IProduct } from '../../core/model/product.model';
import { IOverview } from '../../core/model/overview.model';
import { environment } from '../../../environments/environment';
import { ProductService } from '../../core/services/product-service';
import { CartService } from '../../core/services/cart-service';
import { WishlistService } from '../../core/services/wishlist-service';
import { OverviewService } from '../../core/services/overview-service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  product: IProduct | null = null;
  overviews: IOverview[] = [];
  isLoading = true;
  quantity = 1;
  inCart = false;
  inWishlist = false;
  staticUrl = environment.staticFilesURL;
  currentImgIndex = 0;

  reviewForm!: FormGroup;
  reviewSubmitted = false;
  reviewError = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private overviewService: OverviewService,
    private seo: SeoService,
    private fb: FormBuilder,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.reviewForm = this.fb.group({
      message: ['', Validators.required],
      rating:  [5, [Validators.required, Validators.min(1), Validators.max(5)]]
    });

    const slug = this.route.snapshot.params['slug'];
    this.productService.getProduct(slug).subscribe({
      next: (res) => {
        this.product = res.data;
        this.isLoading = false;

        // ✅ SEO for this product
        this.seo.setProduct(
          res.data.title,
          res.data.description || `اشتري ${res.data.title} من LUXE بأفضل الأسعار`,
          this.staticUrl + res.data.image,
          res.data.price
        );

        this._cdr.detectChanges();

        this.overviewService.getProductOverviews(res.data._id).subscribe({
          next: (r) => { this.overviews = r.data; this._cdr.detectChanges(); }
        });

        this.cartService.getCart().subscribe({
          next: (r) => {
            this.inCart = r.data?.items?.some((i: any) => i.product._id === res.data._id) ?? false;
            this._cdr.detectChanges();
          }
        });
        this.wishlistService.getWishlist().subscribe({
          next: (r) => {
            this.inWishlist = r.data?.items?.some((i: any) => i.product._id === res.data._id) ?? false;
            this._cdr.detectChanges();
          }
        });
      },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  get allImages(): string[] {
    if (!this.product) return [];
    return this.product.images?.length ? this.product.images : [this.product.image];
  }

  prevImg() { this.currentImgIndex = this.currentImgIndex > 0 ? this.currentImgIndex - 1 : this.allImages.length - 1; }
  nextImg() { this.currentImgIndex = this.currentImgIndex < this.allImages.length - 1 ? this.currentImgIndex + 1 : 0; }

  toggleCart() {
    if (!this.product) return;
    if (this.inCart) {
      this.cartService.removeFromCart(this.product._id).subscribe({
        next: () => { this.inCart = false; this._cdr.detectChanges(); }
      });
    } else {
      this.cartService.addToCart({ productId: this.product._id, quantity: this.quantity }).subscribe({
        next: () => { this.inCart = true; this._cdr.detectChanges(); }
      });
    }
  }

  toggleWishlist() {
    if (!this.product) return;
    if (this.inWishlist) {
      this.wishlistService.removeFromWishlist(this.product._id).subscribe({
        next: () => { this.inWishlist = false; this._cdr.detectChanges(); }
      });
    } else {
      this.wishlistService.addToWishlist(this.product._id).subscribe({
        next: () => { this.inWishlist = true; this._cdr.detectChanges(); }
      });
    }
  }

  changeQty(val: number) {
    if (!this.product) return;
    const next = this.quantity + val;
    if (next < 1 || next > this.product.stock) return;
    this.quantity = next;
  }

  submitReview() {
    if (this.reviewForm.invalid || !this.product) return;
    this.overviewService.addOverview({ ...this.reviewForm.value, productId: this.product._id }).subscribe({
      next: () => { this.reviewSubmitted = true; this.reviewForm.reset({ message: '', rating: 5 }); this._cdr.detectChanges(); },
      error: (err: any) => { this.reviewError = err.error?.message || 'Failed'; this._cdr.detectChanges(); }
    });
  }

  getStars(): number[] { return [1,2,3,4,5]; }
}
