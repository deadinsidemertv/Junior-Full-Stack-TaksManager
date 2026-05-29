import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { ApiService, User } from '../services/api';

@Component({
  selector: 'app-users',
  templateUrl: './users.html',
  standalone: false,
  styleUrl: './users.css',
})
export class Users implements OnInit {
  users: User[] = [];
  newUser = { name: '', email: '' };

  constructor(
    private api: ApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.api.getUsers().subscribe((data: User[]) => {
      this.ngZone.run(() => {
        this.users = [...data];
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      });
    });
  }

  deleteUser(id: number) {
    this.api.deleteUser(id).subscribe(() => {
      this.ngZone.run(() => {
        this.users = this.users.filter((u: User) => u.id !== id);
        this.cdr.markForCheck();
        this.cdr.detectChanges();
        // двойной удар на случай кэширования
        setTimeout(() => this.cdr.detectChanges(), 0);
      });
    });
  }

  createUser() {
    if (!this.newUser.name.trim() || !this.newUser.email.trim()) return;

    this.api.createUser(this.newUser).subscribe((createdUser: User) => {
      this.ngZone.run(() => {
        this.users = [...this.users, createdUser];
        this.newUser = { name: '', email: '' };
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      });
    });
  }
}