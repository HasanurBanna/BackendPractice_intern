export interface IProduct {
  _id?: string;

  name: string;
  slug: string;
  description: string;

  sku: string;
  barcode?: string;

  category: string;
  brand?: string;

  price: number;
  discountPrice?: number;

  stock: number;

  images: string[];

  tags?: string[];

  isActive: boolean;
  isDeleted: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}
