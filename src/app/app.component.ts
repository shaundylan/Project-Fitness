import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService, AuthUser } from './services/auth.service';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  private readonly authService = inject(AuthService);

  readonly brand = 'ShaunFitness';
  readonly user$: Observable<AuthUser | null> = this.authService.user$;

  ngOnInit(): void {
    if (this.authService.getToken()) {
      this.authService.fetchProfile().subscribe({
        error: () => this.authService.logout()
      });
    }
  }

  protected logout(): void {
    this.authService.logout();
  }
}
