import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  currentTitle = 'Burger App';
  private jsonUrl = 'assets/foodData.json';

  constructor(private http: HttpClient) { }

  private selectedProductSource = new BehaviorSubject<Product | null>(null);
  private selectedCartSource = new BehaviorSubject<Product[]>([]);

  selectedProduct$ = this.selectedProductSource.asObservable();
  selectedCart$ = this.selectedCartSource.asObservable();


  setSelectedToCart(product: Product) {
    const currentCart = this.selectedCartSource.getValue();
    const existingIndex = currentCart.findIndex(p => p.id === product.id);

    if (existingIndex !== -1) {
      currentCart[existingIndex].quantity = (currentCart[existingIndex].quantity ?? 1) + 1;
    } else {
      currentCart.push({ ...product, quantity: 1 });
    }

    this.selectedCartSource.next([...currentCart]);
  }


  updateCart(updatedCart: Product[]) {
    this.selectedCartSource.next([...updatedCart]);
  }


  getAllProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.jsonUrl);
  }


  setSelectedProduct(product: Product) {
    this.selectedProductSource.next(product);
  }


}
