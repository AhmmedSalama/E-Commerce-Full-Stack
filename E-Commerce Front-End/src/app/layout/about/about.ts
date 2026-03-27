import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteSettingsService } from '../../core/services/site-settings.service';
import { SeoService } from '../../core/services/seo.service';
import { ISiteSettings } from '../../core/model/site-settings.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About implements OnInit {
  settings: ISiteSettings | null = null;
  staticUrl = environment.staticFilesURL;

  constructor(
    private settingsService: SiteSettingsService,
    private seo: SeoService,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.seo.setPage('About Us', 'تعرف على قصة LUXE - علامة تجارية فاخرة للملابس');
    this.settingsService.getSettings().subscribe({
      next: (res) => { this.settings = res.data; this._cdr.detectChanges(); }
    });
  }
}
