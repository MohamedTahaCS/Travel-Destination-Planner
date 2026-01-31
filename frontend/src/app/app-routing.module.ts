import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AddDestinationsComponent } from './components/admin/add-destinations.component';
import { ApprovedDestinationsComponent } from './components/admin/approved-destinations.component';
import { UserDashboardComponent } from './components/user/user-dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'admin', redirectTo: '/admin/add', pathMatch: 'full' },
  { path: 'admin/add', component: AddDestinationsComponent, canActivate: [AdminGuard] },
  { path: 'admin/approved', component: ApprovedDestinationsComponent, canActivate: [AdminGuard] },
  { path: 'user', component: UserDashboardComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
