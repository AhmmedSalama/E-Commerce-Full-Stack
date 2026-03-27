import { ISubCategory } from './subcategory.model';

export interface ICategory {
  _id: string;
  name: string;
  subCategories?: ISubCategory[];
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}
