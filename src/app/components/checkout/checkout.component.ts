import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  template: `
    <div class="summary">
      <h3>Resumen de Compra</h3>
      
      @if (cartService.totalItems() > 0) {
        <div class="cart-items">
          @for (item of cartService.cartItems(); track item.id) {
            <div class="item">
              <span>{{ item.name }} (x{{ item.quantity }})</span>
              <button class="btn-remove" (click)="cartService.removeItem(item.id)">Quitar</button>
            </div>
          }
        </div>
      } @else {
        <p class="empty-msg">Tu carrito está esperando ser llenado.</p>
      }

      <div class="totals">
        <p>Subtotal: \${{ cartService.totalPrice() }}</p>
        <p>IVA (21%): \${{ cartService.cartTax() }}</p>
        <hr>
        <h2>Total: \${{ cartService.totalPrice() + cartService.cartTax() }}</h2>
        <button class="btn-confirm" [disabled]="cartService.totalItems() === 0">Confirmar Pedido</button>
      </div>
    </div>
  `,
  styles: [`
    .summary { 
      border: 1px solid #74ACDF; padding: 1.5rem; 
      background-color: #ffffff; font-family: sans-serif;
    }
    .item { 
      display: flex; justify-content: space-between; align-items: center; 
      margin-bottom: 0.8rem; border-bottom: 1px solid #eeeeee; padding-bottom: 0.5rem;
    }
    .btn-remove { background-color: #ff4d4d; color: white; border: none; padding: 0.3rem 0.6rem; cursor: pointer; }
    .totals { margin-top: 1.5rem; }
    hr { border: 1px solid #74ACDF; }
    .btn-confirm { 
      background-color: #74ACDF; color: white; border: none; 
      padding: 0.8rem; width: 100%; font-size: 1.1rem; cursor: pointer; font-weight: bold;
    }
    .btn-confirm:disabled { background-color: #cccccc; cursor: not-allowed; }
    .empty-msg { font-style: italic; color: #666666; }
  `]
})
export class CheckoutComponent {
  cartService = inject(CartService);
}