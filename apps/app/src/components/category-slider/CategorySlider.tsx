'use client';
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { ICategory, IProduct } from '@/types/types';
import { useQuery } from '@tanstack/react-query';
import { fetchCategories, fetchProducts } from '@/config/fetch';
import { CiSearch } from 'react-icons/ci';
import { useRouter } from 'next/navigation';
import { generateSlug } from '@/config';

const CategorySlider: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  // Fetch categories
  const Navigate = useRouter();
  const {
    data: categoriesData,
    error: categoriesError,
    isLoading: isLoadingCategories,
  } = useQuery<ICategory[]>({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  // Fetch products
  const {
    data: products,
    error,
    isLoading,
  } = useQuery<IProduct[]>({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  if (isLoading || isLoadingCategories) {
    return <div>Loading...</div>;
  }

  if (error || categoriesError) {
    return <div>Error loading data.</div>;
  }

  // Filter products by category based on the search term
  //@ts-expect-error
  let filteredProducts: IProduct[] = products || [];

  if (searchTerm) {
    const filteredCategories = categoriesData?.filter((category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    if (filteredCategories?.length) {
      const categoryIds = filteredCategories.map((category) => category.id);
      //@ts-expect-error
      filteredProducts = (products || []).filter((product) =>
        //@ts-expect-error
        product.categories.some((category) =>
          categoryIds.includes(category.id),
        ),
      );
    } else {
      filteredProducts = []; // No matching category, no products to show
    }
  }

  // Limit products to a maximum of 4
  const displayedProducts = filteredProducts.slice(0, 5);
  const handleSlideClick = (name: string) => {
    const slug = generateSlug(name);
    Navigate.push(`/product/${slug}`);
  };
  return (
    <div className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-semibold mb-6 text-left">
        Shop By Categories
      </h2>

      {/* Search Bar */}
      <div
        className={`mb-6 flex items-center border rounded-lg py-2 px-4 w-full max-w-md transition-colors ${isFocused ? 'border-black-500 shadow-lg' : 'border-gray-300'
          }`}
      >
        <CiSearch className="text-gray-500 mr-3" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for products..."
          className="flex-grow outline-none text-gray-800 placeholder-gray-500"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </div>

      <div className="w-full">
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          pagination={{ clickable: true }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
          }}
          modules={[Pagination]}
          className="w-full"
        >
          {displayedProducts.map((product) => (
            <SwiperSlide
              key={product.id}
              onClick={() => handleSlideClick(product.name)}
              className="cursor-pointer"
            >
              <div className="flex flex-col items-center justify-center rounded-lg p-4 w-full max-w-[300px] mx-auto">
                <img
                  src={product.posterImageUrl as string}
                  alt={product.name}
                  className="w-full h-72 object-cover rounded-lg"
                />
                <h3 className="text-sm font-semibold mt-2 text-center">
                  {product.name}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default CategorySlider;
