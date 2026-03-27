import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IWishlist } from '../../core/model/wishlist.model';
import { environment } from '../../../environments/environment';
import { WishlistService } from '../../core/services/wishlist-service';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css'
})
export class Wishlist implements OnInit {
  wishlist: IWishlist | null = null;
  isLoading = true;
  staticUrl = environment.staticFilesURL;
  cartItemIds: string[] = [];

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadWishlist();
    // ✅ check which items are already in cart
    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cartItemIds = res.data?.items?.map((i: any) => i.product._id) || [];
        this._cdr.detectChanges();
      }
    });
  }

  loadWishlist() {
    this.isLoading = true;
    this.wishlistService.getWishlist().subscribe({
      next: (res) => { this.wishlist = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  isInCart(productId: string): boolean { return this.cartItemIds.includes(productId); }

  toggleCart(productId: string) {
    if (this.isInCart(productId)) {
      this.cartService.removeFromCart(productId).subscribe({
        next: () => { this.cartItemIds = this.cartItemIds.filter(id => id !== productId); this._cdr.detectChanges(); }
      });
    } else {
      this.cartService.addToCart({ productId, quantity: 1 }).subscribe({
        next: () => { this.cartItemIds = [...this.cartItemIds, productId]; this._cdr.detectChanges(); }
      });
    }
  }

  remove(productId: string) {
    this.wishlistService.removeFromWishlist(productId).subscribe({
      next: (res) => { this.wishlist = res.data; this._cdr.detectChanges(); }
    });
  }

  clearWishlist() {
    this.wishlistService.clearWishlist().subscribe({
      next: () => { if (this.wishlist) this.wishlist.items = []; this._cdr.detectChanges(); }
    });
  }
}
