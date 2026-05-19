import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';
import { StockService } from './stock.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private stockService = inject(StockService);
  private _cartItems = signal<CartItem[]>([]);
  public cartItems = this._cartItems.asReadonly();

  public totalItems = computed(() => 
    this._cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );

  public totalPrice = computed(() => 
    this._cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0)
  );

  public cartTax = computed(() => this.totalPrice() * 0.21);

  public canAddProduct = computed(() => {
    const stock = this.stockService.products();
    const cart = this._cartItems();
    const availability: { [id: number]: boolean } = {};
    stock.forEach(p => {
      const inCart = cart.find(c => c.id === p.id)?.quantity || 0;
      availability[p.id] = inCart < p.stock;
    });
    return availability;
  });

  constructor() {
    effect(() => {
      const currentCart = this._cartItems();
      localStorage.setItem('cart_session', JSON.stringify(currentCart));
      console.log('Persistencia: Carrito actualizado en Storage');
    });
  }

  addToCart(product: Product) {
    if (!this.canAddProduct()[product.id]) return; 

    this._cartItems.update(items => {
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        return items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  removeItem(productId: number) {
    this._cartItems.update(items => items.filter(i => i.id !== productId));
  }
}