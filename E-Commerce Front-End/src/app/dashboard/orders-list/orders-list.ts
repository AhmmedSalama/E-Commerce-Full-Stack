import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IOrder, OrderStatus } from '../../core/model/order.model';
import { OrderService } from '../../core/services/order-service';
import { EgpPipe } from '../../core/pipes/price.pipe';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EgpPipe],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css'
})
export class OrdersList implements OnInit {
  orders: IOrder[] = [];
  isLoading        = true;
  staticUrl        = environment.staticFilesURL;
  expandedOrders   = new Set<string>();

  // الأدمن يقدر يحدد أي status ما عدا cancelled_by_user (دي بتاعت اليوزر)
  statuses: OrderStatus[] = [
    'pending', 'preparing', 'shipped', 'delivered',
    'cancelled_by_admin', 'rejected'
  ];

  constructor(private orderService: OrderService, private _cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.orderService.getAllOrders().subscribe({
      next: (res) => { this.orders = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: ()    => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  updateStatus(id: string, status: OrderStatus) {
    this.orderService.updateStatus(id, status).subscribe({
      next: (res) => {
        const idx = this.orders.findIndex(o => o._id === id);
        if (idx !== -1) { this.orders[idx] = { ...res.data }; this.orders = [...this.orders]; this._cdr.detectChanges(); }
      }
    });
  }

  deleteOrder(id: string) {
    if (!confirm('Delete this order?')) return;
    this.orderService.deleteOrder(id).subscribe({
      next: () => { this.orders = this.orders.filter(o => o._id !== id); this._cdr.detectChanges(); }
    });
  }

  toggleDetails(id: string) {
    this.expandedOrders.has(id) ? this.expandedOrders.delete(id) : this.expandedOrders.add(id);
    this._cdr.detectChanges();
  }

  isExpanded(id: string): boolean { return this.expandedOrders.has(id); }

  // label للعرض في الجدول
  statusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      pending:            'Pending',
      preparing:          'Preparing',
      shipped:            'Shipped',
      delivered:          'Delivered',
      cancelled_by_user:  'Cancelled by user',
      cancelled_by_admin: 'Cancelled by admin',
      rejected:           'Rejected',
    };
    return labels[status] ?? status;
  }

  // CSS class للـ select
  statusSelectClass(status: OrderStatus): string {
    if (status === 'cancelled_by_user' || status === 'cancelled_by_admin') return 'status-select--cancelled';
    return `status-select--${status}`;
  }
}