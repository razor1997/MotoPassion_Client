import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JourneysComponent } from './components/journeys/journeys.component';
import { CommunityComponent } from './components/community/community.component';
import { InspirationComponent } from './components/inspiration/inspiration.component';
import { PostsComponent }  from './components/posts/posts.component';
import {EventsComponent} from './components/events/events.component';
import { LoginComponent} from './auth/login/login.component';
import { RegisterComponent} from './auth/register/register.component';
import {HomeComponent} from './components/home/home.component';
import {ProfileEditComponent} from './profile/profile-edit/profile-edit.component';
import {ProfileSettingsComponent} from './profile/profile-settings/profile-settings.component';
import {AuthGuard} from './guards/auth.guard';
import {RoleGuard} from './guards/role.guard';
import {AdminPanelComponent} from './components/admin-panel/admin-panel/admin-panel.component';
import {
  InspirationWallPostAddComponent
} from './components/inspiration-wall-post-add/inspiration-wall-post-add.component';
import {InspirationUserPostsComponent} from './components/inspiration-user-posts/inspiration-user-posts.component';
import {EventCreateFormComponent} from './components/event/event-create-form/event-create-form.component';
import {ExpensesPageComponent} from './components/expenses-maintanance/expenses-page/expenses-page.component';
import {VehicleAddComponent} from './components/vehicles/vehicle-add/vehicle-add.component';
import {VehiclesUserListComponent} from './components/vehicles/vehicles-user-list/vehicles-user-list.component';
import {VehicleEditComponent} from './components/vehicles/vehicle-edit/vehicle-edit.component';
import {VehiclePreviewComponent} from './components/vehicles/vehicle-preview/vehicle-preview.component';
import {EventsListComponent} from './components/event/events-list/events-list.component';
import { EventDetailsComponent } from './components/event/event-details/event-details.component';
import {
  EventParticipantDetailsComponent
} from './components/event/event-participant-details/event-participant-details.component';
import {VehiclesBrowseComponent} from './components/vehicles/vehicles-browse/vehicles-browse.component';
import {ExpenseDetailsComponent} from './components/expenses-maintanance/expense-details/expense-details.component';
import {ExpenseEditComponent} from './components/expenses-maintanance/expense-edit/expense-edit.component';
import { InspirationDetailsComponent } from './components/inspiration-details/inspiration-details.component';
import {FuelPricesComponent} from './components/fuel-prices/fuel-prices/fuel-prices.component';
export const routes: Routes = [
  { path: '', component: HomeComponent, canActivate: [AuthGuard] },  // Strona startowa
  { path: 'posts', component: PostsComponent },
  { path: 'events', component: EventsComponent },
  { path: 'event/events-list', component: EventsListComponent },
  { path: 'journeys', component: JourneysComponent },
  { path: 'community', component: CommunityComponent },
  { path: 'inspiration', component: InspirationComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'profile/edit', component: ProfileEditComponent, canActivate: [AuthGuard] },
  { path: 'profile/settings', component: ProfileSettingsComponent },
  { path: 'profile/preferences', component: ProfileSettingsComponent },
  { path: 'inspirations/add', component: InspirationWallPostAddComponent },
  {path: 'inspirations/users', component: InspirationUserPostsComponent },
  {path: 'event/create', component: EventCreateFormComponent },
  { path: 'expenses', component: ExpensesPageComponent },
  { path: 'vehicles/add', component: VehicleAddComponent },
  { path: 'vehicles/user-list', component: VehiclesUserListComponent },
  { path: 'vehicles/edit/:id', component: VehicleEditComponent },
  { path: 'vehicles/preview/:id', component: VehiclePreviewComponent },
  { path: 'vehicles/browse-list', component: VehiclesBrowseComponent },
  { path: 'event/details/:id', component: EventDetailsComponent },
  { path: 'inspiration/:id', component: InspirationDetailsComponent },
  { path: 'fuelPrices', component: FuelPricesComponent },
  {
    path: 'admin/panel',
    component: AdminPanelComponent,
    canActivate: [RoleGuard],
    data: { role: 'Admin' }
  },
  {
    path: 'community/users/:id',
    component: EventParticipantDetailsComponent
  },
  { path: 'expenses', component: ExpensesPageComponent, canActivate: [AuthGuard] },
  { path: 'expenses/details/:id', component: ExpenseDetailsComponent, canActivate: [AuthGuard] },
  { path: 'expenses/edit/:id', component: ExpenseEditComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
