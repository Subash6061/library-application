import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashboardComponent } from './features/home-dashboard/home-dashboard.component';
import { ProductDetailsComponent } from './features/product-details/product-details.component';
import { CartComponent } from './features/cart/cart.component';

const routes: Routes = [{ path: '', component: HomeDashboardComponent },
   { path: 'product/:id', component: ProductDetailsComponent },
   { path: 'cart/:id', component: CartComponent },
{ path: 'home', component: HomeDashboardComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
