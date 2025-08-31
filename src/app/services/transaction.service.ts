import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  bookId: string;
  bookTitle: string;
  action: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

   private baseUrl = 'http://localhost:3000/transactions';

  constructor(private http: HttpClient) { }

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.baseUrl);
  }

  getBorrowedBooks(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }
  
  getBorrowedBooksByUser(userId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}?userId=${userId}`);
  }
  
}
