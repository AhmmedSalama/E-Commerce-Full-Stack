import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SiteSettingsService } from '../../core/services/site-settings.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-site-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './site-settings.html',
  styleUrl: './site-settings.css'
})
export class SiteSettings implements OnInit {
  form!: FormGroup;
  isLoading = true;
  isSaving = false;
  saved = false;
  imageFile: File | null = null;
  imagePreview: string | null = null;
  currentImage: string | null = null;
  imageRemoved = false; // Flag جديد
  staticUrl = environment.staticFilesURL;

  constructor(private fb: FormBuilder, private settingsService: SiteSettingsService, private _cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.form = this.fb.group({
      aboutTitle: [''], aboutSubtitle: [''], aboutText: [''],
      phone: [''], email: [''], address: [''],
      facebook: [''], instagram: [''], twitter: [''], linkedin: [''], tiktok: [''], whatsapp: [''],
      aboutCards:  this.fb.array([]),
      customLinks: this.fb.array([]),
    });

    this.settingsService.getSettings().subscribe({
      next: (res) => {
        const d = res.data;
        this.form.patchValue({
          aboutTitle: d.aboutTitle, aboutSubtitle: d.aboutSubtitle, aboutText: d.aboutText,
          phone: d.phone, email: d.email, address: d.address,
          facebook: d.facebook, instagram: d.instagram, twitter: d.twitter,
          linkedin: d.linkedin, tiktok: d.tiktok, whatsapp: d.whatsapp,
        });
        this.currentImage = d.aboutImage || null;
        (d.aboutCards || []).forEach(c => this.aboutCards.push(this.newCard(c.icon, c.title, c.text)));
        (d.customLinks || []).forEach(l => this.customLinks.push(this.newLink(l.icon, l.label, l.url)));
        this.isLoading = false;
        this._cdr.detectChanges();
      }
    });
  }

  // About Cards
  get aboutCards() { return this.form.get('aboutCards') as FormArray; }
  newCard(icon = '✦', title = '', text = '') { return this.fb.group({ icon: [icon], title: [title], text: [text] }); }
  addCard() { this.aboutCards.push(this.newCard()); }
  removeCard(i: number) { this.aboutCards.removeAt(i); }

  // Custom Links
  get customLinks() { return this.form.get('customLinks') as FormArray; }
  newLink(icon = '🔗', label = '', url = '') { return this.fb.group({ icon: [icon], label: [label], url: [url] }); }
  addLink() { this.customLinks.push(this.newLink()); }
  removeLink(i: number) { this.customLinks.removeAt(i); }

  onImageChange(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
      this.imageRemoved = false;
      this.imageFile = file;
      const reader = new FileReader();
      reader.onload = (ev: any) => { this.imagePreview = ev.target.result; this._cdr.detectChanges(); };
      reader.readAsDataURL(file);
    }
  }

  // ميثود مسح الصورة
  removeImage() {
    this.imageFile = null;
    this.imagePreview = null;
    this.currentImage = null;
    this.imageRemoved = true;
    this._cdr.detectChanges();
  }

  save() {
    this.isSaving = true;
    const v = this.form.value;
    const fd = new FormData();
    Object.keys(v).forEach(key => {
      if (key === 'aboutCards' || key === 'customLinks') fd.append(key, JSON.stringify(v[key]));
      else fd.append(key, v[key] || '');
    });
    
    if (this.imageFile) {
      fd.append('aboutImageFile', this.imageFile);
    } else if (this.imageRemoved) {
      fd.append('aboutImageRemoved', 'true');
    }

    this.settingsService.updateSettings(fd).subscribe({
      next: (res) => {
        this.currentImage = res.data.aboutImage || null;
        this.imageFile = null; 
        this.imagePreview = null;
        this.imageRemoved = false;
        this.saved = true; 
        this.isSaving = false; 
        this._cdr.detectChanges();
        setTimeout(() => { this.saved = false; this._cdr.detectChanges(); }, 3000);
      },
      error: () => { this.isSaving = false; this._cdr.detectChanges(); }
    });
  }
}