import { ICategory } from './category.model';
import { ISubCategory } from './subcategory.model';

export interface IProduct {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  price: number;
  stock: number;
  image: string;
  images: string[];
  category: ICategory;
  subCategory: ISubCategory;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}
