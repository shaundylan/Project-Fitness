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

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'signup', component: SignupComponent },
	{ path: 'workouts', component: WorkoutsComponent },
	{ path: 'workouts/:slug', component: ProgramComponent },
	{ path: 'nutrition/meal-prep', component: MealPrepComponent },
	{ path: 'nutrition/calories', component: CaloriesComponent },
	{ path: 'community', component: CommunityComponent },
	{ path: 'contact', component: ContactComponent },
	{ path: '**', redirectTo: '' }
];
