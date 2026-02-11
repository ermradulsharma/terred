import { StaticImageData } from 'next/image';
import { ReactNode } from 'react';

export interface ITypo {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  stock: number;
  discountPrice: number;
  sale?: string;
  colors?: string[];
  spacification?: string[];
  posterImageUrl: string | StaticImageData;
  posterImagePublicId: string;
  hoverImageUrl: string;
  hoverImagePublicId: string;
  productImages: any[];
  additionalInformation: string[];
  categoriesId: number;
  categories?: number;
}

export interface IRECORDS {
  total_admins: string;
  total_categories: string;
  total_products: string;
  total_appointments: string;
  total_categorie: string;
  total_subCategories: string;
}

export interface ICategory {
  name: string;
  CategoryId: number;
  description: string | null;
  id: number;
  posterImage: any;
}
