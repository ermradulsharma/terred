'use client';
import Container from '@/components/Container';
import FAQSection from '@/components/FAQsection';
import OtherProducts from '@/components/OtherProducts';
import ImageGallery from '@/components/productDetail/image-gallery';
import ProductDetails from '@/components/productDetail/product-details';
import VideoSection from '@/components/productDetail/video-section';
import { generateSlug } from '@/config';
import { fetchProducts } from '@/config/fetch';
import { IProduct } from '@/types/types';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

interface PageProps {
  params: {
    name: string;
  };
}

const Page: React.FC<PageProps> = ({ params }) => {
  const { name } = params;

  const {
    data: products,
    error,
    isLoading,
  } = useQuery<IProduct[]>({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <div>Loading....</div>;
  }

  if (error || !products) {
    return <div>Error loading products.</div>;
  }

  const product = products.find((p) => generateSlug(p.name) === name);

  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <div className="py-5 flex flex-col gap-10">
      <ProductDetails product={product} />
      <ImageGallery images={product.productImages} />
      {/* <VideoSection videoUrl={product.videoUrl} /> */}
      <OtherProducts products={products} currentProductId={product.id} />
      <FAQSection />
    </div>
  );
};

export default Page;
