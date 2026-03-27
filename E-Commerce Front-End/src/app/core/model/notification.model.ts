export interface INotification {
  _id: string;
  type: 'low_stock' | 'out_of_stock';
  product: { _id: string; title: string; stock: number };
  message: string;
  isRead: boolean;
  createdAt: string;
}