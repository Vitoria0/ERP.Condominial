import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
  <div class="card" style="max-width:420px;margin:40px auto;">
    <h2 style="margin-top:0;">Login</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <div style="margin-bottom:12px;">
        <label>Email</label>
        <input formControlName="email" type="email" style="width:100%;padding:10px;border-radius:8px;border:1px solid #1f2937;background:#0b1220;color:#e5e7eb"/>
        <small *ngIf="form.controls.email.invalid && form.controls.email.touched" style="color:#f87171">Email inválido</small>
      </div>
      <div style="margin-bottom:12px;">
        <label>Senha</label>
        <input formControlName="password" type="password" style="width:100%;padding:10px;border-radius:8px;border:1px solid #1f2937;background:#0b1220;color:#e5e7eb"/>
        <small *ngIf="form.controls.password.invalid && form.controls.password.touched" style="color:#f87171">Senha requerida</small>
      </div>
      <button class="btn" type="submit" [disabled]="form.invalid || busy()">Entrar</button>
    </form>
  </div>
  `
})
export class LoginComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3)]],
  });
  busy = signal(false);

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  async onSubmit() {
    if (this.form.invalid) return;
    this.busy.set(true);
    try {
      await this.auth.login(this.form.value.email!, this.form.value.password!);
      this.router.navigateByUrl('/');
    } finally {
      this.busy.set(false);
    }
  }
}


