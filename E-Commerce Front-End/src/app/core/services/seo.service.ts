import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(private title: Title, private meta: Meta) {}

  setPage(pageTitle: string, description?: string) {
    this.title.setTitle(`${pageTitle} | LUXE`);
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:title', content: `${pageTitle} | LUXE` });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
  }

  setProduct(name: string, description: string, image: string, price: number) {
    this.title.setTitle(`${name} | LUXE`);
    this.meta.updateTag({ name: 'description', content: description || name });
    this.meta.updateTag({ property: 'og:title', content: `${name} | LUXE` });
    this.meta.updateTag({ property: 'og:description', content: description || name });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'product:price:amount', content: String(price) });
    this.meta.updateTag({ property: 'product:price:currency', content: 'EGP' });
  }
}
