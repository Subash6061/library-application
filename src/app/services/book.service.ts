import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
export interface Book {
  id: number;
  title: string;
  author: string;
  copies: number;
  availableCopies: number;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private baseUrl = 'http://localhost:3000/books'; // Replace with your backend URL
  private transUrl = 'http://localhost:3000/transactions';


  constructor(private http: HttpClient) { }

  getBooks(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  addBook(book: any): Observable<any> {
    return this.http.post(this.baseUrl, book);
  }


  editBook(id: string, book: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, book);
  }


  deleteBook(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }



  private booksChanged = new BehaviorSubject<void>(undefined);
  booksChanged$ = this.booksChanged.asObservable();


  notifyChange() {
    this.booksChanged.next();
  }


  ////////

  deleteBorrowedBook(id: string) {
    return this.http.delete(`${this.transUrl}/${id}`);
  }


  getBookByTitle(title: string) {
    return this.http.get<any[]>(`${this.baseUrl}/books?title=${title}`);
  }


  updateBookCopies(bookId: string, newCopies: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${bookId}`, { copies: newCopies });
  }





}
