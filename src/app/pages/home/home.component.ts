import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { mealPrepPlans, workoutPrograms } from '../../data/mock-data';
import { Transaction, TransactionService } from '../../services/transaction.service';
import { catchError, of, shareReplay } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private readonly transactionService = inject(TransactionService);

  protected readonly programs = workoutPrograms;
  protected readonly meals = mealPrepPlans;
  protected readonly transactions$ = this.transactionService.getTransactions().pipe(
    catchError((error) => {
      console.error('Failed to load transactions', error);
      return of([] as Transaction[]);
    }),
    shareReplay(1)
  );
}
