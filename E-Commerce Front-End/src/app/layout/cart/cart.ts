import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ICart } from '../../core/model/cart.model';
import { environment } from '../../../environments/environment';
import { CartService } from '../../core/services/cart-service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  cart: ICart | null = null;
  isLoading = true;
  staticUrl = environment.staticFilesURL;

  constructor(
    private cartService: CartService,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() { this.loadCart(); }

  loadCart() {
    this.isLoading = true;
    this.cartService.getCart().subscribe({
      next: (res) => { this.cart = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: () => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  changeQty(productId: string, slug: string, qty: number) {
    if (qty < 1) return;
    this.cartService.updateQuantity(productId, { quantity: qty }).subscribe({
      next: (res) => {
        // ✅ preserve image by keeping existing items merged
        if (this.cart) {
          this.cart = { ...res.data, items: res.data.items.map((item: any) => {
            const existing = this.cart!.items.find(i => i.product._id === item.product._id);
            return existing ? { ...item, product: existing.product } : item;
          })};
        }
        this._cdr.detectChanges();
      }
    });
  }

  removeItem(productId: string) {
    this.cartService.removeFromCart(productId).subscribe({
      next: (res) => {
        if (this.cart) {
          this.cart = { ...res.data, items: res.data.items.map((item: any) => {
            const existing = this.cart!.items.find(i => i.product._id === item.product._id);
            return existing ? { ...item, product: existing.product } : item;
          })};
        }
        this._cdr.detectChanges();
      }
    });
  }

  checkout() {
    this.router.navigate(['/orders'], { queryParams: { new: 'true' } });
  }
}
