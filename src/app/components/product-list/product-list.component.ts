import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { StockService } from '../../services/stock.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  template: `
    <section class="catalog">
      @for (product of stockService.products(); track product.id) {
        <div class="product-item">
          <h3>{{ product.name }}</h3>
          <p>Precio: \${{ product.price }}</p>
          <p>Stock disponible: {{ product.stock }}</p>
          
          <button 
            (click)="cartService.addToCart(product)"
            [disabled]="!cartService.canAddProduct()[product.id]">
            Agregar al Carrito
          </button>
        </div>
      }
    </section>
  `,
  styles: [`
    .catalog { display: flex; gap: 1rem; flex-wrap: wrap; font-family: sans-serif; }
    .product-item { 
      border: 1px solid #74ACDF; 
      padding: 1rem; min-width: 200px;
      background-color: #ffffff; color: #333;
    }
    button { 
      background-color: #F6B40E; border: none; padding: 0.5rem 1rem; 
      font-weight: bold; cursor: pointer; margin-top: 10px; width: 100%;
    }
    button:disabled { background-color: #cccccc; cursor: not-allowed; }
  `]
})
export class ProductListComponent {
  cartService = inject(CartService);
  stockService = inject(StockService);
}