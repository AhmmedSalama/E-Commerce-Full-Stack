import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';

// ─── Custom Validators ────────────────────────────────────────────────────────

// Name: حروف فقط (عربي أو إنجليزي) ومسافات — بدون أرقام أو رموز
const nameValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = control.value as string;
  if (!value) return null;
  return /^[\u0600-\u06FFa-zA-Z\s]+$/.test(value) ? null : { invalidName: true };
};

// Password: لازم يحتوي على حرف واحد على الأقل ورقم واحد على الأقل
const passwordStrengthValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = control.value as string;
  if (!value) return null;
  const hasLetter = /[a-zA-Z]/.test(value);
  const hasNumber = /[0-9]/.test(value);
  return hasLetter && hasNumber ? null : { weakPassword: true };
};

// Confirm password: يتحقق من تطابق password و confirmPassword على مستوى الـ FormGroup
const passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const pass    = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (!confirm) return null;
  return pass === confirm ? null : { passwordMismatch: true };
};

// ─── Component ────────────────────────────────────────────────────────────────
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  form!: FormGroup;
  isLoading = false;
  errorMsg = '';
  step = 1;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {
    this.form = this.fb.group(
      {
        name:            ['', [Validators.required, nameValidator]],
        email:           ['', [Validators.required, Validators.email]],
        password:        ['', [Validators.required, Validators.minLength(8), passwordStrengthValidator]],
        confirmPassword: ['', Validators.required],
        phones:          this.fb.array([this.newPhone()]),
        addresses:       this.fb.array([this.newAddress()]),
      },
      { validators: passwordMatchValidator }
    );
  }

  // ─── FormArray helpers ────────────────────────────────────────────────────
  newPhone() {
    return this.fb.group({
      number:    ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      isDefault: [true],
    });
  }

  newAddress() {
    return this.fb.group({
      street:      ['', Validators.required],
      city:        ['', Validators.required],
      governorate: ['', Validators.required],
      isDefault:   [true],
    });
  }

  get phones()    { return this.form.get('phones')    as FormArray; }
  get addresses() { return this.form.get('addresses') as FormArray; }

  addPhone()                { this.phones.push(this.newPhone()); }
  removePhone(i: number)    { if (this.phones.length > 1)    this.phones.removeAt(i); }
  addAddress()              { this.addresses.push(this.newAddress()); }
  removeAddress(i: number)  { if (this.addresses.length > 1) this.addresses.removeAt(i); }

  // ─── Shorthand getters for template ──────────────────────────────────────
  get f() { return this.form.controls; }

  get nameError(): string {
    const c = this.form.get('name');
    if (!c?.touched || !c.invalid) return '';
    if (c.errors?.['required'])     return 'Name is required';
    if (c.errors?.['invalidName'])  return 'Name must contain letters only — no numbers or symbols';
    return '';
  }

  get passwordError(): string {
    const c = this.form.get('password');
    if (!c?.touched || !c.invalid) return '';
    if (c.errors?.['required'])       return 'Password is required';
    if (c.errors?.['minlength'])      return 'Password must be at least 8 characters';
    if (c.errors?.['weakPassword'])   return 'Password must contain at least one letter and one number';
    return '';
  }

  get confirmPasswordError(): string {
    const c = this.form.get('confirmPassword');
    if (!c?.touched) return '';
    if (c.errors?.['required'])           return 'Please confirm your password';
    if (this.form.errors?.['passwordMismatch']) return 'Passwords do not match';
    return '';
  }

  // ─── Step navigation ──────────────────────────────────────────────────────
  nextStep() {
    const fields = ['name', 'email', 'password', 'confirmPassword'];
    fields.forEach(f => this.form.get(f)?.markAsTouched());

    const step1Valid =
      this.form.get('name')?.valid &&
      this.form.get('email')?.valid &&
      this.form.get('password')?.valid &&
      this.form.get('confirmPassword')?.valid &&
      !this.form.errors?.['passwordMismatch'];

    if (step1Valid) this.step = 2;
    this._cdr.detectChanges();
  }

  // ─── Submit ───────────────────────────────────────────────────────────────
  onSubmit() {
    if (this.form.invalid) return;
    this.isLoading = true;

    // confirmPassword لا يتبعت للـ backend
    const { confirmPassword, ...payload } = this.form.value;

    this.authService.register(payload).subscribe({
      next: () => { this.router.navigate(['/home']); },
      error: (err: any) => {
        this.errorMsg = err.error?.message || 'Registration failed';
        this.isLoading = false;
        this._cdr.detectChanges();
      },
    });
  }
}

