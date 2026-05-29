import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface TaskItem {
  id: number;
  title: string;
  description?: string;
  status: string;
  userId?: number;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'https://localhost:7011/api';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/users`);
  }

  getTasksWithUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/tasks/with-users`);
  }

  createTask(task: any): Observable<TaskItem> {
    return this.http.post<TaskItem>(`${this.baseUrl}/tasks`, task);
  }

  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/tasks/${id}`);
  }
  createUser(user: any): Observable<User> {
  return this.http.post<User>(`${this.baseUrl}/users`, user);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/users/${id}`);
  }
  getUsersWithoutTasks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/tasks/without-tasks`);
  }
  updateTask(id: number, task: any) {
    return this.http.put(`${this.baseUrl}/tasks/${id}`, task);
  } 
  getTaskById(id: number) {
    return this.http.get<TaskItem>(`${this.baseUrl}/tasks/${id}`);
  }
}