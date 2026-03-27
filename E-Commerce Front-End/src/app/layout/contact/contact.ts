import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteSettingsService } from '../../core/services/site-settings.service';
import { SeoService } from '../../core/services/seo.service';
import { ISiteSettings } from '../../core/model/site-settings.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact implements OnInit {
  settings: ISiteSettings | null = null;

  constructor(
    private settingsService: SiteSettingsService,
    private seo: SeoService,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.seo.setPage('Contact Us', 'تواصل مع LUXE - نحن هنا لمساعدتك');
    this.settingsService.getSettings().subscribe({
      next: (res) => { this.settings = res.data; this._cdr.detectChanges(); }
    });
  }
}
