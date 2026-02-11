'use client';
import Container from '@/components/Container';
import ImageGalleryWithEffect from '@/components/ImageGallery';
import ImageSlider from '@/components/ImageSlider';
import ProductSection from '@/components/product-section/ProductSection';
import SearchBar from '@/components/SearchBar';
import { fetchCategories, fetchProducts } from '@/config/fetch';
import { Heading } from '@/styles/typo';
import { ICategory, IProduct } from '@/types/types';
import { imagesliderData } from '@data/data';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Function to handle search term change
  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
  };

  // Fetch categories and products data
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

  if (isLoading || isLoadingCategories) {
    return <div>Loading....</div>;
  }

  const filteredProducts = products?.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const groupedProducts = categories?.reduce(
    (acc, category) => {
      acc[category.name.trim()] =
        filteredProducts?.filter((product) =>
          //@ts-expect-error
          product.categories?.some((cat) => cat.id === category.id),
        ) || [];
      return acc;
    },
    {} as Record<string, IProduct[]>,
  );

  return (
    <Container className="items-center flex flex-col justify-center py-10">
      <h1 className="text-5xl font-sans font-bold text-[#4A4949]">Products</h1>

      <ImageGalleryWithEffect images={imagesliderData} />
      {!isLoading ? (
        <div className="container mx-auto px-6 py-10">
          <div className="flex items-center justify-center">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
          </div>

          {groupedProducts &&
            Object.keys(groupedProducts).map((sectionTitle) => (
              <ProductSection
                key={sectionTitle}
                title={sectionTitle}
                products={groupedProducts[sectionTitle]}
              />
            ))}
        </div>
      ) : (
        <div>Loading....</div>
      )}
      <ImageSlider images={imagesliderData} />
    </Container>
  );
};

export default Products;
