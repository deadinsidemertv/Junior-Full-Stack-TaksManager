import { Component, OnInit, NgZone, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { ApiService } from '../services/api';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css'],
})
export class Tasks implements OnInit, OnDestroy {
  tasks: any[] = [];
  usersWithoutTasks: any[] = [];
  mode: 'tasks' | 'users' = 'tasks';
  private subscriptions = new Subscription();

  constructor(
    private api: ApiService,
    public router: Router,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    const sub = this.api.getTasksWithUsers().subscribe(data => {
      this.ngZone.run(() => {
        this.usersWithoutTasks = [];
        this.tasks = data;
        this.mode = 'tasks';
        // Принудительно помечаем всё дерево компонента для проверки
        this.cdr.markForCheck();
        // Дополнительно запускаем детекцию прямо сейчас
        this.cdr.detectChanges();
      });
    });
    this.subscriptions.add(sub);
  }

  loadUsersWithoutTasks() {
    const sub = this.api.getUsersWithoutTasks().subscribe(data => {
      this.ngZone.run(() => {
        this.tasks = [];
        this.usersWithoutTasks = data;
        this.mode = 'users';
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      });
    });
    this.subscriptions.add(sub);
  }

  deleteTask(id: number) {
    const sub = this.api.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
    this.subscriptions.add(sub);
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }

  editTask(id: number) {
    this.router.navigate(['/tasks/edit', id]);
  }
}