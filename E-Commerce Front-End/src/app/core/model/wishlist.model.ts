import { IProduct } from './product.model';

export interface WishlistItem {
  product: IProduct;
  priceAtAdding: number;
  addedAt: string;
}

export interface IWishlist {
  _id: string;
  user: string;
  items: WishlistItem[];
  createdAt: string;
  updatedAt: string;
}
