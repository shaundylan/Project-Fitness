import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { calorieDays } from '../../data/mock-data';

@Component({
  selector: 'app-calories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calories.component.html',
  styleUrl: './calories.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CaloriesComponent {
  protected readonly days = calorieDays;

  protected total(day: (typeof calorieDays)[number], key: 'protein' | 'carbs' | 'fats'): number {
    return day.meals.reduce((total, meal) => total + meal[key], 0);
  }
}
