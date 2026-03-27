import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IUser } from '../../core/model/user.model';
import { UserService } from '../../core/services/user-service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css'
})
export class UsersList implements OnInit {
  users: IUser[] = [];
  isLoading = true;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getAllUsers().subscribe({
      next: (res) => { this.users = res.data; this.isLoading = false; },
      error: () => { this.isLoading = false; }
    });
  }

  deleteUser(id: string) {
    if (!confirm('Are you sure?')) return;
    this.userService.deleteUser(id).subscribe({
      next: () => { this.users = this.users.filter(u => u._id !== id); }
    });
  }
}