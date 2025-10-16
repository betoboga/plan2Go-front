// src/app/pages/auth/auth.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/auth.service';

@Component({
  standalone: true,
  selector: 'pla2go-auth',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css'],
})
export class AuthComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  isRegister = false;
  loading = false;
  errorMsg = '';

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  registerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  switchMode(register: boolean) {
    this.isRegister = register;
    this.errorMsg = '';
  }

  submitLogin() {
    if (this.loginForm.invalid) return;
    this.loading = true;
    this.errorMsg = '';
    const { email, password } = this.loginForm.value;

    this.auth.login({ email: email!, password: password! }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/dashboard');
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || err?.message || 'Error al iniciar sesión';
      },
    });
  }

  submitRegister() {
    if (this.registerForm.invalid) return;
    this.loading = true;
    this.errorMsg = '';
    const { name, email, password } = this.registerForm.value;

    this.auth.register({ name: name!, email: email!, password: password! }).subscribe({
      next: () => {
        this.loading = false;
        this.isRegister = false; // volver a login
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || err?.message || 'Error al registrarse';
      },
    });
  }

  // helpers usados en el template
  lf = (c: string) => this.loginForm.get(c);
  rf = (c: string) => this.registerForm.get(c);
}
