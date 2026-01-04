import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { workoutPrograms } from '../../data/mock-data';

@Component({
  selector: 'app-workouts',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './workouts.component.html',
  styleUrl: './workouts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkoutsComponent {
  protected readonly programs = workoutPrograms;
}
