import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class StockService {
  
  // Estado base con las cantidades actuales del backend [cite: 292]
  public products = signal<Product[]>([
    { id: 1, name: 'Monitor 24"', price: 150000, stock: 5 },
    { id: 2, name: 'Teclado Mecánico', price: 45000, stock: 2 },
    { id: 3, name: 'Mouse Inalámbrico', price: 15000, stock: 0 } // Stock 0 para probar el bloqueo
  ]);

  // Método para ajustar existencias cuando se concreta una venta o ingreso [cite: 293]
  updateStock(id: number, quantity: number) {
    this.products.update(items =>
      items.map(item =>
        item.id === id ? { ...item, stock: item.stock - quantity } : item
      )
    );
  }
}