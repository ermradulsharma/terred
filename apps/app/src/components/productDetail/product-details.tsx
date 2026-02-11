import Image from 'next/image';
import { IProduct } from '@/types/types';

interface ProductDetailsProps {
  product: IProduct;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center mb-8">
      {/* Image Container */}
      <div className="w-full md:w-1/2 mb-4 md:mb-0 flex justify-center">
        <Image
          src={product.posterImageUrl}
          alt={`Image of ${product.name}`}
          width={500}
          height={400}
          className="h-auto max-w-full object-contain"
        />
      </div>

      {/* Text Container */}
      <div className="w-full md:w-1/2 md:ml-4 flex flex-col items-left text-center md:text-left m-20">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-700 mb-6 text-justify">
            {product.description}
          </p>
          <span className="text-2xl font-semibold">${product.price}.00</span>
        </div>
        <button className="bg-green-600 text-white px-6 py-2 mt-4 w-40 rounded-md hover:bg-green-700">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
