import Image from 'next/image';
import { IProduct } from '@/types/types';
import { generateSlug } from '@/config';
import { useRouter } from 'next/navigation';
import { MouseEventHandler } from 'react';

interface OtherProductsProps {
  products: IProduct[];
  currentProductId: number;
}

const OtherProducts: React.FC<OtherProductsProps> = ({
  products,
  currentProductId,
}) => {
  const filteredProducts = products.filter(
    (product) => product.id !== currentProductId,
  );

  const router = useRouter();

  const handleClick = (name: string) => {
    const slug = generateSlug(name);
    router.push(`/product/${slug}`);
  };

  return (
    <div className="my-12">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">
        Explore Our Other Products
      </h2>
      <div className="flex overflow-x-hidden no-scrollbar w-full cursor-pointer">
        {filteredProducts.map((product, index) => (
          <div key={index} className="shrink-0 w-96 h-80 relative">
            <Image
              onClick={() => handleClick(product.name)}
              src={product.posterImageUrl}
              alt={`Other Product Image ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default OtherProducts;
