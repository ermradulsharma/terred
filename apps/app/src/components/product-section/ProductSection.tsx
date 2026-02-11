import React from 'react';
import { IProduct } from '@/types/types';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { generateSlug } from '@/config';
import Image from 'next/image';

interface ProductSectionProps {
  title: string;
  products: IProduct[];
}

const ProductSection: React.FC<ProductSectionProps> = ({ title, products }) => {
  const router = useRouter();

  const handleHandle = (name: string) => {
    console.log(name);
    const generate = generateSlug(name);
    router.push(`/product/${generate}`);
  };

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className=" p-4 rounded-lg shadow-sm">
            <Image
              src={product.posterImageUrl as string}
              alt={product.name}
              width={200}
              height={200}
              className="w-full h-96 object-cover rounded-lg mb-4"
            />
            <div className="flex gap-2 justify-between items-center">
              <h3 className="text-md font-semibold">{product.name}</h3>
              <p className="text-lg font-bold mt-2 text-green-800">
                ${product.price}
              </p>
            </div>
            <Button
              onClick={() => handleHandle(product.name)}
              className="bg-[#E7E6E4] text-black w-full hover:bg-[#eee8db]  mt-4"
            >
              Shop
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSection;
