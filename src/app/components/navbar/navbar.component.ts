import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav class="navbar">
      <h1>Mi Tienda</h1>
      <div class="cart-icon">
        Carrito: <span>{{ cartService.totalItems() }}</span>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex; justify-content: space-between; align-items: center;
      padding: 1rem 2rem; background-color: #74ACDF; color: white;
      font-family: sans-serif;
    }
    h1 { margin: 0; font-size: 1.5rem; }
    .cart-icon span { font-weight: bold; color: #F6B40E; font-size: 1.2rem; }
  `]
})
export class NavbarComponent {
  cartService = inject(CartService);
}