import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { BookModalComponent } from './book-modal/book-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { BookService } from 'src/app/services/book.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

export interface Book {
  id: number;
  title: string;
  author: string;
  copies: number;
}

@Component({
  selector: 'app-book-management',
  templateUrl: './book-management.component.html',
  styleUrls: ['./book-management.component.scss']
})
export class BookManagementComponent implements OnInit {

  displayedColumns: string[] = [ 'title', 'author', 'copies', 'actions'];
  dataSource!: MatTableDataSource<Book>;

  constructor(private dialog: MatDialog,
    private bookService: BookService,
    private router: Router) { }


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  books: Book[] = [];

  ngOnInit(): void {
    this.loadBooks();
  }



  loadBooks() {
    this.bookService.getBooks().subscribe((books: any[]) => {
      this.books = books.map(b => ({ ...b, id: String(b.id) }));
      this.dataSource = new MatTableDataSource(this.books);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  addBook() {
    const dialogRef = this.dialog.open(BookModalComponent, {
      width: '400px',
      data: { mode: 'add' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const newBook = { id: this.books.length + 1, ...result };
        this.books.push(newBook);
        this.dataSource.data = [...this.books];
      }
    });
  }

  editBook(book: any) {
    const dialogRef = this.dialog.open(BookModalComponent, {
      width: '400px',
      data: { mode: 'edit', book }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {

        this.bookService.editBook(book.id, result).subscribe({
          next: (res) => {
            const index = this.books.findIndex(b => b.id === book.id);
            if (index !== -1) {
              this.books[index] = { ...book, ...result };
              this.dataSource.data = [...this.books];
            }
          },
          error: (err) => console.error(err)
        });
      }
    });
  }





  deleteBook(book: any) {
    Swal.fire({
      title: `Are you sure you want to delete "${book.title}"?`,
      text: "This action cannot be undone!",
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.bookService.deleteBook(book.id).subscribe({
          next: () => {
            this.books = this.books.filter(b => b.id !== book.id);
            this.dataSource.data = [...this.books];
            Swal.fire(
              'Deleted!',
              `"${book.title}" has been deleted.`,
              'success'
            );
          },
          error: (err) => {
            console.error(err);
            Swal.fire(
              'Error!',
              'Something went wrong while deleting the book.',
              'error'
            );
          }
        });
      }
    });
  }


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  goBack() {
    this.router.navigate(['admin/dashboard']);
  }
}
