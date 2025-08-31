import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Transaction, TransactionService } from 'src/app/services/transaction.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

borrowedBooks: any[] = [];
  borrowLimit: number = 5;
  currentUserId: string = 'u1'; 
disableBorrowing:boolean = false;
  constructor(private transactionService: TransactionService,
              private router: Router) { }

  ngOnInit(): void {
    this.loadBorrowedBooks();
  }


  loadBorrowedBooks() {
    this.transactionService.getBorrowedBooksByUser(this.currentUserId)
      .subscribe(data => {
        this.borrowedBooks = data;
        if(this.borrowedBooks.length <=4) {
          this.disableBorrowing = true;
        }
      });
  }

  navigateToBorrow() { 
    this.router.navigate(['/user/borrow']);
  }

  navigateToBorrowed() {
    this.router.navigate(['/user/borrowedBooks']);
  }
}