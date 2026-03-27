export interface IOverview {
  _id: string;
  user?: { _id: string; name: string };
  product?: { _id: string; title: string };
  message: string;
  rating?: number;
  isApproved: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}
