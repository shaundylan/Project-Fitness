import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Transaction {
  id?: string | number;
  description?: string;
  amount?: number;
  date?: string;
  createdAt?: string;
  [key: string]: unknown;
}

@Injectable({ providedIn: 'root' })
export class TransactionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api';

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[] | Transaction>(this.baseUrl).pipe(
      map((response) => (Array.isArray(response) ? response : response ? [response] : []))
    );
  }
}
