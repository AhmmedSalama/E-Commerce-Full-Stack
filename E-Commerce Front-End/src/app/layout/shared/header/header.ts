import { Component, HostListener, signal, ChangeDetectorRef, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth-service';
import { ThemeService } from '../../../core/services/theme.service';
import { CartService } from '../../../core/services/cart-service';
import { WishlistService } from '../../../core/services/wishlist-service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  isScrolled = signal(false);
  isMenuOpen = signal(false);
  cartCount = 0;
  wishlistCount = 0;

  constructor(
    public authService: AuthService,
    public themeService: ThemeService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.cartService.getCart().subscribe({
        next: (res) => { this.cartCount = res.data?.totalQuantity || 0; this._cdr.detectChanges(); }
      });
      this.wishlistService.getWishlist().subscribe({
        next: (res) => { this.wishlistCount = res.data?.items?.length || 0; this._cdr.detectChanges(); }
      });
    }
  }

  @HostListener('window:scroll')
  onScroll() { this.isScrolled.set(window.scrollY > 20); this._cdr.detectChanges(); }

  toggleMenu() { this.isMenuOpen.update(v => !v); this._cdr.detectChanges(); }

  scrollTo(id: string, e: Event) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); this.isMenuOpen.set(false); }
    else { this.router.navigate(['/home']).then(() => setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300)); }
  }
}
