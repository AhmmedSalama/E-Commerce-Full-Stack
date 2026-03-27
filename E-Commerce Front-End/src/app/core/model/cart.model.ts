import { IProduct } from './product.model';

export interface CartItem {
  product: IProduct;
  quantity: number;
  priceAtAdding: number;
  isChanged: boolean;
}

export interface ICart {
  _id: string;
  user: string;
  items: CartItem[];
  totalQuantity: number;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}
