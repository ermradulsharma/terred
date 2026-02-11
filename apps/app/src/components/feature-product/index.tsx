'use client';

import Container from '../Container';
import ProductSlider from '../ProductSlider';
import { useQuery } from '@tanstack/react-query';
import { IProduct } from '@/types/types';
import { fetchProducts } from '@/config/fetch';

const FeatureProducts = () => {
  const {
    data: products = [],
    error,
    isLoading,
  } = useQuery<IProduct[]>({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  return (
    <Container className="mt-10">
      <h1 className="text-[24px] font-bold text-heading mb-4">
        FEATURE PRODUCT
      </h1>
      <p className="w-2/3 text-slate-500 mb-8">
        Discover our featured products designed to unveil your natural glow and
        refresh your complexion. Experience the ultimate in beauty innovation as
        each product transforms your skin with exceptional care and results.
      </p>
      <ProductSlider loading={isLoading} products={products} />
    </Container>
  );
};

export default FeatureProducts;
