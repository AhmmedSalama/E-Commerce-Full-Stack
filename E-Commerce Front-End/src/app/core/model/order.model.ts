export type OrderStatus =
  | 'pending'
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'cancelled_by_user'   // ← جديد
  | 'cancelled_by_admin'  // ← جديد
  | 'rejected';

export interface IOrderProduct {
  product: {
    _id: string;
    title: string;
    image: string;
    price: number;
  };
  quantity: number;
  priceAtOrdering: number;
}

export interface IOrder {
  _id: string;
  user?: { _id: string; name: string; email: string };
  products: IOrderProduct[];
  totalPrice: number;
  shippingAddress: { street: string; city: string; governorate: string };
  phone: string;
  status: OrderStatus;
  orderedAt: string;
  createdAt: string;
  updatedAt: string;
}