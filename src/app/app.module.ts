import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { RegisterComponent } from './components/auth/register/register.component';
import { LoginComponent } from './components/auth/login/login.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HeaderComponent } from './shared/header/header.component';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { BookManagementComponent } from './components/admin/book-management/book-management.component';

import { BookModalComponent } from './components/admin/book-management/book-modal/book-modal.component';
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { UserModalComponent } from './components/admin/user-management/user-modal/user-modal.component';
import { UserManagementComponent } from './components/admin/user-management/user-management.component';
import { TransactionHistoryComponent } from './components/admin/transaction-history/transaction-history.component';
import { BorrowBooksComponent } from './components/user/borrow-books/borrow-books.component';
import { UserDashboardComponent } from './components/user/user-dashboard/user-dashboard.component';
import { CommonModule } from '@angular/common';
import { BorrowedBooksComponent } from './components/user/borrowed-books/borrowed-books.component';




@NgModule({
  declarations: [
    AppComponent,

    HeaderComponent,
    FooterComponent,
    LoginComponent,

    RegisterComponent,
    BookManagementComponent,
    BookModalComponent,
    DashboardComponent,
    UserModalComponent,
    UserManagementComponent,
    TransactionHistoryComponent,
    BorrowBooksComponent,
    UserDashboardComponent,
    BorrowedBooksComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatSelectModule,
    SweetAlert2Module.forRoot(),
    CommonModule,
    MatMenuModule,

    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,

    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
