import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // запросы к серверу
import { FormsModule } from '@angular/forms'; // работа с формами

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Tasks } from './tasks/tasks';
import { TaskForm } from './task-form/task-form';
import { Users } from './users/users';

@NgModule({
  declarations: [App, Tasks, TaskForm, Users],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
