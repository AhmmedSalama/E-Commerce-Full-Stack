export interface Phone {
  number: string;
  isDefault: boolean;
  isDeleted: boolean;
}

export interface Address {
  street: string;
  city: string;
  governorate: string;
  isDefault: boolean;
  isDeleted: boolean;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  phones: Phone[];
  addresses: Address[];
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DecodedToken {
  id: string;
  name: string;
  role: 'user' | 'admin';
  iat: number;
  exp: number;
}