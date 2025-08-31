import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './components/auth/register/register.component';
import { LoginComponent } from './components/auth/login/login.component';
import { BookManagementComponent } from './components/admin/book-management/book-management.component';
import { UserManagementComponent } from './components/admin/user-management/user-management.component';

import { BorrowedBooksComponent } from './components/user/borrowed-books/borrowed-books.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { RoleGuard } from './guards/role.guard';
import { BorrowBooksComponent } from './components/user/borrow-books/borrow-books.component';
import { TransactionHistoryComponent } from './components/admin/transaction-history/transaction-history.component';
import { UserDashboardComponent } from './components/user/user-dashboard/user-dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'admin/dashboard', component: DashboardComponent, canActivate: [RoleGuard], data: { expectedRole: 'ADMIN' } },
  { path: 'admin/books', component: BookManagementComponent, canActivate: [RoleGuard], data: { expectedRole: 'ADMIN' } },
  { path: 'admin/users', component: UserManagementComponent, canActivate: [RoleGuard], data: { expectedRole: 'ADMIN' } },
  { path: 'admin/transactions', component: TransactionHistoryComponent, canActivate: [RoleGuard], data: { expectedRole: 'ADMIN' } },

  { path: 'user/userDashboard', component: UserDashboardComponent, canActivate: [RoleGuard], data: { expectedRole: 'USER' } },
  { path: 'user/borrow', component: BorrowBooksComponent, canActivate: [RoleGuard], data: { expectedRole: 'USER' } },
  { path: 'user/borrowedBooks', component: BorrowedBooksComponent, canActivate: [RoleGuard], data: { expectedRole: 'USER' } },

  

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
