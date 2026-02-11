'use client';
import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import 'swiper/css';
import 'swiper/css/pagination';
import { IProduct } from '@/types/types';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { generateSlug } from '@/config';

interface ProductCardProps {
  ProductCard: IProduct;
  slider?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ ProductCard }) => {
  const router = useRouter();
  const handleBuyNow = () => {
    const slug = generateSlug(ProductCard.name);
    router.push(`/product/${slug}`);
  };
  return (
    <Card className="rounded-lg p-4 shadow-lg w-full max-w-sm lg:max-w-lg">
      {/* Image Slider or Static Image */}
      <div className="relative overflow-hidden rounded-lg ">
        <Image
          src={ProductCard.posterImageUrl}
          alt={`Product image`}
          className="w-full h-96 object-cover rounded-lg"
          width={500}
          height={300}
        />
      </div>

      {/* Product Details */}
      <CardContent className="bg-[#FDF7F5] py-4 rounded-md mt-2  flex items-center justify-between">
        <div>
          <h1 className="font-bold">{ProductCard.name}</h1>
          {/* <p className="">{ProductCard.description}</p> */}
          {/* <p className="">${ProductCard.price}</p> */}
        </div>
        {/* Buy Now Button */}
        <Button
          className="rounded-full bg-green-700 hover:bg-green-600"
          onClick={handleBuyNow}
        >
          Buy Now
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
