import { ICategory } from './category.model';

export interface ISubCategory {
  _id: string;
  name: string;
  parentCategory: ICategory;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}
