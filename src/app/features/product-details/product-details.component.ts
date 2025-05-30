import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss']
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;
  constructor(private productService: ProductService) {this.productService.currentTitle = 'Product Details'; }

  ngOnInit(): void {
    this.productService.selectedProduct$.subscribe(product => {
      this.product = product;
      console.log(this.product);
    });
  }

  value = 0;

  handleMinus() {
    this.value--;
  }
  handlePlus() {
    this.value++;
  }
}
