import { Component, OnInit } from '@angular/core';
import { ApiService, User } from '../services/api';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.html',
  standalone: false,
  styleUrl: './task-form.css',
})
export class TaskForm implements OnInit {
  users: User[] = [];
  task: any = {
    id: 0,
    title: '',
    description: '',
    status: 'New',
    userId: null
  };
  isEditMode = false;

  constructor(
    private api: ApiService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Загружаем пользователей
    this.api.getUsers().subscribe(data => {
      this.users = data;
    });

    // Проверяем режим редактирования
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.loadTask(+id);
    }
  }

  loadTask(id: number) {
    this.api.getTaskById(id).subscribe(task => {
      this.task = task;
    });
  }

  submit() {
    if (!this.task.title.trim()) return;

    if (this.isEditMode) {
      this.api.updateTask(this.task.id, this.task).subscribe(() => {
        this.router.navigate(['/tasks']);
      });
    } else {
      this.api.createTask(this.task).subscribe(() => {
        this.router.navigate(['/tasks']);
      });
    }
  }

  goBack() {
    this.router.navigate(['/tasks']);
  }
}