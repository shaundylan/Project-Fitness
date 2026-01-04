import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { mealPrepPlans } from '../../data/mock-data';

@Component({
  selector: 'app-meal-prep',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meal-prep.component.html',
  styleUrl: './meal-prep.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MealPrepComponent {
  protected readonly plans = mealPrepPlans;
}
