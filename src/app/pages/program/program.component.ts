import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { programMap, workoutPrograms } from '../../data/mock-data';

@Component({
  selector: 'app-program',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './program.component.html',
  styleUrl: './program.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgramComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly program = computed(() => {
    const slug = this.route.snapshot.paramMap.get('slug') ?? 'daily-plan';
    return programMap[slug] ?? workoutPrograms[0];
  });

  protected readonly alternates = workoutPrograms.slice(0, 3);
}
