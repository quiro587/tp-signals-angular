import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CheckoutComponent } from './components/checkout/checkout.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, ProductListComponent, CheckoutComponent],
  template: `
    <app-navbar></app-navbar>
    
    <main class="container">
      <div class="layout-grid">
        
        <section class="catalog">
          <h2>Catálogo de Productos</h2>
          <app-product-list></app-product-list>
        </section>

        <aside class="sidebar">
          <app-checkout></app-checkout>
        </aside>

      </div>
    </main>
  `,
  styles: [`
    .container { 
      padding: 2rem; 
      max-width: 1200px; 
      margin: 0 auto; 
      font-family: sans-serif; 
    }
    .layout-grid { 
      display: grid; 
      grid-template-columns: 2fr 1fr; 
      gap: 2rem; 
    }
    h2 { 
      color: #74ACDF; 
      border-bottom: 2px solid #F6B40E; 
      padding-bottom: 0.5rem;
    }
    @media (max-width: 768px) {
      .layout-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AppComponent {}