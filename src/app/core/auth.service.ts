import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginPayload, RegisterPayload, LoginResponse, RegisterResponse } from './auth.types';
import { JwtService } from './jwt.service';

const API_BASE = 'http://localhost:3000'; // ajusta a tu back
const TOKEN_KEY = 'pla2go_token';
const USER_KEY  = 'pla2go_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private jwt  = inject(JwtService);

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API_BASE}/auth/login`, payload).pipe(
      tap((res) => {
        localStorage.setItem(TOKEN_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
      }),
    );
  }

  register(payload: RegisterPayload): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${API_BASE}/auth/register`, payload);
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  get isLoggedIn(): boolean {
    const tok = this.token;
    return !!tok && !this.jwt.isExpired(tok);
  }

  get decoded(): any | null {
    const tok = this.token;
    return tok ? this.jwt.decode(tok) : null;
  }

  // útil si quieres leer claim 'sub', 'email', 'roles', etc.
  getClaim<T = any>(name: string): T | null {
    const d = this.decoded;
    return d && name in d ? (d[name] as T) : null;
  }
}
