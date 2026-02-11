'use client';
import React, { useState, useEffect } from 'react';
import { Table, notification, Modal } from 'antd';
import Image from 'next/image';
import { RiDeleteBin6Line } from 'react-icons/ri';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { FaRegEye } from 'react-icons/fa';
import { LiaEdit } from 'react-icons/lia';
import { useAppSelector } from '@redux/config';
import { generateSlug } from '@config/index';
import Cookies from 'js-cookie';
import TableSkeleton from './TableSkelton';
import { useQuery } from '@tanstack/react-query';
import { ICategory, IProduct } from '../../../types/types';
import { fetchCategories, fetchProducts } from '@config/fetch';

interface Product {
  id: string;
  title: string;
  category: string;
  posterImage: { imageUrl: string };
  createdAt: string;
}

interface CategoryProps {
  Categories: any;
  setCategory: any;
  setselecteMenu: (menu: string) => void;
  loading: boolean;
  setEditProduct: any;
}

const ViewProduct: React.FC<CategoryProps> = ({
  Categories,
  setCategory,
  setselecteMenu,
  loading,
  setEditProduct,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const admin_token = Cookies.get('adminAuth');
  const super_admin_token = Cookies.get('superAdminToken');

  const token = admin_token || super_admin_token;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const canAddProduct = true;
  const canDeleteProduct = true;
  const canEditproduct = true;

  // useEffect(() => {
  //   const lowercasedSearchTerm = searchTerm.toLowerCase();
  //   if (Categories) {
  //     const filtered = Categories.filter((product: Product) =>
  //       product.title.toLowerCase().includes(lowercasedSearchTerm),
  //     );
  //     setFilteredProducts(filtered);
  //   }
  // }, [searchTerm, Categories]);

  const confirmDelete = (key: any) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this product?',
      content: 'Once deleted, the product cannot be recovered.',
      onOk: () => handleDelete(key),
      okText: 'Yes',
      cancelText: 'No',
    });
  };

  const handleDelete = async (key: string) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/product/delete-product`,
        {
          params: {
            productId: key,
          },
        },
      );
      notification.success({
        message: 'Product Deleted',
        description: 'The product has been successfully deleted.',
        placement: 'topRight',
      });
    } catch (err) {
      notification.error({
        message: 'Deletion Failed',
        description: 'There was an error deleting the product.',
        placement: 'topRight',
      });
    }
  };
  const {
    data: categories,
    error: categoriesError,
    isLoading: isLoadingCategories,
  } = useQuery<ICategory[]>({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  const {
    data: products,
    error,
    isLoading,
  } = useQuery<IProduct[]>({
    queryKey: ['products'],

    queryFn: fetchProducts,
  });

  const columns = [
    {
      title: 'Image',
      dataIndex: 'posterImageUrl',
      key: 'posterImageUrl',
      render: (text: any, record: Product) => (
        <Image
          //@ts-expect-error
          src={record?.posterImageUrl}
          alt={`Image of ${record.title}`}
          width={50}
          height={50}
        />
      ),
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'date',
      render: (text: any, record: Product) => {
        const createdAt = new Date(record.createdAt);
        return <span>{createdAt.toLocaleDateString()}</span>;
      },
    },
    {
      title: 'Time',
      dataIndex: 'createdAt',
      key: 'time',
      render: (text: any, record: Product) => {
        const createdAt = new Date(record.createdAt);
        return <span>{createdAt.toLocaleTimeString()}</span>;
      },
    },
    // {
    //   title: 'Preview',
    //   key: 'Preview',
    //   render: (text: any, record: Product) => {
    //     //@ts-expect-error
    //     const category = categories?.find((i) => i.id === record.CategoryId);
    //     if (category === undefined) return null;
    //     return (
    //       <FaRegEye
    //         className="cursor-pointer"
    //         onClick={() => {
    //           const url = `/${generateSlug(category.title)}/${generateSlug(record.title)}`;
    //           window.open(url, '_blank');
    //         }}
    //       />
    //     );
    //   },
    // },
    {
      title: 'Edit',
      key: 'Edit',
      render: (text: any, record: Product) => (
        <LiaEdit
          className={`${canEditproduct ? 'cursor-pointer' : 'cursor-not-allowed text-slate-200'}`}
          size={20}
          onClick={() => {
            if (canEditproduct) {
              setEditProduct(record);
              setselecteMenu('Add Products');
            }
          }}
        />
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (text: any, record: Product) => (
        <RiDeleteBin6Line
          className={`${canDeleteProduct ? 'text-red cursor-pointer' : 'cursor-not-allowed text-slate-200'}`}
          size={20}
          onClick={() => {
            if (canDeleteProduct) {
              confirmDelete(record.id);
            }
          }}
        />
      ),
    },
  ];

  return (
    <div>
      {loading || isLoadingCategories ? (
        <TableSkeleton rows={8} columns={5} />
      ) : (
        <>
          <div className="flex justify-between mb-4 items-center flex-wrap text-black dark:text-white">
            <input
              className="peer lg:p-3 p-2 block outline-none border rounded-md border-gray-200 dark:bg-boxdark dark:bg-transparent dark:border-white text-sm dark:focus:border-primary focus:border-dark focus:ring-dark-500 disabled:opacity-50 disabled:pointer-events-none dark:text-black"
              type="search"
              placeholder="Search Product"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <div>
              <p
                className={`${canAddProduct ? 'cursor-pointer rounded-md' : 'cursor-not-allowed bg-gray-500 text-white rounded-md'} p-2 ${canAddProduct ? 'bg-primary text-white' : ''} dark:border-strokedark flex justify-center dark:bg-black`}
                onClick={() => {
                  if (canAddProduct) {
                    setselecteMenu('Add Products');
                    setEditProduct(undefined);
                  }
                }}
              >
                Add Products
              </p>
            </div>
          </div>
          {products && products.length > 0 ? (
            <Table
              className="lg:overflow-hidden overflow-x-scroll !dark:border-strokedark !dark:bg-boxdark !bg-transparent"
              //@ts-expect-error
              dataSource={products}
              columns={columns}
              rowKey="id"
              pagination={false}
            />
          ) : (
            <p className="text-primary dark:text-white">No products found</p>
          )}
        </>
      )}
    </div>
  );
};

export default ViewProduct;
