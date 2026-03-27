import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IOrder, OrderStatus } from '../../core/model/order.model';
import { IProduct } from '../../core/model/product.model';
import { EgpPipe } from '../../core/pipes/price.pipe';
import { environment } from '../../../environments/environment';
import { OrderService } from '../../core/services/order-service';
import { UserService } from '../../core/services/user-service';
import { ProductService } from '../../core/services/product-service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, EgpPipe],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class Order implements OnInit {
  orders: IOrder[]          = [];
  isLoading                 = true;
  showForm                  = false;
  form!: FormGroup;
  isSubmitting              = false;
  errorMsg                  = '';
  staticUrl                 = environment.staticFilesURL;
  expandedOrders            = new Set<string>();
  editingOrderId: string | null = null;
  editForm!: FormGroup;
  isUpdating                = false;
  editErrorMsg              = '';
  searchQuery               = '';
  searchResults: IProduct[] = [];
  isSearching               = false;

  constructor(
    private orderService: OrderService,
    private userService: UserService,
    private productService: ProductService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private _cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      street:      ['', Validators.required],
      city:        ['', Validators.required],
      governorate: ['', Validators.required],
      phones:      this.fb.array([this.newPhone()]),
    });

    this.editForm = this.fb.group({
      street:      ['', Validators.required],
      city:        ['', Validators.required],
      governorate: ['', Validators.required],
      phone:       ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      products:    this.fb.array([]),
    });

    this.userService.getProfile().subscribe({
      next: (res) => {
        const user = res.data;
        const defaultAddress = user.addresses?.find(a => a.isDefault) ?? user.addresses?.[0];
        const defaultPhone   = user.phones?.find(p => p.isDefault)   ?? user.phones?.[0];
        if (defaultAddress)
          this.form.patchValue({ street: defaultAddress.street, city: defaultAddress.city, governorate: defaultAddress.governorate });
        if (defaultPhone) this.phones.at(0).patchValue({ number: defaultPhone.number });
        this._cdr.detectChanges();
      }
    });

    this.route.queryParams.subscribe(params => {
      if (params['new'] === 'true') { this.showForm = true; this._cdr.detectChanges(); }
    });

    this.loadOrders();
  }

  newPhone() {
    return this.fb.group({ number: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]] });
  }
  get phones()       { return this.form.get('phones') as FormArray; }
  get editProducts() { return this.editForm.get('products') as FormArray; }
  addPhone()             { this.phones.push(this.newPhone()); }
  removePhone(i: number) { if (this.phones.length > 1) this.phones.removeAt(i); }

  newProductRow(productId: string, title: string, image: string, qty: number, price: number) {
    return this.fb.group({
      product:         [productId, Validators.required],
      title:           [title],
      image:           [image],
      quantity:        [qty, [Validators.required, Validators.min(1)]],
      priceAtOrdering: [price],
    });
  }

  loadOrders() {
    this.isLoading = true;
    this.orderService.getMyOrders().subscribe({
      next: (res) => { this.orders = res.data; this.isLoading = false; this._cdr.detectChanges(); },
      error: ()    => { this.isLoading = false; this._cdr.detectChanges(); }
    });
  }

  placeOrder() {
    if (this.form.invalid) return;
    this.isSubmitting = true;
    this.errorMsg = '';
    const { street, city, governorate, phones } = this.form.value;
    const phone = phones[0]?.number;
    this.orderService.createOrder({ shippingAddress: { street, city, governorate }, phone }).subscribe({
      next: () => {
        this.showForm = false;
        while (this.phones.length > 1) this.phones.removeAt(1);
        this.phones.at(0).reset();
        this.isSubmitting = false;
        this.loadOrders();
      },
      error: (err: any) => { this.errorMsg = err.error?.message || 'Order failed'; this.isSubmitting = false; this._cdr.detectChanges(); }
    });
  }

  startEdit(order: IOrder) {
    this.editingOrderId = order._id;
    this.editErrorMsg   = '';
    this.searchQuery    = '';
    this.searchResults  = [];
    this.editForm.patchValue({
      street:      order.shippingAddress?.street      || '',
      city:        order.shippingAddress?.city        || '',
      governorate: order.shippingAddress?.governorate || '',
      phone:       order.phone                        || '',
    });
    while (this.editProducts.length) this.editProducts.removeAt(0);
    for (const item of order.products) {
      this.editProducts.push(this.newProductRow(
        item.product._id, item.product.title, item.product.image, item.quantity, item.priceAtOrdering
      ));
    }
    this._cdr.detectChanges();
  }

  cancelEdit() {
    this.editingOrderId = null;
    this.editErrorMsg   = '';
    this.searchResults  = [];
    this._cdr.detectChanges();
  }

  increaseQty(i: number) {
    const ctrl = this.editProducts.at(i).get('quantity')!;
    ctrl.setValue(ctrl.value + 1);
  }

  decreaseQty(i: number) {
    const ctrl = this.editProducts.at(i).get('quantity')!;
    if (ctrl.value > 1) ctrl.setValue(ctrl.value - 1);
  }

  removeProduct(i: number) {
    if (this.editProducts.length > 1) { this.editProducts.removeAt(i); }
    else { this.editErrorMsg = 'Order must have at least one product'; }
    this._cdr.detectChanges();
  }

  onSearch() {
    const q = this.searchQuery.trim();
    if (!q) { this.searchResults = []; return; }
    this.isSearching = true;
    this.productService.getProducts({ search: q }).subscribe({
      next: (res: { message: string; data: IProduct[] }) => {
        const existingIds = this.editProducts.controls.map(c => c.get('product')?.value);
        this.searchResults = res.data.filter(p => !existingIds.includes(p._id));
        this.isSearching   = false;
        this._cdr.detectChanges();
      },
      error: () => { this.isSearching = false; this._cdr.detectChanges(); }
    });
  }

  addProductFromSearch(product: IProduct) {
    this.editProducts.push(this.newProductRow(product._id, product.title, product.image, 1, product.price));
    this.searchResults = [];
    this.searchQuery   = '';
    this._cdr.detectChanges();
  }

  saveEdit(orderId: string) {
    if (this.editForm.invalid) return;
    if (this.editProducts.length === 0) { this.editErrorMsg = 'Order must have at least one product'; return; }
    this.isUpdating   = true;
    this.editErrorMsg = '';
    const { street, city, governorate, phone, products } = this.editForm.value;
    const productsPayload = products.map((p: any) => ({ product: p.product, quantity: p.quantity }));
    this.orderService.updateMyOrder(orderId, {
      shippingAddress: { street, city, governorate }, phone, products: productsPayload,
    }).subscribe({
      next: (res) => {
        const idx = this.orders.findIndex(o => o._id === orderId);
        if (idx !== -1) this.orders[idx] = res.data;
        this.orders = [...this.orders];
        this.editingOrderId = null;
        this.isUpdating     = false;
        this._cdr.detectChanges();
      },
      error: (err: any) => { this.editErrorMsg = err.error?.message || 'Update failed'; this.isUpdating = false; this._cdr.detectChanges(); }
    });
  }

  cancelOrder(id: string) {
    if (!confirm('Cancel this order?')) return;
    this.orderService.cancelOrder(id).subscribe({ next: () => this.loadOrders() });
  }

  deleteOrder(id: string) {
    if (!confirm('Remove this order?')) return;
    this.orderService.deleteMyOrder(id).subscribe({
      next: () => { this.orders = this.orders.filter(o => o._id !== id); this.expandedOrders.delete(id); this._cdr.detectChanges(); }
    });
  }

  toggleDetails(id: string) {
    this.expandedOrders.has(id) ? this.expandedOrders.delete(id) : this.expandedOrders.add(id);
    this._cdr.detectChanges();
  }

  // ─── Status helpers ───────────────────────────────────────────────────────
  isCancelled(status: OrderStatus): boolean {
    return status === 'cancelled_by_user' || status === 'cancelled_by_admin';
  }

  // label عربي/إنجليزي للـ status
  statusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      pending:            'Pending',
      preparing:          'Preparing',
      shipped:            'Shipped',
      delivered:          'Delivered',
      cancelled_by_user:  'Cancelled by you',
      cancelled_by_admin: 'Cancelled by admin',
      rejected:           'Rejected',
    };
    return labels[status] ?? status;
  }

  // CSS class للـ badge
  statusClass(status: OrderStatus): string {
    if (status === 'cancelled_by_user' || status === 'cancelled_by_admin') return 'status--cancelled';
    return `status--${status}`;
  }

  canEdit(status: OrderStatus):   boolean { return ['pending', 'preparing'].includes(status); }
  canDelete(status: OrderStatus): boolean { return ['cancelled_by_user', 'cancelled_by_admin', 'delivered', 'rejected'].includes(status); }

  isExpanded(id: string): boolean { return this.expandedOrders.has(id); }
}