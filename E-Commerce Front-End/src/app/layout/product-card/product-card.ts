import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IProduct } from '../../core/model/product.model';
import { CartService } from '../../core/services/cart-service';
import { WishlistService } from '../../core/services/wishlist-service';
import { EgpPipe } from '../../core/pipes/price.pipe';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink, EgpPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard implements OnInit {
  @Input() product!: IProduct;
  staticUrl = environment.staticFilesURL;
  inCart = false;
  inWishlist = false;

  constructor(private cartService: CartService, private wishlistService: WishlistService, private _cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.cartService.getCart().subscribe({
      next: (res) => { this.inCart = res.data?.items?.some((i: any) => i.product._id === this.product._id) ?? false; this._cdr.detectChanges(); }
    });
    this.wishlistService.getWishlist().subscribe({
      next: (res) => { this.inWishlist = res.data?.items?.some((i: any) => i.product._id === this.product._id) ?? false; this._cdr.detectChanges(); }
    });
  }

  toggleCart(e: Event) {
    e.preventDefault(); e.stopPropagation();
    if (this.inCart) {
      this.cartService.removeFromCart(this.product._id).subscribe({ next: () => { this.inCart = false; this._cdr.detectChanges(); } });
    } else {
      this.cartService.addToCart({ productId: this.product._id, quantity: 1 }).subscribe({ next: () => { this.inCart = true; this._cdr.detectChanges(); } });
    }
  }

  toggleWishlist(e: Event) {
    e.preventDefault(); e.stopPropagation();
    if (this.inWishlist) {
      this.wishlistService.removeFromWishlist(this.product._id).subscribe({ next: () => { this.inWishlist = false; this._cdr.detectChanges(); } });
    } else {
      this.wishlistService.addToWishlist(this.product._id).subscribe({ next: () => { this.inWishlist = true; this._cdr.detectChanges(); } });
    }
  }
}
