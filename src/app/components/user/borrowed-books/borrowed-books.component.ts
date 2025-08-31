import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { BookService } from 'src/app/services/book.service';
import Swal from 'sweetalert2';

interface BorrowedBook {
  id: number;
  title: string;
  author: string;
  borrowDate: string;
  returnDate: string;
  status: string;
  userId: number;
  copies?: number;
}


@Component({
  selector: 'app-borrowed-books',
  templateUrl: './borrowed-books.component.html',
  styleUrls: ['./borrowed-books.component.scss']
})
export class BorrowedBooksComponent implements OnInit {

  bookData: BorrowedBook[] = [];
  displayedColumns: string[] = ['title', 'author', 'borrowDate', 'returnDate', 'status', 'action'];
  dataSource = new MatTableDataSource<BorrowedBook>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private http: HttpClient, private authService: AuthService,
    private router: Router,
    private bookService: BookService) { }

  ngOnInit(): void {
    this.loadBorrowedBooks();
  }

  loadBorrowedBooks() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return;

    const userId = currentUser.id;
    console.log('Current userId:', userId);

    this.http.get<BorrowedBook[]>(`http://localhost:3000/transactions?userId=${userId}`)
      .subscribe({
        next: (data) => {
          console.log('Borrowed books:', data);
          this.bookData = data;
          this.dataSource.data = data;
          this.dataSource.paginator = this.paginator;
           if(this.dataSource.data.length === 0) {
                 Swal.fire({
                   icon: 'info',
                   title: 'No Books Found',
                   text: 'There are no borrowed books available to display.',
                 })
                  }
        },
        error: (err) => console.error('Error loading borrowed books:', err)
      });
  }



  goBack() {
    this.router.navigate(['user/userDashboard']);
  }




  returnBook(book: any) {
  this.bookService.deleteBorrowedBook(book.id).subscribe(() => {
    this.bookData = this.bookData.filter(b => b.id !== book.id);
    Swal.fire({
      title: 'Success',
      text: 'Book returned successfully',
      icon: 'success'
    })

    this.bookService.getBookByTitle(book.title).subscribe((books) => {
      if (books.length > 0) {
        let book = books[0];
        let updatedCopies = book.copies + 1;
        this.bookService.updateBookCopies(book.id, updatedCopies).subscribe(() => {
          console.log('Book copies updated');
        });
      }
    });

      this.loadBorrowedBooks();
  });
}


}

