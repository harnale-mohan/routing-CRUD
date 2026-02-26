import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersDashboardComponent } from './shared/component/users-dashboard/users-dashboard.component';
import { UserFormComponent } from './shared/component/user-form/user-form.component';
import { UserCardComponent } from './shared/component/user-card/user-card.component';

const routes: Routes = [
  {
    path : '',
    redirectTo : 'users',
    pathMatch : 'full'
  },
  {
    path : 'users',
    component : UsersDashboardComponent 
  },
  {
    path : 'users/addUser',
    component : UserFormComponent
  },
  {
    path : 'users/:userId',
    component : UserCardComponent
  },
  {
    path : 'users/:userId/editUser',
    component  : UserFormComponent
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
