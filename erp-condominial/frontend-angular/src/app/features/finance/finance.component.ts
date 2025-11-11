import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-finance',
  template: `
  <div class="card">
    <h2 style="margin-top:0;">Financeiro</h2>
    <p>Área restrita a Admin.</p>
  </div>
  `
})
export class FinanceComponent {}


