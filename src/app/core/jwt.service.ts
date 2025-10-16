// src/app/core/jwt.service.ts
import { Injectable } from '@angular/core';

export type DecodedJwt = {
  exp?: number; // seconds since epoch
  iat?: number;
  [k: string]: any;
};

@Injectable({ providedIn: 'root' })
export class JwtService {
  decode(token: string): DecodedJwt | null {
    try {
      const [, payload] = token.split('.');
      if (!payload) return null;
      const json = atob(this.base64UrlToBase64(payload));
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  isExpired(token: string): boolean {
    const decoded = this.decode(token);
    if (!decoded?.exp) return false; // si no hay exp, asumimos válido (o cámbialo a true si prefieres)
    const nowSec = Math.floor(Date.now() / 1000);
    return decoded.exp <= nowSec;
  }

  private base64UrlToBase64(input: string): string {
    // JWT usa base64url ( -_ ) → base64 ( +/ ) y padding
    let output = input.replace(/-/g, '+').replace(/_/g, '/');
    const pad = output.length % 4;
    if (pad) {
      output += '='.repeat(4 - pad);
    }
    return output;
  }
}
