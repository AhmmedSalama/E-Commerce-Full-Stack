import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth-service';
import { HeroSettingsService } from '../../core/services/hero-settings.service';
import { SiteSettingsService } from '../../core/services/site-settings.service';
import { SeoService } from '../../core/services/seo.service';
import { IProduct } from '../../core/model/product.model';
import { ICategory } from '../../core/model/category.model';
import { IOverview } from '../../core/model/overview.model';
import { IFAQ } from '../../core/model/faq.model';
import { IHeroSettings } from '../../core/model/hero-settings.model';
import { ISiteSettings } from '../../core/model/site-settings.model';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../../core/services/product-service';
import { CategoryService } from '../../core/services/category-service';
import { OverviewService } from '../../core/services/overview-service';
import { FaqService } from '../../core/services/faq-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  products: IProduct[] = [];
  categories: ICategory[] = [];
  overviews: IOverview[] = [];
  faqs: IFAQ[] = [];
  hero: IHeroSettings | null = null;
  siteSettings: ISiteSettings | null = null;
  openFaqId: string | null = null;
  questionText = '';
  questionSent = false;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private overviewService: OverviewService,
    private faqService: FaqService,
    private heroService: HeroSettingsService,
    private siteSettingsService: SiteSettingsService,
    public authService: AuthService,
    private seo: SeoService,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.seo.setPage('Home', 'LUXE - متجر ملابس رجالي وحريمي فاخر. اكتشف أحدث صيحات الموضة!');
    this.heroService.getHeroSettings().subscribe({ next: (res) => { this.hero = res.data; this._cdr.detectChanges(); } });
    this.siteSettingsService.getSettings().subscribe({ next: (res) => { this.siteSettings = res.data; this._cdr.detectChanges(); } });
    this.productService.getProducts({ sort: 'newest' }).subscribe({ next: (res) => { this.products = res.data.slice(0, 8); this._cdr.detectChanges(); } });
    this.categoryService.getCategories().subscribe({ next: (res) => { this.categories = res.data.slice(0, 6); this._cdr.detectChanges(); } });
    this.overviewService.getOverviews().subscribe({ next: (res) => { this.overviews = res.data.slice(0, 6); this._cdr.detectChanges(); } });
    this.faqService.getFAQs().subscribe({ next: (res) => { this.faqs = res.data; this._cdr.detectChanges(); } });
  }

  toggleFaq(id: string) { this.openFaqId = this.openFaqId === id ? null : id; }

  submitQuestion() {
    if (!this.questionText.trim()) return;
    this.faqService.askQuestion({ question: this.questionText }).subscribe({
      next: () => { this.questionSent = true; this.questionText = ''; this._cdr.detectChanges(); }
    });
  }

  hasContact(): boolean {
    if (!this.siteSettings) return false;
    const s = this.siteSettings;
    return !!(s.phone || s.email || s.whatsapp || s.address || s.facebook || s.instagram || (s.customLinks?.length));
  }
}
