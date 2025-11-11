import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
  <div style="display:flex;min-height:100vh;">
    <aside style="width:260px;padding:16px;" class="card">
      <h2>ERP Condominial</h2>
      <nav>
        <a routerLink="/" style="display:block;margin:8px 0;">Dashboard</a>
        <a routerLink="/contracts" style="display:block;margin:8px 0;">Contratos</a>
        <a routerLink="/finance" style="display:block;margin:8px 0;">Financeiro</a>
        <a routerLink="/maintenance" style="display:block;margin:8px 0;">Manutenção</a>
        <a routerLink="/auth" style="display:block;margin:8px 0;">Login</a>
      </nav>
    </aside>
    <main style="flex:1;padding:24px;">
      <router-outlet />
    </main>
  </div>
  `
})
export class AppComponent {}


