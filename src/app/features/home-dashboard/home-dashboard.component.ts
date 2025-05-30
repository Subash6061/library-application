import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/core/models/product.model';
import { ProductService } from 'src/app/core/services/product.service';

@Component({
  selector: 'app-home-dashboard',
  templateUrl: './home-dashboard.component.html',
  styleUrls: ['./home-dashboard.component.scss']
})
export class HomeDashboardComponent implements OnInit {
public data:any;
searchQuery: string = '';

  filteredData: any[]=[];

  constructor(  private productService: ProductService,  private router: Router,) { this.productService.currentTitle = 'Burger Queen';}

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe((data:any)=>{
      console.log(data);
      this.data = data;
      this.filteredData = [...data];
    })
  }


   goToProduct(product: Product) {
    console.log(product);
    this.productService.setSelectedProduct(product);
    this.router.navigate(['/product', product.id]);
  }

     goToCart(product: Product) {
         console.log(product);
         this.productService.setSelectedToCart(product);
    this.router.navigate(['/cart', product.id]);
  }


}