import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Tasks } from './tasks/tasks';
import { TaskForm } from './task-form/task-form';
import { Users } from './users/users'; 

const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' }, // главная страница
  { path: 'tasks/new', component: TaskForm },
  { path: 'tasks/edit/:id', component: TaskForm },
  { path: 'tasks', component: Tasks },
  { path: 'users', component: Users },
  { path: '', redirectTo: 'tasks', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }