import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { UserService } from '../../core/services/user-service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  activeTab: 'profile' | 'password' = 'profile';
  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  isSavingProfile = false;
  isSavingPassword = false;
  profileSuccess = '';
  passwordSuccess = '';
  profileError = '';
  passwordError = '';

  constructor(
    public authService: AuthService,
    private userService: UserService,
    private fb: FormBuilder,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.profileForm = this.fb.group({
      name:        ['', Validators.required],
      email:       ['', [Validators.required, Validators.email]],  // ← قابل للتعديل مع validation
      phone:       ['', [Validators.pattern(/^01[0125][0-9]{8}$/)]],
      street:      [''],
      city:        [''],
      governorate: [''],
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required, Validators.minLength(8)]],
      newPassword:     ['', [Validators.required, Validators.minLength(8)]],
    });

    // ─── Load real data from DB ────────────────────────────────────────────
    this.userService.getProfile().subscribe({
      next: (res) => {
        const user = res.data;
        const defaultPhone   = user.phones?.find((p: any) => p.isDefault) ?? user.phones?.[0];
        const defaultAddress = user.addresses?.find((a: any) => a.isDefault) ?? user.addresses?.[0];

        this.profileForm.patchValue({
          name:        user.name                    || '',
          email:       user.email                   || '',
          phone:       defaultPhone?.number         || '',
          street:      defaultAddress?.street       || '',
          city:        defaultAddress?.city         || '',
          governorate: defaultAddress?.governorate  || '',
        });

        this._cdr.detectChanges();
      },
      error: () => {
        const user = this.authService.getDecodedToken();
        this.profileForm.patchValue({ name: user?.name || '' });
        this._cdr.detectChanges();
      }
    });
  }

  saveProfile() {
    if (this.profileForm.invalid) return;
    this.isSavingProfile = true;
    this.profileError = '';

    const { name, email, phone, street, city, governorate } = this.profileForm.value;

    const body: any = { name, email };  // ← email دلوقتي بيتبعت

    if (phone) {
      body.phones = [{ number: phone, isDefault: true }];
    }

    if (street) {
      body.addresses = [{ street, city, governorate, isDefault: true }];
    }

    this.userService.updateProfile(body).subscribe({
      next: () => {
        this.profileSuccess = '✓ Profile updated!';
        this.isSavingProfile = false;
        this._cdr.detectChanges();
        setTimeout(() => { this.profileSuccess = ''; this._cdr.detectChanges(); }, 3000);
      },
      error: (err: any) => {
        this.profileError = err.error?.message || 'Update failed';
        this.isSavingProfile = false;
        this._cdr.detectChanges();
      }
    });
  }

  savePassword() {
    if (this.passwordForm.invalid) return;
    this.isSavingPassword = true;
    this.passwordError = '';

    const { currentPassword, newPassword } = this.passwordForm.value;

    this.userService.changePassword({ oldPassword: currentPassword, newPassword }).subscribe({
      next: () => {
        this.passwordSuccess = '✓ Password changed!';
        this.isSavingPassword = false;
        this.passwordForm.reset();
        this._cdr.detectChanges();
        setTimeout(() => { this.passwordSuccess = ''; this._cdr.detectChanges(); }, 3000);
      },
      error: (err: any) => {
        this.passwordError = err.error?.message || 'Failed to change password';
        this.isSavingPassword = false;
        this._cdr.detectChanges();
      }
    });
  }

  // ─── Getters for email error ───────────────────────────────────────────────
  get emailError(): string {
    const c = this.profileForm.get('email');
    if (!c?.touched || !c.invalid) return '';
    if (c.errors?.['required']) return 'Email is required';
    if (c.errors?.['email'])    return 'Enter a valid email address';
    return '';
  }

  get initials(): string {
    return this.authService.getDecodedToken()?.name?.charAt(0)?.toUpperCase() || 'U';
  }

  logout() { this.authService.logout(); }
}