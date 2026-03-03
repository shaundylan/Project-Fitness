import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { WorkoutsComponent } from './pages/workouts/workouts.component';
import { ProgramComponent } from './pages/program/program.component';
import { MealPrepComponent } from './pages/nutrition/meal-prep.component';
import { CaloriesComponent } from './pages/nutrition/calories.component';
import { CommunityComponent } from './pages/community/community.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/auth/login.component';
import { SignupComponent } from './pages/auth/signup.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
	{ path: '', component: HomeComponent, canActivate: [authGuard] },
	{ path: 'login', component: LoginComponent },
	{ path: 'signup', component: SignupComponent },
	{ path: 'workouts', component: WorkoutsComponent, canActivate: [authGuard] },
	{ path: 'workouts/:slug', component: ProgramComponent, canActivate: [authGuard] },
	{ path: 'nutrition/meal-prep', component: MealPrepComponent, canActivate: [authGuard] },
	{ path: 'nutrition/calories', component: CaloriesComponent, canActivate: [authGuard] },
	{ path: 'community', component: CommunityComponent, canActivate: [authGuard] },
	{ path: 'contact', component: ContactComponent, canActivate: [authGuard] },
	{ path: '**', redirectTo: '' }
];
