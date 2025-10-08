import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ListEventComponent } from './list-event/list-event.component';

import { HomeComponent } from './layout/home/home.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'list-event', component: ListEventComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
