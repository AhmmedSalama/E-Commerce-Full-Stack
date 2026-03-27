import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HeroSettingsService } from '../../core/services/hero-settings.service';

@Component({
  selector: 'app-hero-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hero-settings.html',
  styleUrl: './hero-settings.css'
})
export class HeroSettings implements OnInit {
  form!: FormGroup;
  isLoading = true;
  isSaving = false;
  saved = false;

  constructor(private fb: FormBuilder, private heroService: HeroSettingsService, private _cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.form = this.fb.group({ eyebrow: [''], title1: [''], title2: [''], title3: [''], subtitle: [''], btn1Text: [''], btn2Text: [''] });
    this.heroService.getHeroSettings().subscribe({
      next: (res) => { this.form.patchValue(res.data); this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  save() {
    this.isSaving = true;
    this.heroService.updateHeroSettings(this.form.value).subscribe({
      next: () => { this.saved = true; this.isSaving = false; this._cdr.detectChanges(); setTimeout(() => { this.saved = false; this._cdr.detectChanges(); }, 3000); }
    });
  }
}
