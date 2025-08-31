import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { BookService } from 'src/app/services/book.service';
import Swal from 'sweetalert2';

interface Book {
  id: number;
  title: string;
  author: string;
  copies: number;
}

interface Transaction {
  id?: number;
  user: string;
  book: string;
  borrowDate: string;
  returnDate: string;
  status: string;
  title: string;
  author: string;
}

@Component({
  selector: 'app-borrow-books',
  templateUrl: './borrow-books.component.html',
  styleUrls: ['./borrow-books.component.scss']
})
export class BorrowBooksComponent implements OnInit {

  books: Book[] = [];
  userName: string = JSON.parse(localStorage.getItem('currentUser') || '{}').name || 'Guest';


  constructor(private http: HttpClient, private authService: AuthService, private router: Router, private bookService: BookService) { }

  ngOnInit(): void {
    this.loadBooks();


    this.bookService.booksChanged$.subscribe(() => {
      this.loadBooks();
    });

  }

  loadBooks() {
    this.http.get<Book[]>('http://localhost:3000/books')
      .subscribe(data => {
        this.books = data;
        console.log('Books loaded:', this.books);
      });
  }

  borrowBook(book: Book) {
    console.log(book);
    if (book.copies <= 0) {
      Swal.fire({
        title: 'No Copies Available',
        text: 'Sorry, this book is currently unavailable.',
        icon: 'error',
      });
      return;
    }

    const borrowDate = new Date().toISOString().split('T')[0];
    const transaction: Transaction = {
      user: this.userName,
      book: book.title,
      borrowDate,
      returnDate: '',
      status: 'Pending',
      title: book.title,
      author: book.author,
    };

    this.http.post('http://localhost:3000/transactions', transaction)
      .subscribe(() => {
        Swal.fire({
          text: 'You have successfully borrowed the book.',
          icon: 'success',

        });

        const updatedBook = { ...book, copies: book.copies - 1 };
        this.http.put(`http://localhost:3000/books/${book.id}`, updatedBook)
          .subscribe(() => this.loadBooks());
      });
  }

  goBack() {
    this.router.navigate(['user/userDashboard']);
  }




}
