# SEO Setup for LUXE Ecommerce

## 1. index.html - الأساس

في `src/index.html` جوف الـ `<head>`:

```html
<meta charset="utf-8">
<title>LUXE | ملابس رجالي وحريمي فاخرة</title>
<meta name="description" content="LUXE - متجر ملابس رجالي وحريمي فاخر. اكتشف أحدث صيحات الموضة بجودة عالية وأسعار مميزة. تسوق الآن!">
<meta name="keywords" content="ملابس, ملابس رجالي, ملابس حريمي, موضة, فاشون, LUXE, متجر ملابس">
<meta name="author" content="LUXE">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://your-domain.com/">

<!-- Open Graph (Facebook/WhatsApp) -->
<meta property="og:type" content="website">
<meta property="og:title" content="LUXE | ملابس رجالي وحريمي فاخرة">
<meta property="og:description" content="متجر LUXE للملابس الفاخرة - أحدث صيحات الموضة">
<meta property="og:image" content="https://your-domain.com/assets/og-image.jpg">
<meta property="og:url" content="https://your-domain.com">
<meta property="og:locale" content="ar_EG">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="LUXE | ملابس رجالي وحريمي فاخرة">
<meta name="twitter:description" content="متجر LUXE للملابس الفاخرة">
<meta name="twitter:image" content="https://your-domain.com/assets/og-image.jpg">
```

---

## 2. Angular SEO Service

أعمل `ng g s core/services/seo --skip-tests` وحط الكود ده:

```typescript
// src/app/core/services/seo.service.ts
import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(private title: Title, private meta: Meta) {}

  setPage(title: string, description?: string) {
    this.title.setTitle(`${title} | LUXE`);
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:title', content: `${title} | LUXE` });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
  }

  setProduct(name: string, description: string, image: string, price: number) {
    this.title.setTitle(`${name} | LUXE`);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: `${name} | LUXE` });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'product:price:amount', content: String(price) });
    this.meta.updateTag({ property: 'product:price:currency', content: 'EGP' });
  }
}
```

---

## 3. استخدام في الـ Components

**home.ts:**
```typescript
constructor(... private seo: SeoService) {}
ngOnInit() {
  this.seo.setPage('Home', 'اكتشف أحدث صيحات الموضة في LUXE - ملابس رجالي وحريمي فاخرة');
  // ...
}
```

**product-details.ts:**
```typescript
constructor(... private seo: SeoService) {}
// بعد ما الـ product يتحمل:
this.seo.setProduct(
  product.title,
  product.description || 'منتج فاخر من LUXE',
  this.staticUrl + product.image,
  product.price
);
```

**product.ts (shop page):**
```typescript
this.seo.setPage('Shop', 'تسوق أحدث ملابس رجالي وحريمي في LUXE');
```

---

## 4. robots.txt

أنشئ `src/robots.txt`:
```
User-agent: *
Allow: /
Disallow: /dashboard/

Sitemap: https://your-domain.com/sitemap.xml
```

وأضفه في `angular.json` ضمن `assets`:
```json
"assets": ["src/favicon.ico", "src/assets", "src/robots.txt"]
```

---

## 5. sitemap.xml

أنشئ `src/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://your-domain.com/home</loc><priority>1.0</priority></url>
  <url><loc>https://your-domain.com/products</loc><priority>0.9</priority></url>
</urlset>
```

---

## 6. Google Search Console

1. اروح https://search.google.com/search-console
2. أضف domain بتاعك
3. افتح **URL Inspection** واعمل Request Indexing
4. Submit الـ sitemap

---

## الكلمات المفتاحية المهمة:
- `ملابس رجالي` ✅
- `ملابس حريمي` ✅  
- `متجر ملابس اونلاين` ✅
- `LUXE fashion` ✅
- `ملابس فاخرة` ✅
