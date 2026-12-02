import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Api } from './api';

export interface AdminUser {
  id: number;
  name: string;
  email: string;
}

const ADMIN_KEY = 'admin';
const ACCESS_TOKEN_KEY = 'access';
const REFRESH_TOKEN_KEY = 'refresh';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = inject(Api);
  private router = inject(Router);

  readonly currentUser = signal<AdminUser | null>(this.loadSession());
  readonly authReady = signal<boolean>(true);
  readonly isAuthenticated = computed(
    () =>
      this.currentUser() !== null &&
      (Boolean(this.getAccessToken()) || Boolean(this.getRefreshToken()))
  );
  private refreshPromise: Promise<string | null> | null = null;

  private isTokenExpired(token: string): boolean {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return false;
      const payloadJson = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
      const payload = JSON.parse(payloadJson) as { exp?: number };
      if (!payload.exp) return false;
      return payload.exp * 1000 <= Date.now();
    } catch {
      return false;
    }
  }

  private clearStorage() {
    try {
      localStorage.removeItem(ADMIN_KEY);
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    } catch {
      // ignore storage errors
    }
  }

  private loadSession(): AdminUser | null {
    try {
      const raw = localStorage.getItem(ADMIN_KEY);
      const access = localStorage.getItem(ACCESS_TOKEN_KEY);
      const refresh = localStorage.getItem(REFRESH_TOKEN_KEY);
      if (!raw || (!access && !refresh)) {
        this.clearStorage();
        return null;
      }
      if (access && this.isTokenExpired(access) && (!refresh || this.isTokenExpired(refresh))) {
        this.clearStorage();
        return null;
      }
      return JSON.parse(raw) as AdminUser;
    } catch {
      return null;
    }
  }

  getAccessToken(): string | null {
    try {
      const token = localStorage.getItem(ACCESS_TOKEN_KEY);
      if (!token || this.isTokenExpired(token)) {
        return null;
      }
      return token;
    } catch {
      return null;
    }
  }

  async refreshAccessToken(): Promise<string | null> {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    const refresh = this.getRefreshToken();
    if (!refresh || this.isTokenExpired(refresh)) {
      return null;
    }

    this.refreshPromise = (async () => {
      try {
        const res = await firstValueFrom(this.api.refreshAdminToken(refresh));
        const payload = res?.data ?? res;
        const newAccess = payload?.access ?? payload?.access_token ?? payload?.token;
        const newRefresh = payload?.refresh ?? payload?.refresh_token;
        if (!newAccess) {
          return null;
        }
        localStorage.setItem(ACCESS_TOKEN_KEY, newAccess);
        if (newRefresh) {
          localStorage.setItem(REFRESH_TOKEN_KEY, newRefresh);
        }
        return newAccess;
      } catch {
        return null;
      } finally {
        this.refreshPromise = null;
      }
    })();

    return this.refreshPromise;
  }

  getRefreshToken(): string | null {
    try {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    } catch {
      return null;
    }
  }

  async login(email: string, password: string): Promise<void> {
    try {
      const res = await firstValueFrom(
        this.api.adminLogin({
          email: email.trim(),
          password,
        })
      );

      const payload = res?.data ?? res;
      const admin: AdminUser = {
        id: Number(payload?.admin?.id ?? 0),
        name: String(payload?.admin?.name ?? 'Admin'),
        email: String(payload?.admin?.email ?? email.trim()),
      };
      const access = String(
        payload?.access ?? payload?.token ?? payload?.access_token ?? ''
      );
      const refresh = String(payload?.refresh ?? '');

      if (!access) {
        throw new Error('Login response did not include an access token.');
      }

      try {
        localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
        localStorage.setItem(ACCESS_TOKEN_KEY, access);
        if (refresh) {
          localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
        }
      } catch {
        // ignore storage errors
      }

      this.currentUser.set(admin);
    } catch (err: unknown) {
      if (err instanceof HttpErrorResponse) {
        const apiMessage =
          err.error?.message ||
          err.error?.detail ||
          err.error?.error ||
          (err.status === 401 ? 'Invalid email or password.' : null);
        throw new Error(
          apiMessage || `Login failed (${err.status || 'network error'}).`
        );
      }
      throw err;
    }
  }

  async resetPassword(_email: string): Promise<void> {
    throw new Error('Password reset is managed by your backend administrator.');
  }

  async logout(): Promise<void> {
    this.currentUser.set(null);
    this.clearStorage();
    await this.router.navigate(['/admin/login']);
  }
}
