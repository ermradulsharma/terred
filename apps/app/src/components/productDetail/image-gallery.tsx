import Image from 'next/image';

interface ImageGalleryProps {
  images: string[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  return (
    <div className="flex mb-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 w-full items-center justify-center ">
      <div className="flex items-center">
        {images.map((imgSrc, index) => (
          <div
            key={index}
            className="shrink-0 w-80 h-80 relative overflow-hidden"
          >
            <Image
              //@ts-expect-error
              src={imgSrc.imageUrl}
              alt={`Product Image ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
