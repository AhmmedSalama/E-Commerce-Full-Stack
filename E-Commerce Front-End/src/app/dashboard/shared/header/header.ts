import { Component, Output, EventEmitter, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth-service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-dash-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit {
  @Output() toggleSidebar = new EventEmitter<void>();
  unreadCount = 0;

  constructor(
    public authService: AuthService,
    private notifService: NotificationService,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.notifService.getNotifications().subscribe({
      next: (res) => {
        this.unreadCount = res.data.filter(n => !n.isRead).length;
        this._cdr.detectChanges();
      }
    });
  }
}
