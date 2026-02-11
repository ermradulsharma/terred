import React from 'react';
import BlurFade from '@/components/magicui/blur-fade';
import Image from 'next/image';

interface ImageGalleryProps {
  images: string[]; // Array of image URLs
}

const ImageGalleryWithEffect: React.FC<ImageGalleryProps> = ({ images }) => {
  return (
    <section id="gallery" className="container mx-auto py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Large Image */}
        <div className="col-span-1">
          <BlurFade delay={0.5} inView>
            <Image
              src={images[0]}
              alt="Main Image"
              className="w-full h-full object-cover rounded-lg transition-all hover:shadow-lg"
              width={800}
              height={800}
              style={{ height: '100%', maxHeight: '520px' }}
            />
          </BlurFade>
        </div>

        {/* Right Smaller Images */}
        <div className="col-span-1 grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.slice(1, 7).map((imageUrl, idx) => (
            <BlurFade key={imageUrl} delay={0.25 + idx * 0.05} inView>
              <Image
                src={imageUrl}
                alt={`Image ${idx + 2}`}
                className="w-full h-[200px] md:h-[250px] object-cover rounded-lg transition-all hover:shadow-lg"
                width={300}
                height={300}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGalleryWithEffect;
