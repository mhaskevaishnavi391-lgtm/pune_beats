import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class AdminLogin {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  togglePassword() {
    this.showPassword.update((v) => !v);
  }

  async onLogin() {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.email.trim() || !this.password) {
      this.errorMessage.set('Please enter both email and password.');
      return;
    }

    this.loading.set(true);
    try {
      await this.authService.login(this.email, this.password);
      await this.router.navigate(['/admin/dashboard']);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Login failed. Please check your credentials.';
      this.errorMessage.set(message);
    } finally {
      this.loading.set(false);
    }
  }

  async onForgotPassword() {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.email.trim()) {
      this.errorMessage.set(
        'Enter your admin email address first, then click Forgot Password.'
      );
      return;
    }

    this.loading.set(true);
    try {
      await this.authService.resetPassword(this.email);
      this.successMessage.set(
        'Password reset link sent! Please check your email inbox.'
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Could not send password reset email.';
      this.errorMessage.set(message);
    } finally {
      this.loading.set(false);
    }
  }
}
