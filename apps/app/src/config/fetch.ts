import axios from 'axios';
import { ICategory, IProduct, IRECORDS } from '../types/types';
import { Allproduct, BlogInfo, BlogProps } from '../types/interfaces';
import Cookies from 'js-cookie';

const superAdmintoken = Cookies.get('superAdminToken');
const token = Cookies.get('adminAuth');
let Finaltoken = superAdmintoken ? superAdmintoken : token;

const headers = {
  Authorization: `Bearer ${Finaltoken}`,
};

export const fetchProducts = async (): Promise<IProduct[]> => {
  console.log(`${process.env.NEXT_PUBLIC_BASE_URL}`);
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/product/get-all`,
  );
  return response.data;
};

export const fetchBlogs = async (): Promise<BlogInfo[]> => {
  console.log(`${process.env.NEXT_PUBLIC_BASE_URL}`);
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/blogs`,
  );
  return response.data;
};

export const fetchProductBySlug = async (slug: string) => {
  const response = await fetch(`/api/products?slug=${slug}`);
  if (!response.ok) {
    throw new Error('Error fetching product');
  }
  return response.json();
};

export const fetchCategories = async (): Promise<ICategory[]> => {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/category/get-all`,
  );
  return response.data;
};
export const fetchSubCategories = async (): Promise<ICategory[]> => {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/categories/get-all-subCategories`,
  );
  return response.data;
};

export const adminRecords = async (
  token: string | undefined,
): Promise<IRECORDS> => {
  try {
    if (!token) throw new Error('token not found');
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/admins/get_all_records`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching admin records:', error);
    throw error;
  }
};

export const getAllAdmins = async () => {
  try {
    const token = Cookies.get('superAdminToken');
    if (!token) {
      return;
    }
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/admins/get_all_admin`,
      { headers: headers },
    );
    const admins = await response.json();
    return admins;
  } catch (err) {
    throw err;
  }
};
