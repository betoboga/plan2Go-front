// src/app/pages/dashboard.component.ts
import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'pla2go-dashboard',
  template: `
    <div class="min-h-screen grid place-items-center">
      <div class="text-center">
        <h1 class="text-3xl font-bold">Bienvenido a Pla2Go</h1>
        <p class="text-slate-600 mt-2">Login correcto ✅</p>
      </div>
    </div>
  `,
})
export class DashboardComponent {}
