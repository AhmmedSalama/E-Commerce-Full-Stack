import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, INotification } from '../../core/services/notification.service';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report.html',
  styleUrl: './report.css'
})
export class Report implements OnInit {
  notifications: INotification[] = [];
  isLoading = true;

  constructor(private notifService: NotificationService, private _cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }

  load() {
    this.isLoading = true;
    this.notifService.getNotifications().subscribe({
      next: (res) => { this.notifications = res.data; this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  markRead(id: string) {
    this.notifService.markOneRead(id).subscribe({
      next: () => {
        const n = this.notifications.find(n => n._id === id);
        if (n) { n.isRead = true; this.notifications = [...this.notifications]; this._cdr.detectChanges(); }
      }
    });
  }

  delete(id: string) {
    this.notifService.deleteNotification(id).subscribe({
      next: () => { this.notifications = this.notifications.filter(n => n._id !== id); this._cdr.detectChanges(); }
    });
  }
}
