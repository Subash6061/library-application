import { Component, OnInit } from '@angular/core';
import { Console } from 'console';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  product: any[] = [];
  cartItems: any[] = [];

  subtotal: number = 0;
  discount: number = 0;
  total: number = 0;

  constructor(private productService: ProductService) { this.productService.currentTitle = 'cart'; }


  ngOnInit(): void {
    this.productService.selectedCart$.subscribe(products => {
      this.product = [...products];
      console.log(this.product);
      this.cartItems = this.product;
      console.log(this.cartItems);
      this.calculateTotals();

    });
  }


  incrementQuantity(index: number): void {
    console.log(index);
    this.product[index].quantity++;
    this.productService.updateCart(this.product);
    this.calculateTotals();
  }

  decrementQuantity(index: number): void {
    if (this.product[index].quantity > 1) {
      this.product[index].quantity--;
      this.productService.updateCart(this.product);
      this.calculateTotals();
    }

  }

  calculateTotals(): void {
    this.subtotal = this.product.reduce((sum, item) => sum + item.price * item.quantity, 0);
    console.log(this.subtotal);
    this.discount = this.subtotal > 1000 ? 100 : 0;
    console.log(this.discount);
    this.total = this.subtotal - this.discount;
    console.log(this.total);
  }



  closeCard(i: number): void {
    this.product.splice(i, 1);
    this.calculateTotals();
  }

  buyNow() {
    const payload = {
      items: this.cartItems.map(item => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity
      })),
      totalAmount: this.cartItems.reduce((sum, item) => sum + item.price * item.quantity - this.discount, 0)
    };



    //Once the "Buy Now" button is clicked,log the JSON response to the console.Here i written the logic
    console.log('Buy Now :', JSON.stringify(payload, null, 2));
    console.log('Buy Now :', payload);
  }


}
